// The desktop recording control is a tiny AppKit accessory app. It talks only
// to the loopback recording engine; the browser page decides when it should be
// visible and can ask it to come back here with one POST /focus.
//
// The panel is deliberately a non-activating, borderless NSPanel at the
// status-bar level. It can sit over other applications, across Spaces, and it
// can be dragged outside the DeepSeek Harness window. A click without movement
// returns to the live meeting.

import AppKit
import Foundation

private let kCardWidth: CGFloat = 396
private let kCardHeight: CGFloat = 196
private let kPositionKey = "recordingControlPosition"

private func rgba(_ r: Int, _ g: Int, _ b: Int, _ a: CGFloat = 1) -> NSColor {
    NSColor(srgbRed: CGFloat(r) / 255, green: CGFloat(g) / 255, blue: CGFloat(b) / 255, alpha: a)
}

private let kInk = rgba(17, 24, 39)
private let kSecondary = rgba(100, 116, 139)
private let kBlue = rgba(29, 78, 216)
private let kAmber = rgba(180, 83, 9)
private let kBorder = rgba(15, 23, 42, 0.12)

// MARK: - Engine snapshot

struct EngineSnapshot {
    let status: String
    let paused: Bool
    let dir: String?
    let activeMs: Double
    let controlVisible: Bool
    let text: String

    static func parse(_ data: Data) -> EngineSnapshot? {
        guard let raw = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return nil }
        let status = raw["status"] as? String ?? "idle"
        let paused = raw["paused"] as? Bool ?? false
        let dir = raw["dir"] as? String
        let activeMs = (raw["activeMs"] as? NSNumber)?.doubleValue ?? 0
        let controlVisible = raw["controlVisible"] as? Bool ?? false
        let captions = raw["captions"] as? [[String: Any]] ?? []
        var latest = ""
        for caption in captions.reversed() {
            let manual = caption["manualEdited"] as? Bool ?? false
            var text = caption["text"] as? String ?? ""
            if !manual {
                if let ai = caption["ai"] as? [String: Any],
                   let candidate = ai["text"] as? String,
                   !candidate.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                    text = candidate
                } else if let refined = caption["refined"] as? String,
                          !refined.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                    text = refined
                }
            }
            let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
            if !trimmed.isEmpty {
                latest = trimmed
                break
            }
        }
        let collapsed = latest.replacingOccurrences(of: "\\s+", with: " ", options: .regularExpression)
        return EngineSnapshot(
            status: status,
            paused: paused,
            dir: dir,
            activeMs: activeMs,
            controlVisible: controlVisible,
            text: collapsed
        )
    }
}

private func formatClock(_ milliseconds: Double) -> String {
    let total = max(0, Int(floor(max(0, milliseconds) / 1000)))
    let hours = total / 3600
    let minutes = (total % 3600) / 60
    let seconds = total % 60
    return hours > 0
        ? String(format: "%02d:%02d:%02d", hours, minutes, seconds)
        : String(format: "%02d:%02d", minutes, seconds)
}

/// Meeting ids are UTC timestamps (20261224-025703). Show the same local wall
/// time as the page so the two never disagree by the timezone offset.
private func meetingLabel(_ dir: String?) -> String {
    guard let dir, !dir.isEmpty else { return "录音纪要" }
    let name = (dir as NSString).lastPathComponent
    let parser = DateFormatter()
    parser.locale = Locale(identifier: "en_US_POSIX")
    parser.timeZone = TimeZone(identifier: "UTC")
    parser.dateFormat = "yyyyMMdd-HHmmss"
    guard let date = parser.date(from: name) else { return "录音纪要" }
    let formatter = DateFormatter()
    formatter.locale = Locale(identifier: "zh_CN")
    formatter.timeZone = TimeZone.current
    formatter.dateFormat = "M月d日 HH:mm"
    return "录音纪要 · \(formatter.string(from: date))"
}

// MARK: - Loopback client

struct ActionError: Error {
    let message: String
}

final class EngineClient {
    private let base: URL
    private let token: String
    private let session: URLSession

    init(port: Int, token: String) {
        self.base = URL(string: "http://127.0.0.1:\(port)")!
        self.token = token
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = 1.5
        configuration.timeoutIntervalForResource = 2.5
        configuration.requestCachePolicy = .reloadIgnoringLocalAndRemoteCacheData
        configuration.urlCache = nil
        configuration.httpCookieStorage = nil
        self.session = URLSession(configuration: configuration)
    }

    private func request(_ path: String, method: String) -> URLRequest {
        var request = URLRequest(url: base.appendingPathComponent(path))
        request.httpMethod = method
        request.timeoutInterval = 1.5
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        request.setValue("no-store", forHTTPHeaderField: "Cache-Control")
        return request
    }

    func fetchState(completion: @escaping (EngineSnapshot?) -> Void) {
        session.dataTask(with: request("state", method: "GET")) { data, _, error in
            guard error == nil, let data, let snapshot = EngineSnapshot.parse(data) else {
                completion(nil)
                return
            }
            completion(snapshot)
        }.resume()
    }

    func post(_ path: String, body: [String: Any]? = nil, completion: @escaping (Result<Void, ActionError>) -> Void) {
        var postRequest = request(path, method: "POST")
        if let body {
            postRequest.setValue("application/json", forHTTPHeaderField: "Content-Type")
            postRequest.httpBody = try? JSONSerialization.data(withJSONObject: body)
        }
        session.dataTask(with: postRequest) { data, response, error in
            guard error == nil else {
                completion(.failure(ActionError(message: "无法连接录音服务，请稍后再试")))
                return
            }
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            if (200..<300).contains(status) {
                completion(.success(()))
                return
            }
            var message = "操作未完成，请稍后再试"
            if let data,
               let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
               let code = object["error"] as? String {
                switch code {
                case "no-active-recording":
                    message = "当前没有正在进行的录音"
                case "asr-finalizing":
                    message = "录音正在收尾，请稍候"
                case "models-missing", "model-missing":
                    message = "本地语音模型尚未就绪"
                default:
                    break
                }
            }
            completion(.failure(ActionError(message: message)))
        }.resume()
    }
}

// MARK: - Drawing views

final class StatusDotView: NSView {
    var paused = false {
        didSet { needsDisplay = true }
    }

    override func draw(_ dirtyRect: NSRect) {
        let color = paused ? NSColor(srgbRed: 194 / 255, green: 125 / 255, blue: 33 / 255, alpha: 1) : kBlue
        color.setFill()
        NSBezierPath(ovalIn: bounds.insetBy(dx: 1, dy: 1)).fill()
    }
}

final class WaveView: NSView {
    var running = false {
        didSet { needsDisplay = true }
    }
    var paused = false {
        didSet { needsDisplay = true }
    }
    private var phase: CGFloat = 0.8

    override func draw(_ dirtyRect: NSRect) {
        guard bounds.width > 0, bounds.height > 0 else { return }
        let bars = 48
        let step = bounds.width / CGFloat(bars)
        let barWidth: CGFloat = 3
        for index in 0..<bars {
            let n = Double(index)
            let envelope = 0.36
                + 0.34 * abs(sin(n * 0.55 + Double(phase) * 0.72))
                + 0.24 * abs(sin(n * 0.17 + Double(phase) * 0.94))
            var height = CGFloat(envelope) * (bounds.height - 4)
            if paused { height *= 0.55 }
            if !running { height *= 0.62 }
            height = max(3, min(bounds.height - 2, height))
            let rect = NSRect(
                x: min(bounds.width - barWidth, CGFloat(index) * step),
                y: (bounds.height - height) / 2,
                width: barWidth,
                height: height
            )
            let color = paused ? rgba(148, 163, 184, 0.72) : rgba(116, 157, 242, 0.88)
            color.setFill()
            NSBezierPath(roundedRect: rect, xRadius: 1.5, yRadius: 1.5).fill()
        }
    }

    func advance(_ delta: CGFloat) {
        guard running, !paused else { return }
        phase += delta * 4.9
        if phase > 1000 { phase -= 1000 }
        needsDisplay = true
    }
}

final class ActionButton: NSButton {
    var onPress: (() -> Void)?

    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }

    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        target = self
        action = #selector(pressed)
        isBordered = false
        focusRingType = .none
        wantsLayer = true
        layer?.masksToBounds = true
        imagePosition = .imageLeading
        imageHugsTitle = true
        imageScaling = .scaleProportionallyDown
        setButtonType(.momentaryChange)
    }

    required init?(coder: NSCoder) { fatalError("not used") }

    @objc private func pressed() {
        onPress?()
    }

    func style(
        title: String,
        symbol: String?,
        fontSize: CGFloat,
        textColor: NSColor,
        fill: NSColor,
        border: NSColor,
        radius: CGFloat
    ) {
        image = symbol.flatMap { NSImage(systemSymbolName: $0, accessibilityDescription: nil) }
        contentTintColor = textColor
        attributedTitle = NSAttributedString(
            string: "  " + title,
            attributes: [
                .font: NSFont.systemFont(ofSize: fontSize, weight: .semibold),
                .foregroundColor: textColor,
            ]
        )
        layer?.backgroundColor = fill.cgColor
        layer?.borderColor = border.cgColor
        layer?.borderWidth = 1
        layer?.cornerRadius = radius
        toolTip = title
    }
}

/// A white rounded rail. Press-and-hold anywhere outside a button drags the
/// native window (including beyond the DSH window); a click without movement
/// invokes the same return action as the 回到录音 button.
final class ControlCardView: NSView {
    var onReturn: (() -> Void)?
    var onPause: (() -> Void)?
    var onStop: (() -> Void)?
    var onHideForMeeting: (() -> Void)?
    var onDisableControl: (() -> Void)?

    private let dot = StatusDotView()
    private let statusLabel = NSTextField(labelWithString: "正在录音")
    private let titleLabel = NSTextField(labelWithString: "录音纪要")
    private let hideButton = ActionButton(frame: .zero)
    private let returnButton = ActionButton(frame: .zero)
    private let transcriptLabel = NSTextField(labelWithString: "")
    private let wave = WaveView()
    private let clockIcon = NSImageView()
    private let clockLabel = NSTextField(labelWithString: "00:00")
    private let errorLabel = NSTextField(labelWithString: "")
    private let pauseButton = ActionButton(frame: .zero)
    private let stopButton = ActionButton(frame: .zero)

    private var paused = false
    private var busy = false
    private var errorClearWork: DispatchWorkItem?

    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        wantsLayer = true
        layer?.backgroundColor = rgba(255, 255, 255).cgColor
        layer?.cornerRadius = 22
        layer?.masksToBounds = true
        layer?.borderWidth = 1
        layer?.borderColor = kBorder.cgColor
        appearance = NSAppearance(named: .aqua)

        statusLabel.font = .systemFont(ofSize: 11.5, weight: .semibold)
        statusLabel.textColor = kBlue
        statusLabel.maximumNumberOfLines = 1

        titleLabel.font = .systemFont(ofSize: 11, weight: .regular)
        titleLabel.textColor = kSecondary
        titleLabel.maximumNumberOfLines = 1
        titleLabel.lineBreakMode = .byTruncatingTail

        transcriptLabel.font = .systemFont(ofSize: 22, weight: .semibold)
        transcriptLabel.textColor = kInk
        transcriptLabel.maximumNumberOfLines = 2
        transcriptLabel.lineBreakMode = .byTruncatingTail
        transcriptLabel.isSelectable = false

        wave.running = true
        wave.translatesAutoresizingMaskIntoConstraints = true

        clockIcon.image = NSImage(systemSymbolName: "clock", accessibilityDescription: nil)
        clockIcon.contentTintColor = kSecondary
        clockIcon.imageScaling = .scaleProportionallyDown

        clockLabel.font = .monospacedDigitSystemFont(ofSize: 12, weight: .medium)
        clockLabel.textColor = kSecondary
        clockLabel.maximumNumberOfLines = 1

        errorLabel.font = .systemFont(ofSize: 11, weight: .medium)
        errorLabel.textColor = rgba(190, 45, 45)
        errorLabel.maximumNumberOfLines = 1
        errorLabel.lineBreakMode = .byTruncatingTail
        errorLabel.isHidden = true

        returnButton.style(
            title: "回到录音", symbol: "arrow.right", fontSize: 11.5,
            textColor: rgba(36, 83, 184), fill: rgba(246, 249, 255),
            border: rgba(214, 228, 255), radius: 13
        )
        hideButton.image = NSImage(systemSymbolName: "eye.slash", accessibilityDescription: "隐藏悬浮框")
        hideButton.imagePosition = .imageOnly
        hideButton.attributedTitle = NSAttributedString(string: "")
        hideButton.contentTintColor = kSecondary
        hideButton.toolTip = "隐藏悬浮框"
        hideButton.setAccessibilityLabel("隐藏悬浮框")
        pauseButton.style(
            title: "暂停", symbol: "pause.fill", fontSize: 12.5,
            textColor: kBlue, fill: rgba(238, 244, 255),
            border: rgba(219, 231, 255), radius: 16
        )
        stopButton.style(
            title: "结束并保存", symbol: "stop.fill", fontSize: 12.5,
            textColor: rgba(39, 50, 68), fill: rgba(243, 244, 246),
            border: rgba(229, 231, 235), radius: 16
        )

        returnButton.onPress = { [weak self] in self?.onReturn?() }
        hideButton.onPress = { [weak self] in self?.openHideMenu() }
        pauseButton.onPress = { [weak self] in self?.onPause?() }
        stopButton.onPress = { [weak self] in self?.onStop?() }

        [dot, statusLabel, titleLabel, hideButton, returnButton, transcriptLabel, wave,
         clockIcon, clockLabel, errorLabel, pauseButton, stopButton].forEach { addSubview($0) }
    }

    required init?(coder: NSCoder) { fatalError("not used") }

    override var acceptsFirstResponder: Bool { false }

    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }

    private func openHideMenu() {
        let menu = NSMenu(title: "隐藏悬浮框")
        menu.autoenablesItems = false

        let meetingItem = NSMenuItem(
            title: "本次会议隐藏",
            action: #selector(hideForMeetingPressed),
            keyEquivalent: ""
        )
        meetingItem.target = self
        meetingItem.toolTip = "本场录音期间不再显示悬浮框"
        meetingItem.image = NSImage(systemSymbolName: "eye.slash", accessibilityDescription: nil)

        let alwaysItem = NSMenuItem(
            title: "关闭悬浮框",
            action: #selector(disableControlPressed),
            keyEquivalent: ""
        )
        alwaysItem.target = self
        alwaysItem.toolTip = "停用悬浮控制条，可在设置中重新开启"
        alwaysItem.image = NSImage(systemSymbolName: "xmark.circle", accessibilityDescription: nil)

        menu.addItem(meetingItem)
        menu.addItem(alwaysItem)
        menu.popUp(
            positioning: nil,
            at: NSPoint(x: hideButton.bounds.width - 2, y: hideButton.bounds.midY),
            in: hideButton
        )
    }

    @objc private func hideForMeetingPressed() {
        onHideForMeeting?()
    }

    @objc private func disableControlPressed() {
        onDisableControl?()
    }

    override func hitTest(_ point: NSPoint) -> NSView? {
        guard let hit = super.hitTest(point) else { return nil }
        // NSButton descendants may contain a button cell, so check ancestry too.
        var view: NSView? = hit
        while let current = view {
            if current is NSButton { return hit }
            view = current.superview
        }
        return self
    }

    private var dragStartMouse = NSPoint.zero
    private var dragStartOrigin = NSPoint.zero
    private var dragMoved = false

    override func mouseDown(with event: NSEvent) {
        // Track the pointer ourselves instead of using NSWindow.performDrag:
        // performDrag can return before the window frame has settled, which made
        // a finished drag look like a click and unexpectedly jump back to the
        // recording page. Updating the frame on mouseDragged also makes the
        // click-vs-drag decision deterministic.
        dragStartMouse = NSEvent.mouseLocation
        dragStartOrigin = window?.frame.origin ?? .zero
        dragMoved = false
    }

    override func mouseDragged(with event: NSEvent) {
        guard let window = window else { return }
        let current = NSEvent.mouseLocation
        let dx = current.x - dragStartMouse.x
        let dy = current.y - dragStartMouse.y
        if hypot(dx, dy) >= 2 { dragMoved = true }
        window.setFrameOrigin(NSPoint(x: dragStartOrigin.x + dx, y: dragStartOrigin.y + dy))
    }

    override func mouseUp(with event: NSEvent) {
        if dragMoved {
            dragMoved = false
            return
        }
        onReturn?()
    }

    func apply(_ snapshot: EngineSnapshot) {
        let changedPause = paused != snapshot.paused
        paused = snapshot.paused
        statusLabel.stringValue = paused ? "录音已暂停" : "正在录音"
        statusLabel.textColor = paused ? kAmber : kBlue
        titleLabel.stringValue = meetingLabel(snapshot.dir)
        clockLabel.stringValue = formatClock(snapshot.activeMs)
        updatePauseButton()
        dot.paused = paused
        wave.paused = paused
        wave.running = true

        let placeholder = snapshot.text.isEmpty
        let text = snapshot.text.isEmpty
            ? (paused ? "已暂停，点击继续恢复采集与转写。" : "正在聆听，等待第一句转写…")
            : snapshot.text
        let paragraph = NSMutableParagraphStyle()
        paragraph.lineSpacing = 2
        paragraph.lineBreakMode = .byTruncatingTail
        transcriptLabel.attributedStringValue = NSAttributedString(
            string: text,
            attributes: [
                .font: placeholder
                    ? NSFont.systemFont(ofSize: 15, weight: .regular)
                    : NSFont.systemFont(ofSize: 22, weight: .semibold),
                .foregroundColor: placeholder ? rgba(96, 111, 131) : kInk,
                .paragraphStyle: paragraph,
            ]
        )
        transcriptLabel.toolTip = snapshot.text.isEmpty ? nil : snapshot.text
        if changedPause { needsLayout = true }
    }

    private func updatePauseButton() {
        pauseButton.style(
            title: paused ? "继续" : "暂停",
            symbol: paused ? "play.fill" : "pause.fill",
            fontSize: 12.5,
            textColor: kBlue,
            fill: rgba(238, 244, 255),
            border: rgba(219, 231, 255),
            radius: 16
        )
    }

    func setBusy(_ action: String) {
        busy = !action.isEmpty
        pauseButton.isEnabled = !busy
        stopButton.isEnabled = !busy
        returnButton.isEnabled = !busy
        hideButton.isEnabled = !busy
        pauseButton.alphaValue = busy ? 0.55 : 1
        stopButton.alphaValue = busy ? 0.55 : 1
        returnButton.alphaValue = busy ? 0.7 : 1
        hideButton.alphaValue = busy ? 0.55 : 1
    }

    func showError(_ message: String) {
        errorClearWork?.cancel()
        errorLabel.stringValue = message
        errorLabel.toolTip = message
        errorLabel.isHidden = false
        clockIcon.isHidden = true
        clockLabel.isHidden = true
        let work = DispatchWorkItem { [weak self] in
            self?.errorLabel.isHidden = true
            self?.clockIcon.isHidden = false
            self?.clockLabel.isHidden = false
        }
        errorClearWork = work
        DispatchQueue.main.asyncAfter(deadline: .now() + 5, execute: work)
    }

    func clearError() {
        errorClearWork?.cancel()
        errorLabel.isHidden = true
        clockIcon.isHidden = false
        clockLabel.isHidden = false
    }

    func stepWave(_ delta: CGFloat) {
        wave.advance(delta)
    }

    override func layout() {
        super.layout()
        let width = bounds.width
        let height = bounds.height
        let pad: CGFloat = 18

        let stopW: CGFloat = 104
        let pauseW: CGFloat = 68
        let buttonH: CGFloat = 32
        let buttonY: CGFloat = 10
        stopButton.frame = NSRect(x: width - pad - stopW, y: buttonY, width: stopW, height: buttonH)
        pauseButton.frame = NSRect(x: stopButton.frame.minX - 8 - pauseW, y: buttonY, width: pauseW, height: buttonH)

        let headerY = height - 14 - 26
        hideButton.frame = NSRect(x: width - pad - 26, y: headerY, width: 26, height: 26)
        returnButton.frame = NSRect(x: hideButton.frame.minX - 5 - 78, y: headerY, width: 78, height: 26)
        dot.frame = NSRect(x: pad, y: headerY + 9, width: 8, height: 8)

        statusLabel.sizeToFit()
        statusLabel.frame.origin = NSPoint(x: dot.frame.maxX + 7, y: headerY + (26 - statusLabel.frame.height) / 2)
        let titleX = statusLabel.frame.maxX + 8
        titleLabel.frame = NSRect(
            x: titleX,
            y: headerY + (26 - 14) / 2,
            width: max(0, returnButton.frame.minX - 8 - titleX),
            height: 14
        )

        // Stack upwards from the footer: actions → waveform → transcript →
        // header. The waveform runs the full card width (as in the reference)
        // and must never sit under the buttons.
        wave.frame = NSRect(x: pad, y: buttonY + buttonH + 12, width: width - pad * 2, height: 24)
        transcriptLabel.frame = NSRect(x: pad, y: wave.frame.maxY + 8, width: width - pad * 2, height: 54)

        clockIcon.frame = NSRect(x: pad, y: buttonY + 9, width: 13, height: 13)
        clockLabel.sizeToFit()
        clockLabel.frame.origin = NSPoint(x: pad + 19, y: buttonY + (buttonH - clockLabel.frame.height) / 2)
        errorLabel.frame = NSRect(
            x: pad,
            y: buttonY + (buttonH - 15) / 2,
            width: max(0, pauseButton.frame.minX - 8 - pad),
            height: 15
        )
    }
}

// MARK: - Window

final class RecordingPanel: NSPanel {
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }

    // A borderless utility window has no title bar to stay inside a screen.
    // Movement is clamped only in code when restoring/creating it, so a drag
    // can carry it to the spare screen area beside DSH.
    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect {
        frameRect
    }
}

// MARK: - Controller

final class AppController: NSObject, NSWindowDelegate {
    private let panel: RecordingPanel
    private let card: ControlCardView
    private let client: EngineClient
    private var timer: Timer?
    private var waveTimer: Timer?
    private var pollInFlight = false
    private var pending = ""
    private var latest: EngineSnapshot?
    private var failures = 0
    private var moveSaveWork: DispatchWorkItem?

    init(port: Int, token: String) {
        self.client = EngineClient(port: port, token: token)
        self.card = ControlCardView(frame: NSRect(x: 0, y: 0, width: kCardWidth, height: kCardHeight))
        self.panel = RecordingPanel(
            contentRect: NSRect(x: 0, y: 0, width: kCardWidth, height: kCardHeight),
            styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered,
            defer: false
        )
        super.init()
        panel.title = "录音悬浮控制条"
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = true
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.becomesKeyOnlyIfNeeded = true
        panel.isReleasedWhenClosed = false
        panel.level = .statusBar
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
        panel.appearance = NSAppearance(named: .aqua)
        panel.contentView = card
        panel.delegate = self

        card.onReturn = { [weak self] in self?.returnToRecording() }
        card.onPause = { [weak self] in self?.togglePause() }
        card.onStop = { [weak self] in self?.finishRecording() }
        card.onHideForMeeting = { [weak self] in self?.hideForMeeting() }
        card.onDisableControl = { [weak self] in self?.disableControl() }
    }

    func start() {
        restorePosition()
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(screensChanged),
            name: NSApplication.didChangeScreenParametersNotification,
            object: nil
        )
        let polling = Timer(timeInterval: 0.65, repeats: true) { [weak self] _ in self?.poll() }
        RunLoop.main.add(polling, forMode: .common)
        timer = polling
        let stepping = Timer(timeInterval: 0.11, repeats: true) { [weak self] _ in
            self?.card.stepWave(0.11)
        }
        RunLoop.main.add(stepping, forMode: .common)
        waveTimer = stepping
        poll()
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
        timer?.invalidate()
        waveTimer?.invalidate()
    }

    private func defaultOrigin() -> NSPoint {
        let frame = NSScreen.main?.visibleFrame ?? NSScreen.screens.first?.visibleFrame
            ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        return NSPoint(x: frame.maxX - kCardWidth - 24, y: frame.minY + 24)
    }

    private func visibleFrame(containing rect: NSRect) -> NSRect? {
        if let hit = NSScreen.screens.first(where: { $0.visibleFrame.intersects(rect) }) {
            return hit.visibleFrame
        }
        return (NSScreen.main ?? NSScreen.screens.first)?.visibleFrame
    }

    private func clamp(_ origin: NSPoint, in frame: NSRect) -> NSPoint {
        let minX = frame.minX - kCardWidth + 88
        let maxX = frame.maxX - 88
        let minY = frame.minY - kCardHeight + 44
        let maxY = frame.maxY - 44
        return NSPoint(
            x: min(max(origin.x, minX), maxX),
            y: min(max(origin.y, minY), maxY)
        )
    }

    private func restorePosition() {
        var origin = defaultOrigin()
        if let stored = UserDefaults.standard.dictionary(forKey: kPositionKey),
           let x = stored["x"] as? NSNumber,
           let y = stored["y"] as? NSNumber {
            origin = NSPoint(x: x.doubleValue, y: y.doubleValue)
        }
        if let frame = visibleFrame(containing: NSRect(origin: origin, size: NSSize(width: kCardWidth, height: kCardHeight))) {
            origin = clamp(origin, in: frame)
        }
        panel.setFrame(NSRect(origin: origin, size: NSSize(width: kCardWidth, height: kCardHeight)), display: false)
    }

    @objc private func screensChanged() {
        guard let frame = visibleFrame(containing: panel.frame) else { return }
        let origin = clamp(panel.frame.origin, in: frame)
        panel.setFrameOrigin(origin)
        savePosition()
    }

    func windowDidMove(_ notification: Notification) {
        moveSaveWork?.cancel()
        let work = DispatchWorkItem { [weak self] in self?.savePosition() }
        moveSaveWork = work
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.25, execute: work)
    }

    func savePositionNow() {
        moveSaveWork?.cancel()
        savePosition()
    }

    private func savePosition() {
        let origin = panel.frame.origin
        UserDefaults.standard.set(["x": Double(origin.x), "y": Double(origin.y)], forKey: kPositionKey)
    }

    private func poll() {
        guard !pollInFlight else { return }
        pollInFlight = true
        client.fetchState { [weak self] snapshot in
            DispatchQueue.main.async {
                guard let self else { return }
                self.pollInFlight = false
                guard let snapshot else {
                    self.failures += 1
                    if self.failures >= 24 {
                        NSApp.terminate(nil)
                    }
                    return
                }
                self.failures = 0
                self.consume(snapshot)
            }
        }
    }

    private func consume(_ snapshot: EngineSnapshot) {
        latest = snapshot
        card.apply(snapshot)
        let wanted = snapshot.status == "recording" && snapshot.controlVisible
        if wanted {
            if !panel.isVisible {
                panel.orderFrontRegardless()
            }
        } else if panel.isVisible {
            panel.orderOut(nil)
        }
    }

    private func refreshSoon(_ delay: Double = 0.08) {
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
            self?.poll()
        }
    }

    private func setPending(_ action: String) {
        pending = action
        card.setBusy(action)
    }

    private func failAction(_ message: String) {
        setPending("")
        card.showError(message)
        refreshSoon(0.3)
    }

    private func togglePause() {
        guard pending.isEmpty else { return }
        let shouldResume = latest?.paused == true
        setPending(shouldResume ? "resume" : "pause")
        client.post(shouldResume ? "resume" : "pause") { [weak self] result in
            DispatchQueue.main.async {
                guard let self else { return }
                switch result {
                case .success:
                    self.setPending("")
                    self.card.clearError()
                    self.refreshSoon()
                case .failure(let failure):
                    self.failAction(failure.message)
                }
            }
        }
    }

    private func finishRecording() {
        guard pending.isEmpty else { return }
        setPending("stop")
        client.post("stop") { [weak self] result in
            DispatchQueue.main.async {
                guard let self else { return }
                switch result {
                case .success:
                    self.setPending("")
                    self.panel.orderOut(nil)
                    self.refreshSoon(0.3)
                case .failure(let failure):
                    self.failAction(failure.message)
                }
            }
        }
    }

    private func hideControl(scope: String) {
        guard pending.isEmpty else { return }
        setPending("hide")
        client.post("control-hide", body: ["scope": scope]) { [weak self] result in
            DispatchQueue.main.async {
                guard let self else { return }
                switch result {
                case .success:
                    self.setPending("")
                    self.card.clearError()
                    self.panel.orderOut(nil)
                    self.refreshSoon()
                case .failure(let failure):
                    self.failAction(failure.message)
                }
            }
        }
    }

    private func hideForMeeting() {
        hideControl(scope: "meeting")
    }

    private func disableControl() {
        hideControl(scope: "always")
    }

    private func activateHost() -> Bool {
        if let app = NSRunningApplication.runningApplications(withBundleIdentifier: "com.deepseek.dsh")
            .first(where: { !$0.isTerminated }) {
            app.activate(options: [.activateAllWindows, .activateIgnoringOtherApps])
            return true
        }
        if let url = NSWorkspace.shared.urlForApplication(withBundleIdentifier: "com.deepseek.dsh") {
            let configuration = NSWorkspace.OpenConfiguration()
            configuration.activates = true
            NSWorkspace.shared.openApplication(at: url, configuration: configuration) { _, _ in }
            return true
        }
        return false
    }

    private func returnToRecording() {
        guard pending.isEmpty else { return }
        guard latest?.status == "recording" else {
            card.showError("当前没有正在进行的录音")
            refreshSoon(0.3)
            return
        }
        setPending("focus")
        client.post("focus") { [weak self] result in
            DispatchQueue.main.async {
                guard let self else { return }
                switch result {
                case .success:
                    self.setPending("")
                    if !self.activateHost() {
                        self.card.showError("找不到 DeepSeek Harness 窗口")
                    }
                    self.refreshSoon(0.35)
                case .failure(let failure):
                    self.failAction(failure.message)
                }
            }
        }
    }
}

// MARK: - Entry

final class AppDelegate: NSObject, NSApplicationDelegate {
    private let port: Int
    private let token: String
    private var controller: AppController?

    init(port: Int, token: String) {
        self.port = port
        self.token = token
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let controller = AppController(port: port, token: token)
        self.controller = controller
        controller.start()
    }

    func applicationWillTerminate(_ notification: Notification) {
        controller?.savePositionNow()
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        false
    }
}

private func argument(_ name: String) -> String? {
    let args = CommandLine.arguments
    guard let index = args.firstIndex(of: name), index + 1 < args.count else { return nil }
    return args[index + 1]
}

@main
struct RecordingControlMain {
    @MainActor
    static func main() {
        guard let portText = argument("--port"), let port = Int(portText),
              let token = argument("--token"), !token.isEmpty else {
            fputs("RecordingControl: --port and --token are required\n", stderr)
            exit(2)
        }
        let app = NSApplication.shared
        app.setActivationPolicy(.accessory)
        let delegate = AppDelegate(port: port, token: token)
        app.delegate = delegate
        app.run()
    }
}
