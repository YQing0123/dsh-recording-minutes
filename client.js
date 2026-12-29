/* dsh-recording-minutes client — generated from src/client.js + src/client.css */
(function () {
  var __RM_CSS__ = ".rm-root {\n  --rm-paper: #ffffff;\n  --rm-paper-deep: #f3f5f7;\n  --rm-card: #ffffff;\n  --rm-ink: #111827;\n  --rm-muted: #6b7280;\n  --rm-faint: #8b93a1;\n  --rm-line: rgba(17, 24, 39, 0.1);\n  --rm-line-strong: rgba(17, 24, 39, 0.2);\n  --rm-accent: #2563eb;\n  --rm-accent-deep: #1d4ed8;\n  --rm-accent-soft: #eff6ff;\n  --rm-green: #1d7a46;\n  --rm-green-soft: #eef7f1;\n  --rm-amber: #b45309;\n  --rm-amber-soft: #fff7e6;\n  --rm-red: #b42318;\n  --rm-red-soft: #fef1ef;\n  --rm-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 24px -18px rgba(16, 24, 40, 0.24);\n  --rm-shadow-soft: 0 1px 2px rgba(16, 24, 40, 0.04);\n  --rm-serif: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  --rm-sans: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  --rm-mono: \"SFMono-Regular\", \"JetBrains Mono\", Menlo, Consolas, monospace;\n  position: relative;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  color: var(--rm-ink);\n  font-family: var(--rm-sans);\n  font-size: 14px;\n  line-height: 1.55;\n  background: #ffffff;\n  color-scheme: light;\n}\n\n.rm-root * {\n  box-sizing: border-box;\n}\n\n.rm-root button,\n.rm-root input,\n.rm-root textarea,\n.rm-root select {\n  font: inherit;\n  color: inherit;\n}\n\n.rm-root button {\n  -webkit-tap-highlight-color: transparent;\n}\n\n.rm-root ::selection {\n  background: rgba(37, 99, 235, 0.16);\n}\n\n.rm-sr-only {\n  position: absolute !important;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.rm-home-scroll {\n  height: 100%;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(29, 27, 22, 0.22) transparent;\n}\n\n.rm-home-inner {\n  width: min(1180px, calc(100% - 64px));\n  margin: 0 auto;\n  padding: 28px 0 72px;\n}\n\n.rm-brand-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 32px;\n}\n\n.rm-brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n\n.rm-brand-mark {\n  width: 42px;\n  height: 42px;\n  display: grid;\n  place-items: center;\n  color: #fff8ef;\n  background: var(--rm-ink);\n  border-radius: 13px;\n  box-shadow: 4px 4px 0 rgba(232, 86, 46, 0.88);\n  flex: none;\n}\n\n.rm-brand-text {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.22;\n}\n\n.rm-brand-name {\n  font-size: 17px;\n  font-weight: 700;\n  letter-spacing: 0.03em;\n}\n\n.rm-brand-caption {\n  margin-top: 3px;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  letter-spacing: 0.15em;\n  color: var(--rm-muted);\n  text-transform: uppercase;\n}\n\n.rm-brand-badge {\n  display: inline-flex;\n  align-items: center;\n  margin-left: 6px;\n  padding: 2px 8px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n  border: 1px solid rgba(232, 86, 46, 0.2);\n  border-radius: 999px;\n  white-space: nowrap;\n}\n\n.rm-top-meta {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n\n.rm-top-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 30px;\n  padding: 0 11px;\n  font-size: 12px;\n  color: var(--rm-muted);\n  background: rgba(255, 253, 248, 0.55);\n  border: 1px solid var(--rm-line);\n  border-radius: 999px;\n  white-space: nowrap;\n}\n\n.rm-top-pill.ok {\n  color: var(--rm-green);\n  background: rgba(232, 240, 235, 0.65);\n  border-color: rgba(38, 87, 74, 0.16);\n}\n\n.rm-top-pill.warn {\n  color: var(--rm-amber);\n  background: rgba(251, 241, 223, 0.72);\n  border-color: rgba(181, 118, 18, 0.2);\n}\n\n.rm-hero {\n  display: grid;\n  grid-template-columns: minmax(0, 1.04fr) minmax(380px, 0.96fr);\n  gap: clamp(28px, 4.6vw, 64px);\n  align-items: center;\n  min-height: 390px;\n}\n\n.rm-hero-copy {\n  padding: 12px 0 8px;\n  min-width: 0;\n}\n\n.rm-kicker {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin-bottom: 20px;\n  font-family: var(--rm-mono);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.17em;\n  color: var(--rm-accent-deep);\n}\n\n.rm-kicker::before {\n  content: \"\";\n  width: 24px;\n  height: 1px;\n  background: var(--rm-accent);\n}\n\n.rm-hero-title {\n  margin: 0;\n  font-family: var(--rm-serif);\n  font-weight: 700;\n  font-size: clamp(40px, 5.2vw, 66px);\n  line-height: 1.16;\n  letter-spacing: -0.035em;\n  text-wrap: balance;\n}\n\n.rm-hero-title em {\n  position: relative;\n  display: inline-block;\n  font-style: normal;\n  color: var(--rm-accent);\n  white-space: nowrap;\n}\n\n.rm-hero-title em::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 2px;\n  height: 7px;\n  border-radius: 50%;\n  background: rgba(232, 86, 46, 0.16);\n  transform: rotate(-1.5deg);\n  z-index: -1;\n}\n\n.rm-hero-lead {\n  max-width: 510px;\n  margin: 22px 0 0;\n  font-size: 15px;\n  line-height: 1.9;\n  color: var(--rm-muted);\n}\n\n.rm-hero-features {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 18px;\n  margin-top: 24px;\n  padding: 0;\n  list-style: none;\n  font-size: 12.5px;\n  color: #4e493f;\n}\n\n.rm-hero-features li {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.rm-hero-features li::before {\n  content: \"\";\n  width: 4px;\n  height: 4px;\n  border-radius: 50%;\n  background: var(--rm-accent);\n}\n\n.rm-console-card {\n  position: relative;\n  overflow: hidden;\n  padding: 25px 25px 21px;\n  background: var(--rm-card);\n  border: 1px solid rgba(29, 27, 22, 0.11);\n  border-radius: 28px;\n  box-shadow: var(--rm-shadow);\n}\n\n.rm-console-card::before {\n  content: \"\";\n  position: absolute;\n  width: 180px;\n  height: 180px;\n  right: -70px;\n  top: -70px;\n  border: 1px solid rgba(232, 86, 46, 0.16);\n  border-radius: 50%;\n  box-shadow: 0 0 0 26px rgba(232, 86, 46, 0.045), 0 0 0 54px rgba(232, 86, 46, 0.025);\n  pointer-events: none;\n}\n\n.rm-console-head {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n\n.rm-console-eyebrow {\n  margin-bottom: 5px;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  letter-spacing: 0.16em;\n  color: var(--rm-faint);\n}\n\n.rm-console-title {\n  margin: 0;\n  font-family: var(--rm-serif);\n  font-size: 22px;\n  line-height: 1.3;\n  letter-spacing: -0.02em;\n}\n\n.rm-console-stamp {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  color: var(--rm-accent-deep);\n  border: 1px dashed rgba(232, 86, 46, 0.45);\n  border-radius: 50%;\n  transform: rotate(8deg);\n  font-family: var(--rm-serif);\n  font-size: 12px;\n  line-height: 1.15;\n  text-align: center;\n}\n\n.rm-record-btn {\n  position: relative;\n  width: 100%;\n  min-height: 68px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  padding: 12px 26px;\n  border: 0;\n  border-radius: 19px;\n  color: #fffaf3;\n  background: linear-gradient(132deg, #f06a3f 0%, #e5542b 48%, #d4431e 100%);\n  box-shadow: 0 16px 28px -16px rgba(196, 63, 24, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.22);\n  cursor: pointer;\n  font-size: 19px;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease;\n}\n\n.rm-record-btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n  filter: saturate(1.04);\n  box-shadow: 0 22px 34px -16px rgba(196, 63, 24, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.22);\n}\n\n.rm-record-btn:active:not(:disabled) {\n  transform: translateY(0) scale(0.99);\n}\n\n.rm-record-btn:focus-visible,\n.rm-btn:focus-visible,\n.rm-meeting-row:focus-visible,\n.rm-tab:focus-visible,\n.rm-icon-btn:focus-visible,\n.rm-roster-chip:focus-visible,\n.rm-back-btn:focus-visible,\n.rm-speaker-btn:focus-visible {\n  outline: 2px solid var(--rm-accent);\n  outline-offset: 3px;\n}\n\n.rm-record-btn:disabled {\n  cursor: default;\n  opacity: 0.84;\n}\n\n.rm-record-btn-icon {\n  display: grid;\n  place-items: center;\n  width: 39px;\n  height: 39px;\n  border-radius: 50%;\n  background: rgba(255, 250, 243, 0.18);\n  box-shadow: inset 0 0 0 1px rgba(255, 250, 243, 0.32);\n}\n\n.rm-record-btn .rm-record-hint {\n  display: block;\n  margin-top: 2px;\n  font-size: 11px;\n  font-weight: 500;\n  letter-spacing: 0.03em;\n  opacity: 0.82;\n}\n\n.rm-record-btn .rm-record-label {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  line-height: 1.25;\n}\n\n.rm-source-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-top: 14px;\n}\n\n.rm-source-card {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  min-width: 0;\n  padding: 12px 11px;\n  border: 1px solid var(--rm-line);\n  border-radius: 14px;\n  background: rgba(248, 244, 236, 0.6);\n  cursor: pointer;\n  transition: border-color 160ms ease, background 160ms ease, box-shadow 160ms ease;\n}\n\n.rm-source-card:hover {\n  border-color: rgba(29, 27, 22, 0.25);\n}\n\n.rm-source-card.checked {\n  background: #fffaf4;\n  border-color: rgba(232, 86, 46, 0.42);\n  box-shadow: inset 0 0 0 1px rgba(232, 86, 46, 0.07);\n}\n\n.rm-source-card.disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.rm-source-card:focus-within {\n  outline: 2px solid var(--rm-accent);\n  outline-offset: 2px;\n}\n\n.rm-source-check {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 18px;\n  height: 18px;\n  margin-top: 1px;\n  border: 1.5px solid var(--rm-line-strong);\n  border-radius: 5px;\n  color: transparent;\n  background: rgba(255, 253, 248, 0.8);\n  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;\n}\n\n.rm-source-card.checked .rm-source-check {\n  color: #fffaf3;\n  background: var(--rm-accent);\n  border-color: var(--rm-accent);\n}\n\n.rm-source-copy {\n  min-width: 0;\n}\n\n.rm-source-name {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1.35;\n}\n\n.rm-source-desc {\n  margin-top: 2px;\n  font-size: 11.5px;\n  line-height: 1.5;\n  color: var(--rm-muted);\n}\n\n.rm-console-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 15px;\n  font-size: 11.5px;\n  color: var(--rm-faint);\n}\n\n.rm-model-box {\n  margin-top: 13px;\n  padding: 11px 12px;\n  border: 1px solid rgba(181, 118, 18, 0.2);\n  border-radius: 13px;\n  background: var(--rm-amber-soft);\n  font-size: 12px;\n  color: #785310;\n}\n\n.rm-model-box.ready {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  border-color: var(--rm-line);\n  background: rgba(248, 244, 236, 0.7);\n  color: var(--rm-muted);\n}\n\n.rm-inline-link {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--rm-accent-deep);\n  font-weight: 600;\n  cursor: pointer;\n  text-decoration: underline;\n  text-decoration-color: rgba(186, 55, 23, 0.35);\n  text-underline-offset: 3px;\n}\n\n.rm-inline-link:hover {\n  color: var(--rm-accent);\n}\n\n.rm-inline-link:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.rm-progress {\n  height: 5px;\n  margin-top: 9px;\n  overflow: hidden;\n  border-radius: 99px;\n  background: rgba(120, 83, 16, 0.13);\n}\n\n.rm-progress-bar {\n  height: 100%;\n  width: 0;\n  max-width: 100%;\n  border-radius: inherit;\n  background: linear-gradient(90deg, #c88b2d, #e8562e);\n  transition: width 300ms ease;\n}\n\n.rm-progress.indeterminate .rm-progress-bar {\n  width: 36% !important;\n  animation: rm-indeterminate 1.4s ease-in-out infinite;\n}\n\n@keyframes rm-indeterminate {\n  0% { transform: translateX(-110%); }\n  100% { transform: translateX(310%); }\n}\n\n.rm-spin {\n  animation: rm-spin 1s linear infinite;\n}\n\n@keyframes rm-spin {\n  to { transform: rotate(360deg); }\n}\n\n.rm-history {\n  margin-top: 48px;\n}\n\n.rm-section-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 18px;\n  margin-bottom: 17px;\n}\n\n.rm-section-title-wrap {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.rm-section-title {\n  margin: 0;\n  font-family: var(--rm-serif);\n  font-size: 25px;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n}\n\n.rm-count-pill {\n  display: inline-grid;\n  place-items: center;\n  min-width: 24px;\n  height: 21px;\n  padding: 0 7px;\n  border: 1px solid var(--rm-line);\n  border-radius: 999px;\n  font-family: var(--rm-mono);\n  font-size: 11px;\n  color: var(--rm-muted);\n}\n\n.rm-section-sub {\n  font-size: 12px;\n  color: var(--rm-faint);\n}\n\n.rm-meeting-list {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.rm-meeting-row {\n  position: relative;\n  width: 100%;\n  display: grid;\n  grid-template-columns: 64px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 18px;\n  padding: 17px 20px 17px 16px;\n  text-align: left;\n  border: 1px solid var(--rm-line);\n  border-radius: 19px;\n  background: rgba(255, 253, 248, 0.68);\n  cursor: pointer;\n  transition: transform 170ms ease, background 170ms ease, border-color 170ms ease, box-shadow 170ms ease;\n}\n\n.rm-meeting-row:hover {\n  transform: translateY(-2px);\n  background: var(--rm-card);\n  border-color: rgba(232, 86, 46, 0.3);\n  box-shadow: var(--rm-shadow-soft);\n}\n\n.rm-date-block {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 58px;\n  border-right: 1px solid var(--rm-line);\n  color: var(--rm-muted);\n  line-height: 1.1;\n}\n\n.rm-date-day {\n  font-family: var(--rm-serif);\n  font-size: 27px;\n  font-weight: 700;\n  color: var(--rm-ink);\n  letter-spacing: -0.04em;\n}\n\n.rm-date-month {\n  margin-top: 5px;\n  font-family: var(--rm-mono);\n  font-size: 9px;\n  letter-spacing: 0.09em;\n  color: var(--rm-faint);\n}\n\n.rm-row-main {\n  min-width: 0;\n}\n\n.rm-row-top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.rm-row-title {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 15px;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n}\n\n.rm-row-excerpt {\n  display: block;\n  max-width: 100%;\n  margin-top: 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12.5px;\n  color: var(--rm-muted);\n}\n\n.rm-row-meta {\n  display: flex;\n  align-items: center;\n  gap: 7px 12px;\n  flex-wrap: wrap;\n  margin-top: 7px;\n  font-size: 11.5px;\n  color: var(--rm-faint);\n}\n\n.rm-row-meta span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.rm-row-side {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding-left: 8px;\n}\n\n.rm-row-duration {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n  font-family: var(--rm-mono);\n  font-size: 12px;\n  color: var(--rm-muted);\n  white-space: nowrap;\n}\n\n.rm-row-duration small {\n  font-size: 9px;\n  letter-spacing: 0.10em;\n  color: var(--rm-faint);\n}\n\n.rm-row-arrow {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  min-width: 82px;\n  height: 34px;\n  padding: 0 11px 0 12px;\n  border: 1px solid var(--rm-line);\n  border-radius: 999px;\n  color: var(--rm-muted);\n  font-size: 11px;\n  font-weight: 600;\n  white-space: nowrap;\n  transition: color 160ms ease, background 160ms ease, border-color 160ms ease, transform 160ms ease;\n}\n\n.rm-meeting-row:hover .rm-row-arrow {\n  color: #fffaf3;\n  background: var(--rm-ink);\n  border-color: var(--rm-ink);\n  transform: translateX(2px);\n}\n\n.rm-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  height: 21px;\n  padding: 0 7px;\n  border-radius: 6px;\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  color: var(--rm-muted);\n  background: rgba(29, 27, 22, 0.055);\n  white-space: nowrap;\n}\n\n.rm-chip.accent {\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n}\n\n.rm-chip.green {\n  color: var(--rm-green);\n  background: var(--rm-green-soft);\n}\n\n.rm-chip.amber {\n  color: var(--rm-amber);\n  background: var(--rm-amber-soft);\n}\n\n.rm-empty-history {\n  display: flex;\n  align-items: center;\n  gap: 25px;\n  padding: 30px 34px;\n  border: 1px dashed var(--rm-line-strong);\n  border-radius: 22px;\n  background: rgba(255, 253, 248, 0.35);\n}\n\n.rm-empty-art {\n  position: relative;\n  flex: none;\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  background: var(--rm-accent-soft);\n  color: var(--rm-accent);\n  display: grid;\n  place-items: center;\n}\n\n.rm-empty-art::before,\n.rm-empty-art::after {\n  content: \"\";\n  position: absolute;\n  border: 1px solid rgba(232, 86, 46, 0.2);\n  border-radius: 50%;\n}\n\n.rm-empty-art::before {\n  inset: -10px;\n}\n\n.rm-empty-art::after {\n  inset: -22px;\n  border-color: rgba(232, 86, 46, 0.09);\n}\n\n.rm-empty-title {\n  margin: 0 0 5px;\n  font-family: var(--rm-serif);\n  font-size: 19px;\n  font-weight: 700;\n}\n\n.rm-empty-text {\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.7;\n  color: var(--rm-muted);\n}\n\n.rm-active-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 13px;\n  padding: 12px 16px;\n  border: 1px solid rgba(38, 87, 74, 0.2);\n  border-radius: 15px;\n  background: var(--rm-green-soft);\n  color: var(--rm-green);\n  font-size: 12.5px;\n}\n\n.rm-active-banner strong {\n  font-weight: 700;\n}\n\n.rm-toast {\n  position: absolute;\n  left: 50%;\n  bottom: 24px;\n  z-index: 50;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  max-width: min(560px, calc(100% - 36px));\n  padding: 12px 14px 12px 16px;\n  border: 1px solid var(--rm-line);\n  border-radius: 14px;\n  background: var(--rm-ink);\n  color: #fdf7ec;\n  box-shadow: 0 14px 38px -12px rgba(29, 27, 22, 0.5);\n  transform: translateX(-50%);\n  font-size: 12.5px;\n  line-height: 1.6;\n}\n\n.rm-toast.error {\n  background: #7f2e22;\n  border-color: rgba(255, 255, 255, 0.12);\n}\n\n.rm-toast.success {\n  background: #214b3f;\n  border-color: rgba(255, 255, 255, 0.12);\n}\n\n.rm-toast-action {\n  flex: none;\n  padding: 4px 9px;\n  border: 1px solid rgba(255, 255, 255, 0.28);\n  border-radius: 7px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rm-toast-close {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  opacity: 0.75;\n}\n\n/* ---------- Recording / detail workspace ---------- */\n\n.rm-detail {\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  padding: 18px 22px 18px;\n}\n\n.rm-detail-top {\n  flex: none;\n  padding: 2px 2px 14px;\n  border-bottom: 1px solid var(--rm-line);\n}\n\n.rm-detail-top-row {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n}\n\n.rm-detail-heading {\n  display: flex;\n  align-items: flex-start;\n  gap: 13px;\n  min-width: 0;\n  flex: 1;\n}\n\n.rm-back-btn {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 34px;\n  margin-top: 2px;\n  padding: 0 10px 0 7px;\n  border: 1px solid var(--rm-line);\n  border-radius: 10px;\n  background: rgba(255, 253, 248, 0.55);\n  color: var(--rm-muted);\n  font-size: 12px;\n  cursor: pointer;\n  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;\n}\n\n.rm-back-btn:hover {\n  background: var(--rm-card);\n  color: var(--rm-ink);\n  border-color: var(--rm-line-strong);\n}\n\n.rm-title-wrap {\n  min-width: 0;\n  flex: 1;\n}\n\n.rm-title-line {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.rm-detail-title {\n  min-width: 0;\n  margin: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-family: var(--rm-serif);\n  font-size: clamp(20px, 2.25vw, 29px);\n  font-weight: 700;\n  line-height: 1.25;\n  letter-spacing: -0.025em;\n}\n\n.rm-title-edit-btn {\n  flex: none;\n}\n\n.rm-title-form {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n\n.rm-title-input {\n  width: min(520px, 100%);\n  height: 36px;\n  padding: 0 11px;\n  border: 1px solid rgba(232, 86, 46, 0.55);\n  border-radius: 9px;\n  outline: none;\n  background: var(--rm-card);\n  box-shadow: 0 0 0 3px rgba(232, 86, 46, 0.09);\n  font-family: var(--rm-serif);\n  font-size: 21px;\n  font-weight: 700;\n}\n\n.rm-detail-meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px 10px;\n  margin-top: 5px;\n  padding-left: 2px;\n  font-size: 11.5px;\n  color: var(--rm-muted);\n}\n\n.rm-detail-meta .dot {\n  width: 3px;\n  height: 3px;\n  border-radius: 50%;\n  background: var(--rm-faint);\n}\n\n.rm-live-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 24px;\n  padding: 0 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 650;\n  white-space: nowrap;\n}\n\n.rm-live-pill.live {\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n}\n\n.rm-live-pill.paused {\n  color: var(--rm-amber);\n  background: var(--rm-amber-soft);\n}\n\n.rm-live-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n.rm-live-pill.live .rm-live-dot {\n  animation: rm-pulse 1.35s ease-in-out infinite;\n}\n\n@keyframes rm-pulse {\n  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(232, 86, 46, 0.35); }\n  50% { opacity: 0.55; box-shadow: 0 0 0 4px rgba(232, 86, 46, 0.06); }\n}\n\n.rm-detail-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  flex-wrap: wrap;\n  flex: none;\n}\n\n.rm-clock {\n  font-family: var(--rm-mono);\n  font-size: 18px;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--rm-ink);\n}\n\n.rm-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 13px;\n  border: 1px solid var(--rm-line);\n  border-radius: 10px;\n  background: rgba(255, 253, 248, 0.65);\n  color: var(--rm-ink);\n  cursor: pointer;\n  font-size: 12.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  transition: background 140ms ease, border-color 140ms ease, transform 140ms ease, opacity 140ms ease;\n}\n\n.rm-btn:hover:not(:disabled) {\n  background: var(--rm-card);\n  border-color: var(--rm-line-strong);\n}\n\n.rm-btn:active:not(:disabled) {\n  transform: translateY(1px);\n}\n\n.rm-btn:disabled {\n  cursor: default;\n  opacity: 0.5;\n}\n\n.rm-btn.primary {\n  color: #fffaf3;\n  background: var(--rm-ink);\n  border-color: var(--rm-ink);\n}\n\n.rm-btn.primary:hover:not(:disabled) {\n  background: #312d25;\n  border-color: #312d25;\n}\n\n.rm-btn.accent {\n  color: #fffaf3;\n  background: var(--rm-accent);\n  border-color: var(--rm-accent);\n  box-shadow: 0 8px 18px -12px rgba(196, 63, 24, 0.7);\n}\n\n.rm-btn.accent:hover:not(:disabled) {\n  background: var(--rm-accent-deep);\n  border-color: var(--rm-accent-deep);\n}\n\n.rm-btn.danger {\n  color: #fffaf3;\n  background: var(--rm-red);\n  border-color: var(--rm-red);\n}\n\n.rm-btn.danger:hover:not(:disabled) {\n  background: #9d2c20;\n  border-color: #9d2c20;\n}\n\n.rm-btn.ghost {\n  background: transparent;\n}\n\n.rm-btn.small {\n  height: 28px;\n  padding: 0 9px;\n  border-radius: 8px;\n  font-size: 11.5px;\n}\n\n.rm-icon-btn {\n  display: inline-grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--rm-muted);\n  cursor: pointer;\n}\n\n.rm-icon-btn:hover {\n  color: var(--rm-ink);\n  background: rgba(29, 27, 22, 0.055);\n}\n\n.rm-detail-livebar {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 12px;\n  padding: 8px 11px;\n  border-radius: 11px;\n  background: rgba(255, 253, 248, 0.46);\n  border: 1px solid var(--rm-line);\n}\n\n.rm-detail-livebar-label {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 78px;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--rm-muted);\n}\n\n.rm-detail-livebar .rm-livebar-note {\n  flex: none;\n  font-size: 11px;\n  color: var(--rm-faint);\n  white-space: nowrap;\n}\n\n.rm-wave {\n  flex: 1;\n  min-width: 40px;\n  height: 26px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  overflow: hidden;\n}\n\n.rm-wave-bar {\n  flex: 1;\n  max-width: 5px;\n  min-width: 2px;\n  height: 100%;\n  border-radius: 99px;\n  background: linear-gradient(180deg, #f07b55, #d94a24);\n  transform-origin: center;\n  opacity: 0.82;\n  will-change: transform;\n  transition: transform 70ms linear;\n}\n\n.rm-wave.paused .rm-wave-bar {\n  background: #b9a889;\n  opacity: 0.55;\n}\n\n.rm-wave.active .rm-wave-bar:nth-child(3n) {\n  opacity: 0.55;\n}\n\n.rm-detail-grid {\n  flex: 1;\n  min-height: 0;\n  display: grid;\n  grid-template-columns: minmax(300px, 39%) minmax(0, 61%);\n  gap: 16px;\n  padding-top: 14px;\n}\n\n.rm-pane {\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--rm-line);\n  border-radius: 20px;\n  background: rgba(255, 253, 248, 0.7);\n  box-shadow: var(--rm-shadow-soft);\n  overflow: hidden;\n}\n\n.rm-transcript-pane {\n  background: rgba(255, 253, 248, 0.58);\n}\n\n.rm-work-pane {\n  background: var(--rm-card);\n}\n\n.rm-pane-head {\n  flex: none;\n  padding: 15px 17px 11px;\n}\n\n.rm-pane-head-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.rm-pane-title {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0;\n  font-family: var(--rm-serif);\n  font-size: 17px;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n\n.rm-pane-title small {\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  font-weight: 500;\n  letter-spacing: 0.04em;\n  color: var(--rm-faint);\n}\n\n.rm-roster {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 10px;\n}\n\n.rm-roster-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  max-width: 100%;\n  height: 26px;\n  padding: 0 8px;\n  border: 1px solid var(--rm-line);\n  border-radius: 8px;\n  background: rgba(248, 244, 236, 0.64);\n  color: var(--rm-ink);\n  cursor: pointer;\n  font-size: 11.5px;\n  white-space: nowrap;\n  transition: border-color 140ms ease, background 140ms ease;\n}\n\n.rm-roster-chip:hover {\n  border-color: rgba(232, 86, 46, 0.4);\n  background: var(--rm-accent-soft);\n}\n\n.rm-roster-chip .rm-roster-count {\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  color: var(--rm-faint);\n}\n\n.rm-roster-chip.add {\n  border-style: dashed;\n  color: var(--rm-accent-deep);\n  background: transparent;\n}\n\n.rm-roster-chip:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.rm-audio-bar {\n  flex: none;\n  padding: 0 15px 11px;\n}\n\n.rm-audio-shell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 7px 10px 7px 12px;\n  border: 1px solid var(--rm-line);\n  border-radius: 12px;\n  background: rgba(248, 244, 236, 0.58);\n}\n\n.rm-audio-label {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--rm-muted);\n  white-space: nowrap;\n}\n\n.rm-audio-shell audio {\n  flex: 1;\n  min-width: 0;\n  height: 30px;\n  width: 100%;\n}\n\n.rm-transcript-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 2px 17px 12px 17px;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(29, 27, 22, 0.18) transparent;\n  border-top: 1px solid rgba(29, 27, 22, 0.06);\n}\n\n.rm-transcript-scroll::-webkit-scrollbar,\n.rm-editor::-webkit-scrollbar,\n.rm-home-scroll::-webkit-scrollbar {\n  width: 6px;\n}\n\n.rm-transcript-scroll::-webkit-scrollbar-thumb,\n.rm-editor::-webkit-scrollbar-thumb,\n.rm-home-scroll::-webkit-scrollbar-thumb {\n  background: rgba(29, 27, 22, 0.17);\n  border-radius: 99px;\n}\n\n.rm-caption {\n  display: grid;\n  grid-template-columns: 42px minmax(0, 1fr);\n  gap: 9px;\n  padding: 12px 0 12px;\n  border-bottom: 1px solid rgba(29, 27, 22, 0.065);\n  animation: rm-rise 220ms ease both;\n}\n\n.rm-caption:last-child {\n  border-bottom: 0;\n}\n\n@keyframes rm-rise {\n  from { opacity: 0; transform: translateY(4px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.rm-caption-time {\n  padding-top: 2px;\n  font-family: var(--rm-mono);\n  font-size: 10.5px;\n  color: var(--rm-faint);\n  letter-spacing: -0.02em;\n  white-space: nowrap;\n}\n\n.rm-caption-body {\n  min-width: 0;\n}\n\n.rm-caption-speaker-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 4px;\n}\n\n.rm-speaker-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 1px 7px 1px 0;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--rm-accent-deep);\n  font-size: 11.5px;\n  font-weight: 650;\n  cursor: pointer;\n}\n\n.rm-speaker-btn:disabled {\n  cursor: default;\n  color: var(--rm-muted);\n}\n\n.rm-speaker-btn:hover:not(:disabled) {\n  background: var(--rm-accent-soft);\n}\n\n.rm-source-tag {\n  height: 18px;\n  display: inline-flex;\n  align-items: center;\n  padding: 0 6px;\n  border-radius: 4px;\n  background: rgba(29, 27, 22, 0.05);\n  font-size: 10px;\n  color: var(--rm-muted);\n}\n\n.rm-caption-text {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.8;\n  color: #353128;\n  overflow-wrap: anywhere;\n}\n\n.rm-caption.partial .rm-caption-text {\n  color: var(--rm-muted);\n}\n\n.rm-pane-status {\n  flex: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 38px;\n  padding: 8px 17px;\n  border-top: 1px solid rgba(29, 27, 22, 0.07);\n  background: rgba(248, 244, 236, 0.46);\n  font-size: 11px;\n  color: var(--rm-muted);\n}\n\n.rm-pane-status .grow {\n  flex: 1;\n  min-width: 0;\n}\n\n.rm-diarize-bar {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 9px 17px;\n  border-top: 1px solid rgba(29, 27, 22, 0.06);\n  background: var(--rm-green-soft);\n  color: var(--rm-green);\n  font-size: 11.5px;\n}\n\n.rm-empty-pane {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 26px;\n  color: var(--rm-muted);\n}\n\n.rm-empty-orb {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 54px;\n  height: 54px;\n  margin-bottom: 15px;\n  border-radius: 50%;\n  background: var(--rm-accent-soft);\n  color: var(--rm-accent);\n}\n\n.rm-empty-orb.recording {\n  animation: rm-orb 1.8s ease-in-out infinite;\n}\n\n@keyframes rm-orb {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(232, 86, 46, 0.17); }\n  50% { box-shadow: 0 0 0 12px rgba(232, 86, 46, 0); }\n}\n\n.rm-empty-pane h3 {\n  margin: 0 0 5px;\n  font-family: var(--rm-serif);\n  font-size: 16px;\n  color: var(--rm-ink);\n}\n\n.rm-empty-pane p {\n  max-width: 270px;\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n/* Right-hand workspace tabs */\n\n.rm-work-tabs {\n  flex: none;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 11px 14px 0;\n  border-bottom: 1px solid var(--rm-line);\n}\n\n.rm-tab {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 39px;\n  padding: 0 13px;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  color: var(--rm-muted);\n  cursor: pointer;\n  font-size: 12.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  transition: color 140ms ease;\n}\n\n.rm-tab:hover {\n  color: var(--rm-ink);\n}\n\n.rm-tab.active {\n  color: var(--rm-ink);\n  border-bottom-color: var(--rm-accent);\n}\n\n.rm-tab-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--rm-accent);\n}\n\n.rm-tab-count {\n  font-family: var(--rm-mono);\n  font-size: 9.5px;\n  font-weight: 500;\n  color: var(--rm-faint);\n}\n\n.rm-work-body {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rm-summary-panel {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rm-summary-bar {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 9px 14px;\n  border-bottom: 1px solid rgba(29, 27, 22, 0.07);\n  background: rgba(248, 244, 236, 0.43);\n  font-size: 11.5px;\n  color: var(--rm-muted);\n}\n\n.rm-summary-bar-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.rm-summary-bar-actions {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n}\n\n.rm-summary-frame-wrap {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n  padding: 8px;\n  background: #f1ebdf;\n}\n\n.rm-summary-iframe {\n  width: 100%;\n  height: 100%;\n  display: block;\n  border: 1px solid var(--rm-line);\n  border-radius: 12px;\n  background: #fff;\n}\n\n.rm-gen-shell {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: clamp(25px, 5vh, 48px) clamp(20px, 5vw, 58px);\n  background:\n    radial-gradient(550px 260px at 100% 0%, rgba(232, 86, 46, 0.08), transparent 70%),\n    linear-gradient(180deg, #fffdf8 0%, #fbf5e9 100%);\n}\n\n.rm-gen-card {\n  max-width: 560px;\n  margin: 0 auto;\n}\n\n.rm-gen-mark {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  margin-bottom: 14px;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.13em;\n  color: var(--rm-accent-deep);\n}\n\n.rm-gen-title {\n  margin: 0 0 10px;\n  font-family: var(--rm-serif);\n  font-size: clamp(25px, 3.1vw, 38px);\n  line-height: 1.26;\n  letter-spacing: -0.035em;\n}\n\n.rm-gen-title em {\n  font-style: normal;\n  color: var(--rm-accent);\n}\n\n.rm-gen-desc {\n  margin: 0 0 22px;\n  font-size: 13px;\n  line-height: 1.85;\n  color: var(--rm-muted);\n}\n\n.rm-field {\n  margin-top: 13px;\n}\n\n.rm-field label {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 5px;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #554f43;\n}\n\n.rm-field label small {\n  font-weight: 400;\n  color: var(--rm-faint);\n}\n\n.rm-select,\n.rm-textarea {\n  width: 100%;\n  border: 1px solid var(--rm-line);\n  border-radius: 10px;\n  background: rgba(255, 253, 248, 0.84);\n  color: var(--rm-ink);\n  outline: none;\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n\n.rm-select {\n  height: 38px;\n  padding: 0 10px;\n  font-size: 12.5px;\n}\n\n.rm-textarea {\n  min-height: 75px;\n  padding: 9px 11px;\n  resize: vertical;\n  line-height: 1.7;\n  font-size: 12.5px;\n}\n\n.rm-select:focus,\n.rm-textarea:focus {\n  border-color: rgba(232, 86, 46, 0.55);\n  box-shadow: 0 0 0 3px rgba(232, 86, 46, 0.09);\n}\n\n.rm-field-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 11px;\n}\n\n.rm-gen-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 9px;\n  margin-top: 20px;\n}\n\n.rm-gen-note {\n  margin: 10px 0 0;\n  font-size: 11px;\n  line-height: 1.65;\n  color: var(--rm-faint);\n}\n\n.rm-error-box {\n  margin-top: 14px;\n  padding: 11px 13px;\n  border: 1px solid rgba(183, 58, 44, 0.22);\n  border-radius: 11px;\n  background: var(--rm-red-soft);\n  color: #7d2a1e;\n  font-size: 12.5px;\n  line-height: 1.7;\n  overflow-wrap: anywhere;\n}\n\n.rm-info-box {\n  margin-top: 14px;\n  padding: 11px 13px;\n  border: 1px solid rgba(38, 87, 74, 0.16);\n  border-radius: 11px;\n  background: var(--rm-green-soft);\n  color: var(--rm-green);\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n.rm-job {\n  padding: clamp(22px, 5vh, 42px) clamp(18px, 5vw, 50px);\n}\n\n.rm-job .rm-gen-mark {\n  margin-bottom: 10px;\n}\n\n.rm-job-title {\n  margin: 0 0 5px;\n  font-family: var(--rm-serif);\n  font-size: 26px;\n  letter-spacing: -0.03em;\n}\n\n.rm-job-stage {\n  margin: 0 0 18px;\n  font-size: 13px;\n  color: var(--rm-muted);\n}\n\n.rm-stages {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  margin: 0 0 20px;\n  padding: 0;\n  list-style: none;\n}\n\n.rm-stage {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 7px 0;\n  color: var(--rm-faint);\n  font-size: 12px;\n}\n\n.rm-stage-dot {\n  width: 16px;\n  height: 16px;\n  display: grid;\n  place-items: center;\n  border: 1px solid currentColor;\n  border-radius: 50%;\n  font-size: 9px;\n  flex: none;\n}\n\n.rm-stage.done {\n  color: var(--rm-green);\n}\n\n.rm-stage.current {\n  color: var(--rm-accent-deep);\n  font-weight: 600;\n}\n\n.rm-stage.current .rm-stage-dot {\n  border-color: var(--rm-accent);\n  background: var(--rm-accent);\n  color: #fffaf3;\n}\n\n.rm-gen-status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 26px;\n  padding: 0 10px;\n  border-radius: 999px;\n  background: var(--rm-accent-soft);\n  color: var(--rm-accent-deep);\n  font-size: 11px;\n  font-weight: 600;\n}\n\n/* Markdown editor tabs */\n\n.rm-editor-wrap {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rm-editor-toolbar {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 13px;\n  border-bottom: 1px solid rgba(29, 27, 22, 0.07);\n  background: rgba(248, 244, 236, 0.43);\n  font-size: 11.5px;\n  color: var(--rm-muted);\n}\n\n.rm-editor-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--rm-faint);\n}\n\n.rm-editor-status.error {\n  color: var(--rm-red);\n}\n\n.rm-editor {\n  flex: 1;\n  min-height: 0;\n  width: 100%;\n  padding: 19px 22px 28px;\n  border: 0;\n  outline: none;\n  resize: none;\n  background: transparent;\n  color: #322e26;\n  font-family: var(--rm-mono);\n  font-size: 12.5px;\n  line-height: 1.9;\n  tab-size: 2;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(29, 27, 22, 0.18) transparent;\n}\n\n.rm-editor.notes {\n  font-family: var(--rm-sans);\n  font-size: 14px;\n  line-height: 1.95;\n}\n\n.rm-editor::placeholder {\n  color: #ada494;\n}\n\n/* Speaker dialog + generic modal */\n\n.rm-modal-backdrop {\n  position: absolute;\n  inset: 0;\n  z-index: 30;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 22px;\n  background: rgba(29, 27, 22, 0.32);\n  backdrop-filter: blur(4px);\n}\n\n.rm-modal {\n  width: min(390px, 100%);\n  padding: 23px;\n  border: 1px solid var(--rm-line);\n  border-radius: 20px;\n  background: var(--rm-card);\n  box-shadow: 0 24px 70px -18px rgba(29, 27, 22, 0.45);\n}\n\n.rm-modal-kicker {\n  margin-bottom: 5px;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  letter-spacing: 0.12em;\n  color: var(--rm-accent-deep);\n}\n\n.rm-modal-title {\n  margin: 0 0 7px;\n  font-family: var(--rm-serif);\n  font-size: 22px;\n  line-height: 1.3;\n  letter-spacing: -0.025em;\n}\n\n.rm-modal-desc {\n  margin: 0 0 15px;\n  font-size: 12.5px;\n  line-height: 1.7;\n  color: var(--rm-muted);\n}\n\n.rm-modal-input {\n  width: 100%;\n  height: 42px;\n  padding: 0 12px;\n  border: 1px solid rgba(232, 86, 46, 0.5);\n  border-radius: 10px;\n  outline: none;\n  background: #fffdf8;\n  box-shadow: 0 0 0 3px rgba(232, 86, 46, 0.09);\n  font-size: 14px;\n}\n\n.rm-modal-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 18px;\n}\n\n.rm-modal-actions .left {\n  margin-right: auto;\n}\n\n@media (max-width: 1020px) {\n  .rm-home-inner {\n    width: min(100% - 36px, 760px);\n  }\n\n  .rm-hero {\n    grid-template-columns: 1fr;\n    gap: 26px;\n  }\n\n  .rm-hero-title {\n    font-size: clamp(38px, 8vw, 58px);\n  }\n\n  .rm-hero-lead {\n    max-width: 600px;\n  }\n\n  .rm-console-card {\n    max-width: 560px;\n  }\n}\n\n@media (max-width: 860px) {\n  .rm-detail {\n    padding: 12px;\n    overflow-y: auto;\n    display: block;\n  }\n\n  .rm-detail-top {\n    position: sticky;\n    top: -12px;\n    z-index: 8;\n    margin: -12px -12px 0;\n    padding: 16px 14px 11px;\n    background: rgba(246, 240, 229, 0.96);\n    backdrop-filter: blur(8px);\n  }\n\n  .rm-detail-grid {\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n    gap: 13px;\n    padding-top: 12px;\n  }\n\n  .rm-pane {\n    overflow: visible;\n    border-radius: 17px;\n  }\n\n  .rm-transcript-pane {\n    max-height: 55vh;\n  }\n\n  .rm-transcript-scroll {\n    max-height: 36vh;\n  }\n\n  .rm-work-pane {\n    min-height: 65vh;\n  }\n\n  .rm-summary-frame-wrap {\n    min-height: 480px;\n  }\n\n  .rm-detail-top-row {\n    flex-direction: column;\n    gap: 9px;\n  }\n\n  .rm-detail-actions {\n    justify-content: flex-start;\n    padding-left: 42px;\n  }\n}\n\n@media (max-width: 600px) {\n  .rm-home-inner {\n    width: min(100% - 24px, 760px);\n    padding-top: 18px;\n  }\n\n  .rm-brand-bar {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 11px;\n  }\n\n  .rm-top-meta {\n    justify-content: flex-start;\n  }\n\n  .rm-source-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .rm-section-head {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 4px;\n  }\n\n  .rm-meeting-row {\n    grid-template-columns: 45px minmax(0, 1fr);\n    gap: 11px;\n    padding: 13px 12px 13px 10px;\n  }\n\n  .rm-row-side {\n    grid-column: 2;\n    justify-content: space-between;\n    padding-left: 0;\n  }\n\n  .rm-row-duration {\n    align-items: flex-start;\n    flex-direction: row;\n    gap: 7px;\n  }\n\n  .rm-row-arrow {\n    min-width: 0;\n    height: 28px;\n    padding: 0 9px 0 10px;\n    font-size: 10px;\n  }\n\n  .rm-empty-history {\n    padding: 25px 20px;\n    gap: 16px;\n  }\n\n  .rm-empty-art {\n    display: none;\n  }\n\n  .rm-detail-actions {\n    padding-left: 0;\n  }\n\n  .rm-field-row {\n    grid-template-columns: 1fr;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .rm-root *,\n  .rm-root *::before,\n  .rm-root *::after {\n    animation-duration: 0.001ms !important;\n    animation-iteration-count: 1 !important;\n    scroll-behavior: auto !important;\n    transition-duration: 0.001ms !important;\n  }\n}\n\n/* ========================================================================== \n   DSH visual refresh — quiet surfaces, system sans, blue accents\n   ========================================================================== */\n\n.rm-root .rm-home-scroll {\n  background: #fff;\n  scrollbar-color: rgba(17, 24, 39, 0.18) transparent;\n}\n\n.rm-root .rm-home-inner {\n  width: min(1080px, calc(100% - 48px));\n  padding: 20px 0 48px;\n}\n\n.rm-root .rm-brand-bar {\n  margin-bottom: 12px;\n  gap: 14px;\n}\n\n.rm-root .rm-brand {\n  gap: 9px;\n}\n\n.rm-root .rm-brand-mark {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: var(--rm-accent);\n  color: #fff;\n  box-shadow: none;\n}\n\n.rm-root .rm-brand-name {\n  display: flex;\n  align-items: center;\n  font-size: 14.5px;\n  font-weight: 650;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-brand-badge {\n  height: 18px;\n  margin-left: 6px;\n  padding: 0 6px;\n  border-radius: 4px;\n  border-color: #dbeafe;\n  background: #eff6ff;\n  color: var(--rm-accent-deep);\n  font-size: 10px;\n  font-weight: 500;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-brand-caption {\n  margin-top: 2px;\n  font-family: var(--rm-sans);\n  font-size: 11px;\n  letter-spacing: 0;\n  text-transform: none;\n  color: var(--rm-faint);\n}\n\n.rm-root .rm-top-pill {\n  height: 28px;\n  padding: 0 9px;\n  border-radius: 6px;\n  background: #fff;\n  border-color: #e5e7eb;\n  font-size: 11px;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-top-pill.ok {\n  color: #1d6b40;\n  background: #f4faf6;\n  border-color: #dcebe2;\n}\n\n.rm-root .rm-hero {\n  grid-template-columns: minmax(0, 1.12fr) minmax(360px, 0.88fr);\n  gap: 36px;\n  align-items: start;\n  min-height: 0;\n  padding: 26px 0 30px;\n}\n\n.rm-root .rm-hero-copy {\n  padding: 18px 0 0;\n}\n\n.rm-root .rm-kicker {\n  margin-bottom: 12px;\n  font-family: var(--rm-sans);\n  font-size: 12px;\n  font-weight: 500;\n  letter-spacing: 0;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-kicker::before {\n  display: none;\n}\n\n.rm-root .rm-hero-title {\n  font-family: var(--rm-sans);\n  font-weight: 650;\n  font-size: clamp(28px, 3vw, 36px);\n  line-height: 1.32;\n  letter-spacing: -0.025em;\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-hero-title em {\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-hero-title em::after {\n  display: none;\n}\n\n.rm-root .rm-hero-lead {\n  max-width: 520px;\n  margin-top: 14px;\n  font-size: 13.5px;\n  line-height: 1.85;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-hero-features {\n  gap: 6px;\n  margin-top: 16px;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-hero-features li {\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 5px;\n  background: #f5f6f8;\n  font-size: 11.5px;\n  color: #4b5563;\n}\n\n.rm-root .rm-hero-features li::before {\n  display: none;\n}\n\n.rm-root .rm-console-card {\n  padding: 17px 17px 15px;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  background: #fff;\n  box-shadow: 0 10px 28px -24px rgba(16, 24, 40, 0.4);\n}\n\n.rm-root .rm-console-card::before {\n  display: none;\n}\n\n.rm-root .rm-console-head {\n  align-items: center;\n  margin-bottom: 11px;\n}\n\n.rm-root .rm-console-eyebrow {\n  margin-bottom: 2px;\n  font-family: var(--rm-sans);\n  font-size: 11px;\n  letter-spacing: 0;\n  color: var(--rm-faint);\n}\n\n.rm-root .rm-console-title {\n  font-family: var(--rm-sans);\n  font-size: 16px;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n}\n\n.rm-root .rm-console-stamp {\n  width: auto;\n  height: 22px;\n  padding: 0 7px;\n  border: 1px solid #e5e7eb;\n  border-radius: 5px;\n  background: #fafafa;\n  transform: none;\n  font-family: var(--rm-sans);\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 1;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-record-btn {\n  min-height: 56px;\n  gap: 10px;\n  padding: 9px 18px;\n  border: 0;\n  border-radius: 9px;\n  color: #fff;\n  background: var(--rm-accent);\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);\n  font-family: var(--rm-sans);\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: 0;\n  transition: background 140ms ease;\n}\n\n.rm-root .rm-record-btn:hover:not(:disabled) {\n  transform: none;\n  filter: none;\n  background: var(--rm-accent-deep);\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);\n}\n\n.rm-root .rm-record-btn:active:not(:disabled) {\n  transform: none;\n  background: #1e40af;\n}\n\n.rm-root .rm-record-btn:disabled {\n  opacity: 0.6;\n}\n\n.rm-root .rm-record-btn-icon {\n  width: 30px;\n  height: 30px;\n  border-radius: 7px;\n  background: rgba(255, 255, 255, 0.15);\n  box-shadow: none;\n}\n\n.rm-root .rm-record-btn .rm-record-hint {\n  margin-top: 1px;\n  font-size: 10.5px;\n  font-weight: 400;\n  letter-spacing: 0;\n  opacity: 0.82;\n}\n\n.rm-root .rm-source-grid {\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.rm-root .rm-source-card {\n  gap: 8px;\n  padding: 10px;\n  border-color: #e5e7eb;\n  border-radius: 8px;\n  background: #fff;\n}\n\n.rm-root .rm-source-card:hover {\n  border-color: #cbd5e1;\n}\n\n.rm-root .rm-source-card.checked {\n  background: #f7faff;\n  border-color: #93b4ff;\n  box-shadow: none;\n}\n\n.rm-root .rm-source-check {\n  width: 16px;\n  height: 16px;\n  border-radius: 4px;\n  background: #fff;\n}\n\n.rm-root .rm-source-card.checked .rm-source-check {\n  color: #fff;\n  background: var(--rm-accent);\n  border-color: var(--rm-accent);\n}\n\n.rm-root .rm-source-name {\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-source-desc {\n  font-size: 11px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-model-box,\n.rm-root .rm-model-box.ready {\n  margin-top: 10px;\n  padding: 8px 10px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #f8fafc;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n}\n\n.rm-root .rm-model-box:not(.ready) {\n  border-color: #f1d9a7;\n  background: #fffbeb;\n  color: #8a5a12;\n}\n\n.rm-root .rm-progress {\n  background: #fde9c8;\n}\n\n.rm-root .rm-progress-bar {\n  background: var(--rm-accent);\n}\n\n.rm-root .rm-inline-link {\n  color: var(--rm-accent-deep);\n  text-decoration-color: rgba(37, 99, 235, 0.3);\n}\n\n.rm-root .rm-console-note {\n  margin-top: 10px;\n  font-size: 10.5px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-active-banner {\n  margin-bottom: 10px;\n  padding: 9px 10px;\n  border: 1px solid #dcebe2;\n  border-radius: 8px;\n  background: #f4faf6;\n  color: #1d6b40;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-history {\n  margin-top: 6px;\n}\n\n.rm-root .rm-section-head {\n  margin-bottom: 10px;\n}\n\n.rm-root .rm-section-title {\n  font-family: var(--rm-sans);\n  font-size: 18px;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n}\n\n.rm-root .rm-section-sub {\n  font-size: 11px;\n  color: var(--rm-faint);\n}\n\n.rm-root .rm-history-tools {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 6px 10px;\n}\n\n.rm-root .rm-history-formats {\n  white-space: nowrap;\n}\n\n.rm-root .rm-history-import-btn {\n  flex: none;\n  gap: 5px;\n}\n\n.rm-root .rm-history-import-btn svg {\n  flex: none;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-count-pill {\n  height: 19px;\n  min-width: 22px;\n  font-family: var(--rm-sans);\n  font-size: 10.5px;\n}\n\n.rm-root .rm-meeting-list {\n  gap: 8px;\n}\n\n.rm-root .rm-meeting-row {\n  grid-template-columns: 46px minmax(0, 1fr) auto;\n  gap: 13px;\n  padding: 12px 13px 12px 11px;\n  border-color: #e5e7eb;\n  border-radius: 10px;\n  background: #fff;\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n\n.rm-root .rm-meeting-row:hover {\n  transform: none;\n  background: #fff;\n  border-color: #cbd5e1;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);\n}\n\n.rm-root .rm-date-block {\n  width: 44px;\n  height: 42px;\n  border-right: 0;\n  border-radius: 7px;\n  background: #f3f4f6;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-date-day {\n  font-family: var(--rm-sans);\n  font-size: 18px;\n  font-weight: 600;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-date-month {\n  margin-top: 1px;\n  font-family: var(--rm-sans);\n  font-size: 9px;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-row-title {\n  font-size: 13.5px;\n  font-weight: 600;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-row-excerpt {\n  margin-top: 2px;\n  font-size: 12px;\n}\n\n.rm-root .rm-row-meta {\n  gap: 3px 10px;\n  margin-top: 3px;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-row-side {\n  gap: 10px;\n  padding-left: 4px;\n}\n\n.rm-root .rm-row-duration {\n  gap: 1px;\n  font-family: var(--rm-sans);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-row-duration small {\n  display: none;\n}\n\n.rm-root .rm-row-arrow {\n  min-width: 76px;\n  height: 28px;\n  padding: 0 8px 0 10px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  color: var(--rm-muted);\n  font-size: 11px;\n  font-weight: 500;\n}\n\n.rm-root .rm-meeting-row:hover .rm-row-arrow {\n  transform: none;\n  color: var(--rm-ink);\n  background: #f3f4f6;\n  border-color: #cbd5e1;\n}\n\n.rm-root .rm-chip {\n  height: 18px;\n  border-radius: 4px;\n  font-size: 10px;\n  font-weight: 500;\n  background: #f3f4f6;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-chip.accent {\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n}\n\n.rm-root .rm-chip.green {\n  color: var(--rm-green);\n  background: var(--rm-green-soft);\n}\n\n.rm-root .rm-chip.amber {\n  color: var(--rm-amber);\n  background: var(--rm-amber-soft);\n}\n\n.rm-root .rm-empty-history {\n  gap: 15px;\n  padding: 22px 18px;\n  border-color: #e5e7eb;\n  border-radius: 10px;\n  background: #fafbfc;\n}\n\n.rm-root .rm-empty-art {\n  width: 48px;\n  height: 48px;\n  border-radius: 10px;\n  background: #eff6ff;\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-empty-art::before,\n.rm-root .rm-empty-art::after {\n  display: none;\n}\n\n.rm-root .rm-empty-title {\n  margin-bottom: 3px;\n  font-family: var(--rm-sans);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.rm-root .rm-empty-text {\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-toast {\n  border-radius: 8px;\n  background: #111827;\n  box-shadow: 0 12px 28px -12px rgba(16, 24, 40, 0.36);\n}\n\n/* Detail workspace */\n\n.rm-root .rm-detail {\n  padding: 13px 16px 15px;\n  background: #fff;\n}\n\n.rm-root .rm-detail-top {\n  padding: 1px 2px 9px;\n  border-color: #e5e7eb;\n}\n\n.rm-root .rm-detail-heading {\n  align-items: flex-start;\n  gap: 10px;\n}\n\n.rm-root .rm-back-btn {\n  height: 29px;\n  margin-top: 1px;\n  padding: 0 9px 0 6px;\n  border-radius: 6px;\n  background: #fff;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-title-line {\n  gap: 5px;\n}\n\n.rm-root .rm-detail-title {\n  font-family: var(--rm-sans);\n  font-size: clamp(18px, 1.8vw, 22px);\n  font-weight: 650;\n  letter-spacing: -0.015em;\n  line-height: 1.35;\n}\n\n.rm-root .rm-title-input {\n  height: 32px;\n  border-color: #93b4ff;\n  border-radius: 7px;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n  font-family: var(--rm-sans);\n  font-size: 18px;\n  font-weight: 600;\n}\n\n.rm-root .rm-detail-meta {\n  gap: 4px 8px;\n  margin-top: 4px;\n  font-size: 11px;\n}\n\n.rm-root .rm-live-pill {\n  height: 21px;\n  padding: 0 7px;\n  border-radius: 5px;\n  font-size: 10.5px;\n  font-weight: 550;\n}\n\n.rm-root .rm-live-pill.live {\n  color: var(--rm-accent-deep);\n  background: #eff6ff;\n}\n\n.rm-root .rm-live-pill.paused {\n  background: var(--rm-amber-soft);\n}\n\n.rm-root .rm-clock {\n  font-family: var(--rm-mono);\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.rm-root .rm-detail-actions {\n  gap: 6px;\n}\n\n.rm-root .rm-btn {\n  height: 31px;\n  padding: 0 11px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  font-size: 12px;\n  font-weight: 550;\n  transition: background 130ms ease, border-color 130ms ease;\n}\n\n.rm-root .rm-btn:hover:not(:disabled) {\n  background: #f9fafb;\n  border-color: #cbd5e1;\n}\n\n.rm-root .rm-btn.small {\n  height: 26px;\n  padding: 0 8px;\n  border-radius: 6px;\n  font-size: 11px;\n}\n\n.rm-root .rm-btn.ghost {\n  background: transparent;\n}\n\n.rm-root .rm-btn.ghost:hover:not(:disabled) {\n  background: #f3f4f6;\n}\n\n.rm-root .rm-btn.primary {\n  color: #fff;\n  background: var(--rm-ink);\n  border-color: var(--rm-ink);\n}\n\n.rm-root .rm-btn.accent {\n  color: #fff;\n  background: var(--rm-accent);\n  border-color: var(--rm-accent);\n  box-shadow: none;\n}\n\n.rm-root .rm-btn.accent:hover:not(:disabled) {\n  background: var(--rm-accent-deep);\n  border-color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-btn.danger {\n  color: #fff;\n  background: #dc2626;\n  border-color: #dc2626;\n}\n\n.rm-root .rm-btn.danger:hover:not(:disabled) {\n  background: #b91c1c;\n  border-color: #b91c1c;\n}\n\n.rm-root .rm-detail-livebar {\n  gap: 10px;\n  margin-top: 8px;\n  padding: 5px 10px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fafbfc;\n}\n\n.rm-root .rm-detail-livebar-label {\n  min-width: 68px;\n  font-size: 11px;\n  font-weight: 500;\n}\n\n.rm-root .rm-detail-livebar .rm-livebar-note {\n  font-size: 10.5px;\n}\n\n.rm-root .rm-wave {\n  height: 20px;\n  gap: 2px;\n}\n\n.rm-root .rm-wave-bar {\n  max-width: 3px;\n  min-width: 2px;\n  background: linear-gradient(180deg, #60a5fa, #2563eb);\n  opacity: 0.86;\n}\n\n.rm-root .rm-wave.paused .rm-wave-bar {\n  background: #cbd5e1;\n}\n\n.rm-root .rm-detail-grid {\n  grid-template-columns: minmax(290px, 35%) minmax(0, 65%);\n  gap: 12px;\n  padding-top: 10px;\n}\n\n.rm-root .rm-pane {\n  border-color: #e5e7eb;\n  border-radius: 10px;\n  background: #fff;\n  box-shadow: none;\n}\n\n.rm-root .rm-transcript-pane {\n  background: #fafbfc;\n}\n\n.rm-root .rm-pane-head {\n  padding: 11px 13px 8px;\n}\n\n.rm-root .rm-pane-title {\n  gap: 6px;\n  font-family: var(--rm-sans);\n  font-size: 13.5px;\n  font-weight: 600;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-pane-title small {\n  font-family: var(--rm-sans);\n  font-size: 10.5px;\n  font-weight: 400;\n  letter-spacing: 0;\n}\n\n.rm-root .rm-roster {\n  gap: 5px;\n  margin-top: 7px;\n}\n\n.rm-root .rm-roster-chip {\n  height: 23px;\n  padding: 0 7px;\n  border-color: #e5e7eb;\n  border-radius: 5px;\n  background: #fff;\n  font-size: 11px;\n}\n\n.rm-root .rm-roster-chip:hover {\n  border-color: #93b4ff;\n  background: var(--rm-accent-soft);\n}\n\n.rm-root .rm-roster-chip.add {\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-audio-bar {\n  container-type: inline-size;\n  padding: 0 12px 8px;\n}\n\n.rm-root .rm-transcript-pane .rm-pane-title { flex-wrap: wrap; }\n.rm-root .rm-transcript-pane .rm-pane-title small { font-size: 12px; color: var(--rm-muted); }\n@container (max-width: 380px) {\n  .rm-root .rm-audio-shell .rm-audio-label { display: none; }\n  .rm-root .rm-audio-shell .rm-audio-download { font-size: 0; gap: 0; }\n}\n\n.rm-root .rm-audio-shell {\n  gap: 8px;\n  padding: 4px 8px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n}\n\n.rm-root .rm-transcript-scroll {\n  padding: 0 13px 8px;\n  border-top-color: #e5e7eb;\n  scrollbar-color: rgba(17, 24, 39, 0.16) transparent;\n}\n\n.rm-root .rm-caption {\n  grid-template-columns: 38px minmax(0, 1fr);\n  gap: 7px;\n  padding: 10px 0;\n  border-bottom-color: #eef0f3;\n}\n\n.rm-root .rm-caption-time {\n  font-size: 10px;\n}\n\n.rm-root .rm-saved-caption {\n  grid-template-columns: 69px minmax(0, 1fr);\n}\n\n.rm-root .rm-saved-caption .rm-caption-time {\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  text-align: center;\n}\n\n.rm-root .rm-saved-caption.located { background: var(--rm-accent-soft); }\n\n.rm-root .rm-caption-seek,\n.rm-root .rm-play-located {\n  align-self: start;\n  border: 0;\n  border-radius: 5px;\n  color: var(--rm-accent-deep);\n  background: transparent;\n  min-height: 28px;\n  padding: 3px 4px;\n  cursor: pointer;\n}\n\n.rm-root .rm-caption-seek {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  margin-top: -4px;\n}\n\n.rm-root .rm-play-located {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n  font-weight: 600;\n  background: var(--rm-card);\n}\n\n.rm-root .rm-play-located:disabled { color: var(--rm-muted); cursor: wait; }\n.rm-root .rm-caption-seek:hover,\n.rm-root .rm-caption-seek[aria-current],\n.rm-root .rm-play-located:hover:not(:disabled) {\n  color: var(--rm-card);\n  background: var(--rm-accent-deep);\n  text-decoration: none;\n}\n\n.rm-root .rm-caption-seek:focus-visible,\n.rm-root .rm-play-located:focus-visible {\n  outline: 2px solid var(--rm-accent);\n  outline-offset: 2px;\n}\n\n@media (pointer: coarse) {\n  .rm-root .rm-caption-seek, .rm-root .rm-play-located { min-height: 44px; }\n}\n\n.rm-root .rm-caption-speaker-row {\n  gap: 5px;\n  margin-bottom: 3px;\n}\n\n.rm-root .rm-speaker-btn {\n  padding: 1px 5px 1px 0;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-source-tag {\n  height: 17px;\n  border-radius: 4px;\n  background: #eef0f3;\n  font-size: 10px;\n}\n\n.rm-root .rm-caption-text {\n  font-size: 13px;\n  line-height: 1.72;\n  color: #1f2937;\n}\n\n.rm-root .rm-pane-status {\n  min-height: 32px;\n  padding: 6px 13px;\n  border-top-color: #e5e7eb;\n  background: #fff;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-diarize-bar {\n  padding: 7px 13px;\n  border-top-color: #dcebe2;\n  background: #f4faf6;\n  font-size: 11px;\n}\n\n.rm-root .rm-empty-orb {\n  width: 46px;\n  height: 46px;\n  margin-bottom: 12px;\n  background: #eff6ff;\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-empty-pane h3 {\n  font-family: var(--rm-sans);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.rm-root .rm-empty-pane p {\n  font-size: 12px;\n}\n\n/* Tabs and summary */\n\n.rm-root .rm-work-tabs {\n  gap: 2px;\n  padding: 0 7px;\n  border-bottom-color: #e5e7eb;\n  background: #fff;\n}\n\n.rm-root .rm-tab {\n  height: 40px;\n  padding: 0 11px;\n  font-size: 12.5px;\n  font-weight: 550;\n}\n\n.rm-root .rm-tab.active {\n  color: var(--rm-accent-deep);\n  border-bottom-color: var(--rm-accent);\n}\n\n.rm-root .rm-summary-bar {\n  padding: 6px 10px;\n  border-bottom-color: #e5e7eb;\n  background: #fafbfc;\n  font-size: 11px;\n}\n\n.rm-root .rm-summary-frame-wrap {\n  padding: 0;\n  background: #f3f4f6;\n}\n\n.rm-root .rm-summary-iframe {\n  border: 0;\n  border-radius: 0;\n  background: #fff;\n}\n\n.rm-root .rm-gen-shell {\n  padding: 22px 22px 34px;\n  background: #f8fafc;\n}\n\n.rm-root .rm-gen-card {\n  max-width: 560px;\n  padding: 22px 24px 20px;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);\n}\n\n.rm-root .rm-gen-mark {\n  gap: 6px;\n  margin-bottom: 8px;\n  font-family: var(--rm-sans);\n  font-size: 11px;\n  font-weight: 500;\n  letter-spacing: 0;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-gen-title {\n  margin-bottom: 7px;\n  font-family: var(--rm-sans);\n  font-size: clamp(20px, 2.2vw, 24px);\n  font-weight: 650;\n  line-height: 1.4;\n  letter-spacing: -0.015em;\n}\n\n.rm-root .rm-gen-title em {\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-gen-desc {\n  margin-bottom: 16px;\n  font-size: 12.5px;\n  line-height: 1.8;\n}\n\n.rm-root .rm-field {\n  margin-top: 11px;\n}\n\n.rm-root .rm-field label {\n  margin-bottom: 4px;\n  font-size: 11.5px;\n  font-weight: 550;\n  color: #374151;\n}\n\n.rm-root .rm-select,\n.rm-root .rm-textarea {\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-select {\n  height: 36px;\n}\n\n.rm-root .rm-textarea {\n  min-height: 70px;\n}\n\n.rm-root .rm-select:focus,\n.rm-root .rm-textarea:focus {\n  border-color: #93b4ff;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n\n.rm-root .rm-gen-actions {\n  margin-top: 16px;\n}\n\n.rm-root .rm-gen-note {\n  font-size: 10.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-info-box {\n  border-color: #dbeafe;\n  border-radius: 8px;\n  background: #f7faff;\n  color: #36558f;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-error-box {\n  border-color: #f5cfcb;\n  border-radius: 8px;\n  font-size: 12px;\n}\n\n.rm-root .rm-gen-shell.rm-job {\n  max-width: 640px;\n  margin: 22px auto;\n  padding: 22px 24px;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  background: #fff;\n}\n\n.rm-root .rm-job-title {\n  font-family: var(--rm-sans);\n  font-size: 19px;\n  font-weight: 650;\n  letter-spacing: -0.01em;\n}\n\n.rm-root .rm-job-stage {\n  font-size: 12.5px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-stage {\n  padding: 6px 0;\n  font-size: 12px;\n}\n\n.rm-root .rm-gen-status-pill {\n  height: 24px;\n  border-radius: 6px;\n  font-size: 10.5px;\n  font-weight: 500;\n}\n\n.rm-root .rm-modal {\n  border-color: #e5e7eb;\n  border-radius: 12px;\n  box-shadow: 0 24px 48px -24px rgba(16, 24, 40, 0.35);\n}\n\n.rm-root .rm-modal-kicker {\n  font-family: var(--rm-sans);\n  letter-spacing: 0.02em;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-modal-title {\n  font-family: var(--rm-sans);\n  font-weight: 650;\n}\n\n.rm-root .rm-modal-input {\n  border-radius: 7px;\n}\n\n/* Markdown editor and reader */\n\n.rm-root .rm-editor-wrap {\n  background: #fff;\n}\n\n.rm-root .rm-editor-toolbar {\n  flex-wrap: wrap;\n  gap: 6px 8px;\n  padding: 6px 9px;\n  border-bottom-color: #e5e7eb;\n  background: #fafbfc;\n  font-size: 11px;\n}\n\n.rm-root .rm-editor-tools {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n\n.rm-root .rm-editor-status {\n  font-size: 10.5px;\n}\n\n.rm-root .rm-segmented {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 6px;\n  background: #f0f2f5;\n}\n\n.rm-root .rm-segment {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 22px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--rm-muted);\n  font-size: 11px;\n  font-weight: 500;\n  cursor: pointer;\n}\n\n.rm-root .rm-segment:hover {\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-segment.active {\n  background: #fff;\n  color: var(--rm-ink);\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);\n}\n\n.rm-root .rm-editor {\n  padding: 15px 18px 24px;\n  color: #1f2937;\n  font-family: var(--rm-mono);\n  font-size: 12.5px;\n  line-height: 1.8;\n  scrollbar-color: rgba(17, 24, 39, 0.16) transparent;\n}\n\n.rm-root .rm-editor.notes {\n  padding: 15px 16px 24px;\n  font-family: var(--rm-sans);\n  font-size: 13.5px;\n  line-height: 1.85;\n}\n\n.rm-root .rm-editor::placeholder {\n  color: var(--rm-faint);\n}\n\n/* Local Markdown + Mermaid preview */\n\n.rm-root .rm-md-reader {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  overflow: hidden;\n  background: #fff;\n}\n\n.rm-root .rm-md-toc {\n  flex: 0 0 168px;\n  width: 168px;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 10px 6px;\n  border-right: 1px solid #e5e7eb;\n  background: #fafbfc;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(17, 24, 39, 0.14) transparent;\n}\n\n.rm-root .rm-md-toc-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 0 7px 7px;\n  font-size: 11px;\n  font-weight: 600;\n  color: #4b5563;\n}\n\n.rm-root .rm-md-toc-count {\n  display: inline-grid;\n  place-items: center;\n  min-width: 18px;\n  height: 16px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: #eef0f3;\n  color: var(--rm-faint);\n  font-size: 9.5px;\n  font-weight: 500;\n}\n\n.rm-root .rm-md-toc-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.rm-root .rm-md-toc-item {\n  display: block;\n  width: 100%;\n  padding: 5px 8px;\n  border: 0;\n  border-left: 2px solid transparent;\n  border-radius: 4px;\n  background: transparent;\n  color: #4b5563;\n  font-size: 12px;\n  line-height: 1.5;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n\n.rm-root .rm-md-toc-item:hover {\n  background: #eef2f7;\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-md-toc-item.active {\n  border-left-color: var(--rm-accent);\n  background: #eff6ff;\n  color: var(--rm-accent-deep);\n  font-weight: 600;\n}\n\n.rm-root .rm-md-toc-empty {\n  margin: 0;\n  padding: 5px 8px;\n  color: var(--rm-faint);\n  font-size: 11px;\n}\n\n.rm-root .rm-md-main {\n  position: relative;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rm-root .rm-md-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 20px 24px 40px;\n  scroll-behavior: smooth;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(17, 24, 39, 0.16) transparent;\n}\n\n.rm-root .rm-md-scroll[hidden] {\n  display: none;\n}\n\n.rm-root .rm-md-content {\n  max-width: 800px;\n  color: #1f2937;\n  font-family: var(--rm-sans);\n  font-size: 13.5px;\n  line-height: 1.85;\n  overflow-wrap: anywhere;\n}\n\n.rm-root .rm-md-content > :first-child {\n  margin-top: 0;\n}\n\n.rm-root .rm-md-content h1,\n.rm-root .rm-md-content h2,\n.rm-root .rm-md-content h3,\n.rm-root .rm-md-content h4,\n.rm-root .rm-md-content h5,\n.rm-root .rm-md-content h6 {\n  margin: 24px 0 9px;\n  color: var(--rm-ink);\n  font-family: var(--rm-sans);\n  font-weight: 650;\n  line-height: 1.42;\n  letter-spacing: -0.01em;\n  scroll-margin-top: 16px;\n}\n\n.rm-root .rm-md-content h1 {\n  margin-top: 0;\n  padding-bottom: 9px;\n  border-bottom: 1px solid #e5e7eb;\n  font-size: 24px;\n}\n\n.rm-root .rm-md-content h2 {\n  font-size: 19px;\n}\n\n.rm-root .rm-md-content h3 {\n  margin-top: 19px;\n  font-size: 15.5px;\n}\n\n.rm-root .rm-md-content h4 {\n  margin-top: 16px;\n  font-size: 14px;\n}\n\n.rm-root .rm-md-content h5,\n.rm-root .rm-md-content h6 {\n  margin-top: 14px;\n  font-size: 12.5px;\n  color: #4b5563;\n}\n\n.rm-root .rm-md-content p {\n  margin: 0 0 10px;\n}\n\n.rm-root .rm-md-content a {\n  color: var(--rm-accent-deep);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n\n.rm-root .rm-md-content strong {\n  color: var(--rm-ink);\n  font-weight: 650;\n}\n\n.rm-root .rm-md-content ul,\n.rm-root .rm-md-content ol {\n  margin: 6px 0 12px;\n  padding-left: 22px;\n}\n\n.rm-root .rm-md-content li {\n  margin: 3px 0;\n}\n\n.rm-root .rm-md-content li > p {\n  margin: 4px 0;\n}\n\n.rm-root .rm-md-content blockquote {\n  margin: 12px 0;\n  padding: 6px 12px;\n  border-left: 3px solid #93b4ff;\n  border-radius: 0 6px 6px 0;\n  background: #f8fafc;\n  color: #475569;\n}\n\n.rm-root .rm-md-content blockquote p:last-child {\n  margin-bottom: 0;\n}\n\n.rm-root .rm-md-content hr {\n  margin: 20px 0;\n  border: 0;\n  border-top: 1px solid #e5e7eb;\n}\n\n.rm-root .rm-md-content img {\n  max-width: 100%;\n  height: auto;\n  border-radius: 6px;\n}\n\n.rm-root .rm-md-content code {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: #f3f4f6;\n  font-family: var(--rm-mono);\n  font-size: 0.9em;\n}\n\n.rm-root .rm-md-content pre {\n  margin: 10px 0;\n  padding: 11px 12px;\n  overflow-x: auto;\n  border: 1px solid #e5e7eb;\n  border-radius: 7px;\n  background: #f8fafc;\n  font-family: var(--rm-mono);\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-md-content pre code {\n  padding: 0;\n  border-radius: 0;\n  background: transparent;\n  font-size: inherit;\n}\n\n.rm-root .rm-md-table-wrap {\n  margin: 12px 0;\n  overflow-x: auto;\n  border: 1px solid #e5e7eb;\n  border-radius: 7px;\n}\n\n.rm-root .rm-md-content table {\n  width: 100%;\n  margin: 0;\n  border-collapse: collapse;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-md-content th,\n.rm-root .rm-md-content td {\n  padding: 7px 10px;\n  border-bottom: 1px solid #eef0f3;\n  text-align: left;\n  vertical-align: top;\n}\n\n.rm-root .rm-md-content th {\n  background: #f8fafc;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.rm-root .rm-md-content tr:last-child td {\n  border-bottom: 0;\n}\n\n.rm-root .rm-md-content input[type=\"checkbox\"] {\n  margin: 0 5px 0 0;\n  vertical-align: middle;\n  accent-color: var(--rm-accent);\n}\n\n.rm-root .rm-md-content .task-list-item {\n  list-style: none;\n}\n\n.rm-root .rm-md-content .contains-task-list {\n  padding-left: 4px;\n}\n\n.rm-root .rm-md-content .footnotes {\n  margin-top: 24px;\n  padding-top: 10px;\n  border-top: 1px solid #e5e7eb;\n  color: var(--rm-muted);\n  font-size: 12px;\n}\n\n.rm-root .rm-md-content .footnotes ol {\n  margin: 4px 0 0;\n}\n\n.rm-root .rm-md-mermaid-block {\n  margin: 14px 0;\n  overflow: hidden;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  background: #fff;\n}\n\n.rm-root .rm-md-mermaid-diagram {\n  overflow-x: auto;\n  padding: 14px;\n  text-align: center;\n  font-family: var(--rm-sans);\n  line-height: 1.5;\n}\n\n.rm-root .rm-md-mermaid-diagram svg {\n  max-width: 100%;\n  height: auto;\n}\n\n.rm-root .rm-md-mermaid-diagram.error {\n  padding: 0;\n  background: #fef3f2;\n}\n\n.rm-root .rm-md-mermaid-error {\n  padding: 10px 12px;\n  color: var(--rm-red);\n  font-size: 12px;\n  line-height: 1.7;\n  text-align: left;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n.rm-root .rm-md-mermaid-source {\n  border-top: 1px solid #eef0f3;\n}\n\n.rm-root .rm-md-mermaid-source summary {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 12px;\n  color: var(--rm-muted);\n  font-size: 11px;\n  list-style: none;\n  cursor: pointer;\n  user-select: none;\n}\n\n.rm-root .rm-md-mermaid-source summary::-webkit-details-marker {\n  display: none;\n}\n\n.rm-root .rm-md-mermaid-source summary::before {\n  content: \"▸\";\n  font-size: 10px;\n}\n\n.rm-root .rm-md-mermaid-source[open] summary::before {\n  content: \"▾\";\n}\n\n.rm-root .rm-md-mermaid-source pre {\n  max-height: 260px;\n  margin: 0;\n  border: 0;\n  border-top: 1px solid #eef0f3;\n  border-radius: 0;\n  background: #fafbfc;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-md-state,\n.rm-root .rm-md-empty {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  flex: 1;\n  min-height: 160px;\n  padding: 28px 20px;\n  color: var(--rm-muted);\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-md-state.error {\n  flex-direction: column;\n  color: var(--rm-red);\n}\n\n.rm-root .rm-md-empty {\n  flex-direction: column;\n  color: var(--rm-faint);\n}\n\n.rm-root .rm-md-empty p {\n  max-width: 360px;\n  margin: 0;\n  text-align: center;\n}\n\n/* Theme breakpoints (kept after component styles) */\n\n@media (max-width: 1060px) {\n  .rm-root .rm-hero {\n    grid-template-columns: minmax(0, 1fr) minmax(340px, 0.9fr);\n    gap: 22px;\n  }\n\n  .rm-root .rm-detail-grid {\n    grid-template-columns: minmax(255px, 38%) minmax(0, 62%);\n  }\n\n  .rm-root .rm-md-toc {\n    flex-basis: 142px;\n    width: 142px;\n  }\n}\n\n@media (max-width: 900px) {\n  .rm-root .rm-hero {\n    grid-template-columns: 1fr;\n    gap: 18px;\n    padding: 16px 0 24px;\n  }\n\n  .rm-root .rm-hero-copy {\n    padding-top: 6px;\n  }\n\n  .rm-root .rm-console-card {\n    max-width: none;\n  }\n\n  .rm-root .rm-detail-top {\n    background: rgba(255, 255, 255, 0.97);\n  }\n}\n\n@media (max-width: 700px) {\n  .rm-root .rm-home-inner {\n    width: calc(100% - 26px);\n    padding-top: 14px;\n  }\n\n  .rm-root .rm-hero-title {\n    font-size: 26px;\n  }\n\n  .rm-root .rm-md-toc {\n    flex: none;\n    width: auto;\n    max-height: 130px;\n    padding: 6px 8px;\n    border-right: 0;\n    border-bottom: 1px solid #e5e7eb;\n  }\n\n  .rm-root .rm-md-reader {\n    flex-direction: column;\n  }\n\n  .rm-root .rm-md-toc-list {\n    flex-direction: row;\n    gap: 4px;\n    overflow-x: auto;\n    padding-bottom: 2px;\n  }\n\n  .rm-root .rm-md-toc-item {\n    flex: none;\n    width: auto;\n    padding: 3px 8px;\n    border: 1px solid #e5e7eb;\n    border-radius: 999px;\n    font-size: 11px;\n  }\n\n  .rm-root .rm-md-toc-item.active {\n    border-color: #bfdbfe;\n    border-left-color: #bfdbfe;\n  }\n\n  .rm-root .rm-md-scroll {\n    padding: 15px 15px 30px;\n  }\n\n  .rm-root .rm-md-content h1 {\n    font-size: 21px;\n  }\n\n  .rm-root .rm-md-content h2 {\n    font-size: 17px;\n  }\n\n  .rm-root .rm-gen-shell {\n    padding: 13px;\n  }\n\n  .rm-root .rm-gen-card {\n    padding: 18px 16px 16px;\n  }\n}\n\n/* Live recording workspace: controls left, Markdown notes right */\n\n.rm-root .rm-live-view {\n  background: #fff;\n}\n\n.rm-root .rm-live-grid {\n  flex: 1;\n  min-height: 0;\n  display: grid;\n  grid-template-columns: minmax(350px, 42%) minmax(0, 58%);\n  gap: 12px;\n  padding-top: 10px;\n}\n\n.rm-root .rm-live-pane {\n  border-color: #e5e7eb;\n  border-radius: 10px;\n  background: #fafbfc;\n  box-shadow: none;\n}\n\n.rm-root .rm-live-console {\n  flex: none;\n  padding: 13px 13px 11px;\n  border-bottom: 1px solid #e5e7eb;\n}\n\n.rm-root .rm-live-console-top {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.rm-root .rm-live-console-main {\n  min-width: 0;\n  flex: 1;\n}\n\n.rm-root .rm-live-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-live-state.paused {\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-live-dot {\n  width: 7px;\n  height: 7px;\n  flex: none;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n.rm-root .rm-live-state:not(.paused) .rm-live-dot,\n.rm-root .rm-live-pill.live .rm-live-dot {\n  animation: rm-live-pulse 1.6s ease-in-out infinite;\n}\n\n@keyframes rm-live-pulse {\n  0%, 100% { opacity: 1; transform: scale(1); }\n  50% { opacity: 0.35; transform: scale(0.78); }\n}\n\n.rm-root .rm-live-timer {\n  margin-top: 2px;\n  font-family: var(--rm-sans);\n  font-size: 31px;\n  font-weight: 620;\n  line-height: 1.15;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-live-hint {\n  margin: 3px 0 0;\n  color: var(--rm-muted);\n  font-size: 11px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-live-local {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 21px;\n  padding: 0 6px;\n  border: 1px solid #e5e7eb;\n  border-radius: 5px;\n  background: #fff;\n  color: var(--rm-muted);\n  font-size: 10px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-live-wave-box {\n  height: 48px;\n  margin-top: 10px;\n  padding: 7px 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  overflow: hidden;\n}\n\n.rm-root .rm-live-wave-box .rm-wave {\n  width: 100%;\n  height: 100%;\n  gap: 2px;\n}\n\n.rm-root .rm-live-wave-box .rm-wave-bar {\n  max-width: 4px;\n  min-width: 2px;\n  background: linear-gradient(180deg, #60a5fa, #2563eb);\n  opacity: 0.8;\n}\n\n.rm-root .rm-live-wave-box .rm-wave.active .rm-wave-bar:nth-child(3n) {\n  opacity: 0.5;\n}\n\n.rm-root .rm-live-wave-box .rm-wave.paused .rm-wave-bar {\n  background: #cbd5e1;\n  opacity: 0.7;\n}\n\n.rm-root .rm-live-controls {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 10px;\n}\n\n.rm-root .rm-live-controls .rm-btn.rm-live-control {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 31px;\n  min-height: 31px;\n  padding: 0 11px;\n  border-radius: 7px;\n  font-size: 11.5px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.rm-root .rm-live-controls .rm-btn.rm-live-stop {\n  margin-left: auto;\n}\n\n.rm-root .rm-live-controls .rm-btn.rm-live-control:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.rm-root .rm-live-sources {\n  margin-top: 11px;\n  padding-top: 9px;\n  border-top: 1px solid #eef0f3;\n}\n\n.rm-root .rm-live-sources-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.rm-root .rm-live-sources-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: #374151;\n}\n\n.rm-root .rm-live-sources-note {\n  color: var(--rm-faint);\n  font-size: 10px;\n  line-height: 1.5;\n  text-align: right;\n}\n\n.rm-root .rm-live-source-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n  margin-top: 7px;\n}\n\n.rm-root .rm-source-switch {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  min-height: 45px;\n  padding: 6px 8px;\n  border: 1px solid #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  color: var(--rm-ink);\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 140ms ease, background 140ms ease;\n}\n\n.rm-root .rm-source-switch:hover:not(:disabled) {\n  border-color: #cbd5e1;\n  background: #fcfdfe;\n}\n\n.rm-root .rm-source-switch.on {\n  border-color: #bfdbfe;\n  background: #f8fbff;\n}\n\n.rm-root .rm-source-switch:disabled {\n  cursor: not-allowed;\n  opacity: 0.58;\n}\n\n.rm-root .rm-source-switch:focus-visible {\n  outline: 2px solid #93c5fd;\n  outline-offset: 1px;\n}\n\n.rm-root .rm-source-switch-icon {\n  flex: none;\n  display: inline-grid;\n  place-items: center;\n  width: 25px;\n  height: 25px;\n  border-radius: 6px;\n  background: #f3f4f6;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-source-switch.on .rm-source-switch-icon {\n  background: #eff6ff;\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-source-switch-copy {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.rm-root .rm-source-switch-label {\n  font-size: 11.5px;\n  font-weight: 550;\n  line-height: 1.35;\n  color: #1f2937;\n}\n\n.rm-root .rm-source-switch-desc {\n  color: var(--rm-muted);\n  font-size: 9.5px;\n  line-height: 1.4;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.rm-root .rm-switch {\n  flex: none;\n  position: relative;\n  display: inline-block;\n  width: 27px;\n  height: 16px;\n  border-radius: 999px;\n  background: #d1d5db;\n  transition: background 140ms ease;\n}\n\n.rm-root .rm-switch > span {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.22);\n  transition: transform 140ms ease;\n}\n\n.rm-root .rm-switch.on {\n  background: var(--rm-accent);\n}\n\n.rm-root .rm-switch.on > span {\n  transform: translateX(11px);\n}\n\n.rm-root .rm-live-transcript-head {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 13px 8px;\n  border-bottom: 1px solid #e5e7eb;\n}\n\n.rm-root .rm-live-transcript-head .rm-pane-title {\n  padding: 0;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-live-transcript-head .rm-chip {\n  height: 21px;\n  font-size: 10px;\n}\n\n.rm-root .rm-live-transcript-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 0 13px 8px;\n  border-top: 0;\n  scrollbar-color: rgba(17, 24, 39, 0.16) transparent;\n}\n\n.rm-root .rm-live-empty {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 22px;\n}\n\n.rm-root .rm-live-transcript-head .rm-chip.accent {\n  background: #eff6ff;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-live-transcript-head .rm-chip.amber {\n  background: var(--rm-amber-soft);\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-live-pane .rm-caption-speaker-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-weight: 600;\n}\n\n.rm-root .rm-live-notes {\n  background: #fff;\n}\n\n.rm-root .rm-live-notes-head {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 13px 9px;\n  border-bottom: 1px solid #e5e7eb;\n}\n\n.rm-root .rm-live-notes-head .rm-pane-title {\n  gap: 6px;\n  padding: 0;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-live-notes-sub {\n  color: var(--rm-faint);\n  font-size: 10px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-live-notes-body {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rm-root .rm-live-notes .rm-editor-wrap {\n  flex: 1;\n  min-height: 0;\n}\n\n.rm-root .rm-live-notes .rm-editor-toolbar {\n  padding: 5px 10px;\n  background: #fafbfc;\n}\n\n.rm-root .rm-editor-wrap .rm-formatbar {\n  flex: none;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 4px 5px;\n  padding: 6px 9px;\n  border-bottom: 1px solid #e5e7eb;\n  background: #fff;\n}\n\n.rm-root .rm-format-field {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin: 0;\n  color: var(--rm-muted);\n  font-size: 10px;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.rm-root .rm-format-caption {\n  color: var(--rm-faint);\n  font-size: 9.5px;\n}\n\n.rm-root .rm-format-select {\n  height: 25px;\n  padding: 0 4px;\n  border: 1px solid #e5e7eb;\n  border-radius: 5px;\n  background: #fff;\n  color: #374151;\n  font-family: var(--rm-sans);\n  font-size: 10.5px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.rm-root .rm-format-select:hover {\n  border-color: #cbd5e1;\n}\n\n.rm-root .rm-format-select:focus-visible {\n  outline: 2px solid #93c5fd;\n  outline-offset: 1px;\n}\n\n.rm-root .rm-format-sep {\n  display: inline-block;\n  width: 1px;\n  height: 17px;\n  margin: 0 1px;\n  background: #e5e7eb;\n}\n\n.rm-root .rm-format-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 25px;\n  height: 25px;\n  padding: 0 6px;\n  border: 1px solid transparent;\n  border-radius: 5px;\n  background: transparent;\n  color: #4b5563;\n  font-family: var(--rm-sans);\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.rm-root .rm-format-btn:hover {\n  border-color: #e5e7eb;\n  background: #f8fafc;\n  color: var(--rm-ink);\n}\n\n.rm-root .rm-format-btn:active {\n  background: #eff6ff;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-format-btn:focus-visible {\n  outline: 2px solid #93c5fd;\n  outline-offset: 1px;\n}\n\n.rm-root .rm-format-btn strong {\n  font-size: 12px;\n  font-weight: 750;\n}\n\n.rm-root .rm-format-btn em {\n  font-size: 12px;\n}\n\n.rm-root .rm-format-glyph {\n  font-family: var(--rm-mono);\n  font-size: 9.5px;\n}\n\n.rm-root .rm-live-notes .rm-editor.notes {\n  flex: 1;\n  min-height: 0;\n  padding: 14px 15px 22px;\n  background: #fff;\n  color: #1f2937;\n  font-size: 13px;\n  line-height: 1.85;\n}\n\n.rm-root .rm-live-notes .rm-editor-toolbar .rm-editor-status {\n  font-size: 12px;\n}\n\n.rm-root .rm-editor-wrap .rm-editor[hidden],\n.rm-root .rm-formatbar input[hidden] {\n  display: none;\n}\n\n.rm-root .rm-editor-wrap .rm-editor:focus-visible {\n  outline: 2px solid var(--rm-accent);\n  outline-offset: -2px;\n  caret-color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-editor-wrap .rm-editor::placeholder,\n.rm-root .rm-editor-wrap .rm-editor-status:not(.error),\n.rm-root .rm-live-notes-sub {\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-note-keys,\n.rm-root .rm-note-error {\n  flex: none;\n  max-height: 32%;\n  overflow: auto;\n  overflow-wrap: anywhere;\n  padding: 8px 12px;\n  background: var(--rm-paper-deep);\n  color: var(--rm-ink);\n  font-size: 12px;\n  line-height: 1.75;\n}\n\n.rm-root .rm-note-error {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  background: var(--rm-red-soft);\n  color: var(--rm-red);\n}\n\n.rm-root .rm-format-btn:disabled {\n  color: var(--rm-muted);\n  cursor: not-allowed;\n}\n\n.rm-root .rm-live-savehint {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  align-self: flex-start;\n  padding-top: 5px;\n  color: var(--rm-muted);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-audio-download {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 27px;\n  padding: 0 7px;\n  border: 1px solid #e5e7eb;\n  border-radius: 5px;\n  background: #fff;\n  color: #4b5563;\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 1;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.rm-root .rm-audio-download:hover {\n  border-color: #93b4ff;\n  color: var(--rm-accent-deep);\n  background: #f8fbff;\n}\n\n@media (max-width: 1100px) {\n  .rm-root .rm-live-grid {\n    grid-template-columns: minmax(300px, 42%) minmax(0, 58%);\n  }\n\n  .rm-root .rm-source-switch-desc {\n    white-space: normal;\n  }\n}\n\n@media (max-width: 900px) {\n  .rm-root .rm-live-grid {\n    display: flex;\n    flex-direction: column;\n    flex: none;\n    gap: 12px;\n  }\n\n  .rm-root .rm-live-pane {\n    flex: none;\n    max-height: 620px;\n  }\n\n  .rm-root .rm-live-notes {\n    min-height: 420px;\n  }\n\n  .rm-root .rm-live-savehint {\n    display: none;\n  }\n}\n\n@media (max-width: 520px) {\n  .rm-root .rm-live-source-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .rm-root .rm-live-timer {\n    font-size: 27px;\n  }\n\n  .rm-root .rm-audio-download {\n    padding: 0 5px;\n    font-size: 0;\n  }\n\n  .rm-root .rm-audio-download svg {\n    margin: 0;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .rm-root .rm-live-state:not(.paused) .rm-live-dot,\n  .rm-root .rm-live-pill.live .rm-live-dot {\n    animation: none;\n  }\n\n  .rm-root .rm-switch,\n  .rm-root .rm-switch > span,\n  .rm-root .rm-source-switch {\n    transition: none;\n  }\n}\n\n/* ---------- Global settings ---------- */\n\n.rm-root .rm-top-settings {\n  font: inherit;\n  color: var(--rm-muted);\n  background: #fff;\n  cursor: pointer;\n  transition: border-color 140ms ease, color 140ms ease, background 140ms ease;\n}\n\n.rm-root .rm-top-settings:hover {\n  border-color: #bfdbfe;\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n}\n\n.rm-root .rm-settings-page {\n  height: 100%;\n  overflow-y: auto;\n  padding: 0 32px 56px;\n  background: #fff;\n  color: var(--rm-ink);\n  scrollbar-width: thin;\n  scrollbar-color: rgba(17, 24, 39, 0.16) transparent;\n}\n\n.rm-root .rm-settings-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 20px;\n  width: 100%;\n  max-width: 1120px;\n  margin: 0 auto;\n  padding: 30px 0 22px;\n}\n\n.rm-root .rm-settings-head-copy {\n  min-width: 0;\n}\n\n.rm-root .rm-settings-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-settings-head h1 {\n  margin: 8px 0 6px;\n  font-size: 26px;\n  font-weight: 650;\n  line-height: 1.25;\n  letter-spacing: -0.02em;\n}\n\n.rm-root .rm-settings-head p {\n  margin: 0;\n  color: var(--rm-muted);\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-settings-head-actions {\n  flex: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding-top: 4px;\n}\n\n.rm-root .rm-settings-layout {\n  display: grid;\n  grid-template-columns: 238px minmax(0, 1fr);\n  gap: 20px;\n  align-items: start;\n  width: 100%;\n  max-width: 1120px;\n  margin: 0 auto;\n}\n\n.rm-root .rm-settings-nav {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 8px;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  background: #fafafa;\n}\n\n.rm-root .rm-settings-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 9px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: #374151;\n  text-align: left;\n  cursor: pointer;\n  transition: background 140ms ease, color 140ms ease;\n}\n\n.rm-root .rm-settings-nav-item:hover {\n  background: #f3f4f6;\n}\n\n.rm-root .rm-settings-nav-item.active {\n  background: #eff6ff;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-settings-nav-item > svg {\n  flex: none;\n  color: #9ca3af;\n}\n\n.rm-root .rm-settings-nav-item.active > svg {\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-settings-nav-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  color: #6b7280;\n}\n\n.rm-root .rm-settings-nav-item.active .rm-settings-nav-icon {\n  border-color: #bfdbfe;\n  background: #dbeafe;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-settings-nav-copy {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  line-height: 1.35;\n}\n\n.rm-root .rm-settings-nav-copy strong {\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-nav-copy small {\n  margin-top: 2px;\n  color: var(--rm-muted);\n  font-size: 10.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.rm-root .rm-settings-nav-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 6px 4px;\n  padding-top: 12px;\n  border-top: 1px solid #e5e7eb;\n  color: var(--rm-faint);\n  font-size: 10.5px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-settings-nav-note svg {\n  flex: none;\n  margin-top: 1px;\n}\n\n.rm-root .rm-settings-panel {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 500px;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  background: #fff;\n  overflow: hidden;\n}\n\n.rm-root .rm-settings-panel-body {\n  flex: 1;\n  padding: 24px 26px 22px;\n  min-width: 0;\n}\n\n.rm-root .rm-settings-title-block {\n  margin-bottom: 18px;\n}\n\n.rm-root .rm-settings-title-block .rm-kicker {\n  margin: 0 0 6px;\n  color: var(--rm-accent-deep);\n  font-size: 10.5px;\n  letter-spacing: 0.07em;\n}\n\n.rm-root .rm-settings-title-block h2 {\n  margin: 0 0 5px;\n  font-size: 19px;\n  font-weight: 650;\n  line-height: 1.35;\n  letter-spacing: -0.015em;\n}\n\n.rm-root .rm-settings-title-block p {\n  margin: 0;\n  color: var(--rm-muted);\n  font-size: 12.5px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-settings-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 15px 18px;\n}\n\n.rm-root .rm-settings-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.rm-root .rm-settings-field.wide {\n  grid-column: 1 / -1;\n  margin-top: 15px;\n}\n\n.rm-root .rm-settings-label-row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n}\n\n.rm-root .rm-settings-label-row label {\n  flex: none;\n  color: #1f2937;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-label-row span {\n  min-width: 0;\n  color: var(--rm-faint);\n  font-size: 10.5px;\n  line-height: 1.4;\n  text-align: right;\n}\n\n.rm-root .rm-settings-field .rm-select {\n  width: 100%;\n  height: 38px;\n  padding: 0 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  background-color: #fff;\n  color: #111827;\n  font-size: 12.5px;\n  box-shadow: none;\n}\n\n.rm-root .rm-settings-field .rm-select:focus,\n.rm-root .rm-settings-field .rm-textarea:focus,\n.rm-root .rm-settings-check input:focus-visible {\n  outline: 2px solid rgba(37, 99, 235, 0.28);\n  outline-offset: 1px;\n  border-color: #93b4ff;\n}\n\n.rm-root .rm-settings-field .rm-textarea {\n  width: 100%;\n  min-height: 140px;\n  padding: 10px 12px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  background: #fff;\n  color: #111827;\n  font-size: 12.5px;\n  line-height: 1.75;\n  resize: vertical;\n  box-shadow: none;\n}\n\n.rm-root .rm-settings-counter {\n  align-self: flex-end;\n  margin-top: -1px;\n  color: var(--rm-faint);\n  font-family: var(--rm-mono);\n  font-size: 10px;\n}\n\n.rm-root .rm-settings-range {\n  width: 100%;\n  height: 32px;\n  accent-color: var(--rm-accent);\n  cursor: pointer;\n}\n\n.rm-root .rm-settings-divider {\n  height: 1px;\n  margin: 20px 0;\n  background: #eef0f3;\n}\n\n.rm-root .rm-settings-note {\n  margin: 15px 0 0;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-settings-tip {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 17px;\n  padding: 10px 12px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  background: #f8fafc;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-settings-tip svg {\n  flex: none;\n  margin-top: 2px;\n  color: var(--rm-accent);\n}\n\n.rm-root .rm-settings-check {\n  display: flex;\n  align-items: flex-start;\n  gap: 11px;\n  padding: 12px 13px;\n  border: 1px solid #e5e7eb;\n  border-radius: 9px;\n  background: #fff;\n  cursor: pointer;\n}\n\n.rm-root .rm-settings-check.disabled {\n  opacity: 0.58;\n  cursor: not-allowed;\n}\n\n.rm-root .rm-settings-check input {\n  position: relative;\n  flex: none;\n  appearance: none;\n  -webkit-appearance: none;\n  width: 34px;\n  height: 20px;\n  margin: 2px 0 0;\n  border: 0;\n  border-radius: 999px;\n  background: #d1d5db;\n  cursor: pointer;\n  transition: background 140ms ease;\n}\n\n.rm-root .rm-settings-check input::after {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.25);\n  content: '';\n  transition: transform 140ms ease;\n}\n\n.rm-root .rm-settings-check input:checked {\n  background: var(--rm-accent);\n}\n\n.rm-root .rm-settings-check input:checked::after {\n  transform: translateX(14px);\n}\n\n.rm-root .rm-settings-check input:disabled {\n  cursor: not-allowed;\n}\n\n.rm-root .rm-settings-check-copy {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 3px;\n}\n\n.rm-root .rm-settings-check-copy strong {\n  color: #1f2937;\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.rm-root .rm-settings-check-copy small {\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-settings-model-list {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n\n.rm-root .rm-settings-model {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 13px 14px;\n  border: 1px solid #e5e7eb;\n  border-radius: 9px;\n  background: #fff;\n}\n\n.rm-root .rm-settings-model.ready {\n  background: #fafcff;\n}\n\n.rm-root .rm-settings-model-copy {\n  min-width: 0;\n}\n\n.rm-root .rm-settings-model-title {\n  color: #1f2937;\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.rm-root .rm-settings-model-copy p {\n  margin: 3px 0 0;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-settings-model-action {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 9px;\n}\n\n.rm-root .rm-settings-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--rm-muted);\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-state-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #9ca3af;\n}\n\n.rm-root .rm-settings-state.ok {\n  color: var(--rm-green);\n}\n\n.rm-root .rm-settings-state.ok .rm-settings-state-dot {\n  background: #16a34a;\n}\n\n.rm-root .rm-settings-state.warn {\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-settings-state.warn .rm-settings-state-dot {\n  background: #f59e0b;\n}\n\n.rm-root .rm-settings-download {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n  padding: 10px 12px;\n  border: 1px solid #dbeafe;\n  border-radius: 8px;\n  background: #f8fbff;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-settings-download-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.rm-root .rm-settings-download-head strong {\n  font-family: var(--rm-mono);\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-settings-download small {\n  color: var(--rm-muted);\n  font-size: 10.5px;\n}\n\n.rm-root .rm-settings-download-error {\n  color: var(--rm-red) !important;\n}\n\n.rm-root .rm-settings-download .rm-progress {\n  height: 5px;\n  margin: 0;\n  border-radius: 999px;\n  background: #dbeafe;\n  overflow: hidden;\n}\n\n.rm-root .rm-settings-download .rm-progress-bar {\n  height: 100%;\n  border-radius: inherit;\n  background: var(--rm-accent);\n}\n\n.rm-root .rm-settings-loading {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  min-height: 420px;\n  color: var(--rm-muted);\n  font-size: 12.5px;\n}\n\n.rm-root .rm-settings-loading.error {\n  color: var(--rm-red);\n}\n\n.rm-root .rm-settings-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 22px;\n  border-top: 1px solid #e5e7eb;\n  background: #fafafa;\n}\n\n.rm-root .rm-settings-save-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--rm-faint);\n  font-size: 11.5px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-save-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #c4c9d2;\n}\n\n.rm-root .rm-settings-save-state.dirty {\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-settings-save-state.dirty .rm-settings-save-dot {\n  background: #f59e0b;\n}\n\n.rm-root .rm-settings-foot-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n/* Live view: speaker editing + subtitle overlay switch */\n\n.rm-root .rm-live-savehint {\n  align-items: center;\n  align-self: center;\n  gap: 6px;\n  padding-top: 0;\n  white-space: nowrap;\n}\n\n.rm-root .rm-live-save-note {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-right: 2px;\n}\n\n.rm-root .rm-live-savehint .rm-btn {\n  height: 26px;\n  padding: 0 8px;\n  border-radius: 6px;\n  font-size: 11px;\n}\n\n.rm-root .rm-live-savehint .rm-btn.is-on {\n  border-color: #bfdbfe;\n  background: var(--rm-accent-soft);\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-live-roster {\n  flex: none;\n  margin: 0;\n  padding: 8px 13px 2px;\n  border-bottom: 1px solid #eef0f3;\n}\n\n.rm-root .rm-live-roster .rm-roster-chip {\n  height: 25px;\n  border-color: #e5e7eb;\n  border-radius: 7px;\n  background: #fff;\n  font-size: 11px;\n}\n\n.rm-root .rm-live-roster .rm-roster-chip:hover {\n  border-color: #bfdbfe;\n  background: var(--rm-accent-soft);\n}\n\n.rm-root .rm-live-pane .rm-live-speaker-btn {\n  border: 0;\n  background: transparent;\n  font-weight: 600;\n}\n\n.rm-root .rm-live-pane .rm-live-speaker-btn:hover:not(:disabled) {\n  background: var(--rm-accent-soft);\n}\n\n@media (max-width: 1100px) {\n  .rm-root .rm-settings-page {\n    padding-left: 22px;\n    padding-right: 22px;\n  }\n\n  .rm-root .rm-settings-layout {\n    grid-template-columns: 210px minmax(0, 1fr);\n    gap: 14px;\n  }\n\n  .rm-root .rm-live-save-note {\n    display: none;\n  }\n}\n\n@media (max-width: 860px) {\n  .rm-root .rm-settings-layout {\n    grid-template-columns: 1fr;\n  }\n\n  .rm-root .rm-settings-nav {\n    flex-direction: row;\n    overflow-x: auto;\n    padding: 6px;\n  }\n\n  .rm-root .rm-settings-nav-item {\n    flex: none;\n    width: auto;\n    padding: 7px 9px;\n  }\n\n  .rm-root .rm-settings-nav-copy small,\n  .rm-root .rm-settings-nav-item > svg:last-child,\n  .rm-root .rm-settings-nav-note {\n    display: none;\n  }\n}\n\n@media (max-width: 600px) {\n  .rm-root .rm-settings-page {\n    padding: 0 14px 40px;\n  }\n\n  .rm-root .rm-settings-head {\n    flex-direction: column;\n    gap: 12px;\n    padding-top: 20px;\n  }\n\n  .rm-root .rm-settings-head h1 {\n    font-size: 22px;\n  }\n\n  .rm-root .rm-settings-panel-body {\n    padding: 18px 15px 18px;\n  }\n\n  .rm-root .rm-settings-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .rm-root .rm-settings-model {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 9px;\n  }\n\n  .rm-root .rm-settings-foot {\n    flex-wrap: wrap;\n    padding: 11px 14px;\n  }\n\n  .rm-root .rm-live-savehint {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .rm-root .rm-settings-nav-item,\n  .rm-root .rm-settings-check input,\n  .rm-root .rm-settings-check input::after,\n  .rm-root .rm-top-settings {\n    transition: none;\n  }\n}\n\n/* Live transcript: streaming typewriter, local autosave cursor and AI revision badge. */\n.rm-root .rm-live-head-chips {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n\n.rm-root .rm-live-transcript-head .rm-chip.rm-ai-chip {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n\n.rm-root .rm-caption.partial .rm-caption-text {\n  color: #1f2937;\n}\n\n.rm-typed-text {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n.rm-typing-caret {\n  display: inline-block;\n  width: 2px;\n  height: 1.05em;\n  margin-left: 2px;\n  border-radius: 1px;\n  vertical-align: -0.14em;\n  background: var(--rm-accent, #2563eb);\n  animation: rm-typing-blink 900ms steps(1, end) infinite;\n}\n\n@keyframes rm-typing-blink {\n  0%,\n  55% {\n    opacity: 1;\n  }\n  56%,\n  100% {\n    opacity: 0;\n  }\n}\n\n.rm-root .rm-ai-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  height: 17px;\n  padding: 0 5px;\n  border-radius: 4px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-size: 10px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .rm-typing-caret {\n    animation: none;\n    opacity: 0.6;\n  }\n}\n\n/* Settings: a quieter, DSH-native workspace pass. */\n\n.rm-root .rm-settings-page {\n  padding: 0 34px 56px;\n  background: linear-gradient(180deg, #f8fbff 0, #ffffff 190px);\n}\n\n.rm-root .rm-settings-head {\n  align-items: flex-end;\n  max-width: 1120px;\n  margin: 0 auto 20px;\n  padding: 28px 0 21px;\n  border-bottom: 1px solid #e9edf3;\n}\n\n.rm-root .rm-settings-head-copy {\n  max-width: 680px;\n}\n\n.rm-root .rm-settings-eyebrow {\n  gap: 7px;\n  color: #64748b;\n  font-size: 11.5px;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n}\n\n.rm-root .rm-settings-brandmark {\n  display: inline-grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  background: #2563eb;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1;\n}\n\n.rm-root .rm-settings-brandmark-name {\n  color: #334155;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-title-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 9px 0 7px;\n}\n\n.rm-root .rm-settings-head .rm-settings-title-row h1 {\n  margin: 0;\n  color: #0f172a;\n  font-size: 30px;\n  font-weight: 650;\n  line-height: 1.2;\n  letter-spacing: -0.03em;\n}\n\n.rm-root .rm-settings-local-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 22px;\n  padding: 0 8px;\n  border: 1px solid #e2e8f0;\n  border-radius: 999px;\n  background: #fff;\n  color: #64748b;\n  font-size: 10.5px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-local-badge svg {\n  color: #16a34a;\n}\n\n.rm-root .rm-settings-head p {\n  max-width: 620px;\n  color: #64748b;\n  font-size: 12.5px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-settings-head-actions {\n  gap: 10px;\n  padding-top: 0;\n}\n\n.rm-root .rm-settings-dirty-hint {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: #b45309;\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-head-actions .rm-btn {\n  height: 32px;\n  padding: 0 11px;\n  border-color: #dfe5ed;\n  border-radius: 8px;\n  color: #334155;\n  font-size: 12px;\n}\n\n.rm-root .rm-settings-head-actions .rm-btn:hover:not(:disabled) {\n  border-color: #c6d2e3;\n  background: #f8fafc;\n}\n\n.rm-root .rm-settings-layout {\n  grid-template-columns: 244px minmax(0, 1fr);\n  gap: 22px;\n  align-items: stretch;\n}\n\n.rm-root .rm-settings-nav {\n  gap: 2px;\n  min-height: 432px;\n  padding: 12px 10px 10px;\n  border-color: #e4e9f0;\n  border-radius: 14px;\n  background: #f8fafc;\n}\n\n.rm-root .rm-settings-nav::before {\n  display: block;\n  padding: 1px 9px 9px;\n  color: #94a3b8;\n  content: '设置目录';\n  font-size: 10px;\n  font-weight: 500;\n  letter-spacing: 0.08em;\n}\n\n.rm-root .rm-settings-nav-item {\n  display: grid;\n  grid-template-columns: 22px minmax(0, 1fr) 16px;\n  gap: 8px;\n  width: 100%;\n  padding: 9px 9px;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  color: #475569;\n  transition: background 140ms ease, border-color 140ms ease, color 140ms ease;\n}\n\n.rm-root .rm-settings-nav-item:hover {\n  border-color: #e5ebf2;\n  background: #fff;\n  color: #1e293b;\n}\n\n.rm-root .rm-settings-nav-item.active {\n  border-color: #dbe6f7;\n  background: #fff;\n  box-shadow: inset 3px 0 0 #2563eb, 0 1px 2px rgba(15, 23, 42, 0.04);\n  color: #1d4ed8;\n}\n\n.rm-root .rm-settings-nav-index {\n  align-self: center;\n  color: #94a3b8;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0;\n  text-align: center;\n}\n\n.rm-root .rm-settings-nav-item.active .rm-settings-nav-index {\n  color: #2563eb;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-nav-copy {\n  gap: 2px;\n  line-height: 1.35;\n}\n\n.rm-root .rm-settings-nav-copy strong {\n  color: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-nav-copy small {\n  margin-top: 0;\n  color: #8a96a8;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-settings-nav-chev {\n  display: grid;\n  place-items: center;\n  color: #c0cad8;\n}\n\n.rm-root .rm-settings-nav-item.active .rm-settings-nav-chev {\n  color: #60a5fa;\n}\n\n.rm-root .rm-settings-nav-status {\n  display: grid;\n  grid-template-columns: 28px minmax(0, 1fr) 8px;\n  align-items: center;\n  gap: 9px;\n  margin-top: auto;\n  padding: 14px 7px 3px;\n  border-top: 1px solid #e6ebf2;\n}\n\n.rm-root .rm-settings-nav-status-icon {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  background: #fff;\n  color: #64748b;\n}\n\n.rm-root .rm-settings-nav-status-copy {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.rm-root .rm-settings-nav-status-copy strong {\n  overflow: hidden;\n  color: #334155;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.45;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-nav-status-copy small {\n  overflow: hidden;\n  color: #8a96a8;\n  font-size: 10px;\n  line-height: 1.45;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.rm-root .rm-settings-nav-status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #cbd5e1;\n}\n\n.rm-root .rm-settings-nav-status-dot.is-ready {\n  background: #10b981;\n  box-shadow: 0 0 0 3px #d7f6ea;\n}\n\n.rm-root .rm-settings-nav-status-dot.is-busy {\n  background: #3b82f6;\n  box-shadow: 0 0 0 3px #dbeafe;\n}\n\n.rm-root .rm-settings-panel {\n  min-height: 432px;\n  border-color: #e4e9f0;\n  border-radius: 14px;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.035);\n}\n\n.rm-root .rm-settings-panel-meta {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 26px;\n  border-bottom: 1px solid #eef1f6;\n  background: #fbfcfe;\n  color: #94a3b8;\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n\n.rm-root .rm-settings-panel-meta-current {\n  color: #64748b;\n  font-family: var(--rm-mono);\n  font-size: 10px;\n  letter-spacing: 0.01em;\n}\n\n.rm-root .rm-settings-panel-body {\n  padding: 24px 28px 26px;\n}\n\n.rm-root .rm-settings-title-block {\n  margin-bottom: 21px;\n}\n\n.rm-root .rm-settings-title-block .rm-kicker {\n  margin-bottom: 7px;\n  color: #2563eb;\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.09em;\n}\n\n.rm-root .rm-settings-title-block h2 {\n  margin-bottom: 6px;\n  color: #0f172a;\n  font-size: 22px;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n}\n\n.rm-root .rm-settings-title-block p {\n  max-width: 640px;\n  color: #64748b;\n  font-size: 12.5px;\n  line-height: 1.75;\n}\n\n.rm-root .rm-settings-grid {\n  gap: 17px 20px;\n}\n\n.rm-root .rm-settings-field {\n  gap: 6px;\n}\n\n.rm-root .rm-settings-label-row label {\n  color: #334155;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-label-row span {\n  color: #94a3b8;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-settings-field .rm-select {\n  height: 40px;\n  padding: 0 12px;\n  border-color: #dfe5ee;\n  border-radius: 9px;\n  background-color: #fff;\n  color: #0f172a;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-settings-field .rm-select:hover {\n  border-color: #c6d2e3;\n}\n\n.rm-root .rm-settings-field .rm-textarea {\n  min-height: 132px;\n  padding: 11px 13px;\n  border-color: #dfe5ee;\n  border-radius: 10px;\n  background: #fff;\n  color: #0f172a;\n  font-size: 12.5px;\n  line-height: 1.8;\n}\n\n.rm-root .rm-settings-field .rm-textarea::placeholder {\n  color: #9aa7b8;\n}\n\n.rm-root .rm-settings-divider {\n  margin: 18px 0;\n  background: #eef1f6;\n}\n\n.rm-root .rm-settings-check {\n  padding: 12px 14px;\n  border-color: #e4e9f0;\n  border-radius: 10px;\n  background: #fff;\n  transition: border-color 140ms ease, background 140ms ease;\n}\n\n.rm-root .rm-settings-check:hover {\n  border-color: #cbd8ea;\n  background: #fcfdff;\n}\n\n.rm-root .rm-settings-check:has(input:checked) {\n  border-color: #d5e3fa;\n  background: #f8fbff;\n}\n\n.rm-root .rm-settings-check-copy {\n  gap: 2px;\n}\n\n.rm-root .rm-settings-check-copy strong {\n  color: #1e293b;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-settings-check-copy small {\n  color: #64748b;\n  font-size: 11.5px;\n  line-height: 1.7;\n}\n\n.rm-root .rm-settings-model-list {\n  gap: 8px;\n}\n\n.rm-root .rm-settings-model {\n  padding: 12px 14px;\n  border-color: #e4e9f0;\n  border-radius: 10px;\n}\n\n.rm-root .rm-settings-model.ready {\n  background: #fcfdff;\n}\n\n.rm-root .rm-settings-model-title {\n  color: #1e293b;\n  font-size: 12.5px;\n}\n\n.rm-root .rm-settings-model-copy p {\n  color: #64748b;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-settings-tip {\n  margin-top: 18px;\n  padding: 10px 12px;\n  border-color: #e5eaf2;\n  border-radius: 9px;\n  background: #f8fafc;\n  color: #64748b;\n  font-size: 11.5px;\n}\n\n.rm-root .rm-settings-foot {\n  padding: 12px 24px;\n  border-top-color: #e9edf3;\n  background: #fbfcfe;\n}\n\n.rm-root .rm-settings-foot-actions .rm-btn {\n  height: 32px;\n  border-radius: 8px;\n  font-size: 12px;\n}\n\n.rm-root .rm-settings-foot-actions .rm-btn.accent {\n  min-width: 96px;\n  justify-content: center;\n}\n\n@media (max-width: 1100px) {\n  .rm-root .rm-settings-layout {\n    grid-template-columns: 228px minmax(0, 1fr);\n    gap: 16px;\n  }\n\n  .rm-root .rm-settings-panel-body {\n    padding-left: 22px;\n    padding-right: 22px;\n  }\n}\n\n@media (max-width: 860px) {\n  .rm-root .rm-settings-layout {\n    grid-template-columns: 1fr;\n    align-items: start;\n  }\n\n  .rm-root .rm-settings-nav {\n    flex-direction: row;\n    align-items: center;\n    gap: 4px;\n    min-height: 0;\n    padding: 6px;\n    overflow-x: auto;\n  }\n\n  .rm-root .rm-settings-nav::before {\n    display: none;\n  }\n\n  .rm-root .rm-settings-nav-item {\n    flex: none;\n    grid-template-columns: auto auto;\n    width: auto;\n    gap: 6px;\n    padding: 8px 10px;\n  }\n\n  .rm-root .rm-settings-nav-copy small,\n  .rm-root .rm-settings-nav-chev,\n  .rm-root .rm-settings-nav-status {\n    display: none;\n  }\n\n  .rm-root .rm-settings-nav-item.active {\n    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n  }\n}\n\n@media (max-width: 600px) {\n  .rm-root .rm-settings-page {\n    padding: 0 14px 40px;\n  }\n\n  .rm-root .rm-settings-head {\n    align-items: flex-start;\n    padding-top: 20px;\n  }\n\n  .rm-root .rm-settings-head-actions {\n    flex-wrap: wrap;\n  }\n\n  .rm-root .rm-settings-dirty-hint {\n    display: none;\n  }\n\n  .rm-root .rm-settings-head .rm-settings-title-row h1 {\n    font-size: 26px;\n  }\n\n  .rm-root .rm-settings-panel-body {\n    padding: 18px 15px 20px;\n  }\n\n  .rm-root .rm-settings-panel-meta {\n    padding: 9px 16px;\n  }\n\n  .rm-root .rm-settings-title-block h2 {\n    font-size: 20px;\n  }\n\n  .rm-root .rm-settings-foot {\n    padding: 11px 14px;\n  }\n}\n\n.rm-root .rm-settings-grid + .rm-settings-check {\n  margin-top: 16px;\n}\n\n/* Global interface refresh: reload the DSH page after a plugin rebuild */\n.rm-root .rm-top-refresh {\n  cursor: pointer;\n  background: #fff;\n  color: #374151;\n}\n\n.rm-root .rm-top-refresh:hover {\n  border-color: #bfdbfe;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n\n.rm-root .rm-header-refresh {\n  flex-shrink: 0;\n}\n\n/* Meeting history: delete action and irreversible-action confirmation */\n.rm-root .rm-meeting-item {\n  position: relative;\n}\n\n.rm-root .rm-meeting-row {\n  padding-right: 64px;\n}\n\n.rm-root .rm-meeting-delete {\n  position: absolute;\n  top: 50%;\n  right: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 42px;\n  height: 28px;\n  padding: 0 9px;\n  border: 1px solid transparent;\n  border-radius: 7px;\n  background: transparent;\n  color: #b42318;\n  font-family: var(--rm-sans);\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1;\n  letter-spacing: 0;\n  cursor: pointer;\n  transform: translateY(-50%);\n  transition: color 140ms ease, background-color 140ms ease, border-color 140ms ease;\n}\n\n.rm-root .rm-meeting-delete:hover:not(:disabled) {\n  color: #991b1b;\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n\n.rm-root .rm-meeting-delete:active:not(:disabled) {\n  background: #fee2e2;\n  border-color: #fca5a5;\n}\n\n.rm-root .rm-meeting-delete:focus-visible {\n  outline: 2px solid #fda29b;\n  outline-offset: 2px;\n  color: #b42318;\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n\n.rm-root .rm-meeting-delete:disabled {\n  cursor: not-allowed;\n  color: #94a3b8;\n  opacity: 0.55;\n}\n\n.rm-root .rm-delete-dialog {\n  width: min(420px, 100%);\n}\n\n.rm-root .rm-delete-dialog .rm-modal-desc {\n  margin-bottom: 4px;\n}\n\n.rm-root .rm-delete-dialog .rm-modal-actions {\n  margin-top: 20px;\n}\n\n.rm-root .rm-delete-dialog .rm-btn.danger {\n  min-width: 84px;\n  justify-content: center;\n}\n\n@media (max-width: 600px) {\n  .rm-root .rm-meeting-row {\n    padding-right: 50px;\n  }\n\n  .rm-root .rm-meeting-delete {\n    right: 6px;\n    min-width: 36px;\n    padding: 0 6px;\n    font-size: 10.5px;\n  }\n\n  .rm-root .rm-history-tools {\n    justify-content: flex-start;\n  }\n\n  .rm-root .rm-history-formats {\n    white-space: normal;\n  }\n}\n\n/* Speaker dialog: assign a caption, rename a speaker, remember their voice */\n.rm-root .rm-speaker-dialog {\n  width: min(440px, 100%);\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-desc {\n  margin-bottom: 14px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin: 0 0 12px;\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-field > span {\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1.4;\n  color: #6b7280;\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-select,\n.rm-root .rm-speaker-dialog .rm-modal-input {\n  width: 100%;\n  height: 40px;\n  padding: 0 11px;\n  border: 1px solid #d1d5db;\n  border-radius: 7px;\n  outline: none;\n  background: #fff;\n  box-shadow: none;\n  color: #111827;\n  font-family: var(--rm-sans);\n  font-size: 13px;\n  line-height: 1.4;\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-select {\n  padding-right: 30px;\n  cursor: pointer;\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-select:focus-visible,\n.rm-root .rm-speaker-dialog .rm-modal-input:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);\n}\n\n.rm-root .rm-speaker-dialog .rm-modal-select:disabled,\n.rm-root .rm-speaker-dialog .rm-modal-input:disabled {\n  cursor: not-allowed;\n  background: #f8fafc;\n  color: #94a3b8;\n}\n\n.rm-root .rm-speaker-remember {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  margin-top: 12px;\n  padding: 10px 12px;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  background: #fafbfc;\n  cursor: pointer;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n\n.rm-root .rm-speaker-remember:hover {\n  border-color: #bfdbfe;\n  background: #f8fbff;\n}\n\n.rm-root .rm-speaker-remember.muted {\n  cursor: default;\n  opacity: 0.62;\n}\n\n.rm-root .rm-speaker-remember input[type=\"checkbox\"] {\n  flex: none;\n  width: 15px;\n  height: 15px;\n  margin: 1px 0 0;\n  padding: 0;\n  accent-color: #2563eb;\n  cursor: pointer;\n}\n\n.rm-root .rm-speaker-remember input[type=\"checkbox\"]:disabled {\n  cursor: not-allowed;\n}\n\n.rm-root .rm-speaker-remember > span {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n\n.rm-root .rm-speaker-remember strong {\n  color: #1f2937;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.rm-root .rm-speaker-remember small {\n  color: #6b7280;\n  font-size: 10.5px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-speaker-btn.unassigned {\n  color: #475569;\n  font-weight: 500;\n}\n\n.rm-root .rm-speaker-btn.unassigned:hover:not(:disabled) {\n  color: var(--rm-accent-deep);\n  background: var(--rm-accent-soft);\n}\n\n.rm-root .rm-speaker-btn:disabled {\n  color: #94a3b8;\n}\n\n.rm-root .rm-speaker-btn.unassigned:disabled {\n  color: #94a3b8;\n}\n\n/* ASR model chooser: live drafts are optional; the final SenseVoice pass is fixed. */\n.rm-root .rm-asr-head {\n  margin-top: 18px;\n}\n\n.rm-root .rm-asr-title {\n  margin-bottom: 0;\n}\n\n.rm-root .rm-asr-title h3 {\n  margin: 0;\n  color: #1f2937;\n  font-size: 15px;\n  font-weight: 650;\n}\n\n.rm-root .rm-asr-title p {\n  margin: 4px 0 0;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-asr-final {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px 12px;\n  margin: 11px 0 8px;\n  padding: 10px 12px;\n  border: 1px solid #dbeafe;\n  border-radius: 9px;\n  background: #f8fbff;\n}\n\n.rm-root .rm-asr-final.off {\n  border-color: #e5e7eb;\n  background: #fafafa;\n}\n\n.rm-root .rm-asr-final-label {\n  flex: none;\n  padding: 2px 7px;\n  border-radius: 5px;\n  background: #dbeafe;\n  color: var(--rm-accent-deep);\n  font-size: 10.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-final strong {\n  display: block;\n  color: #1f2937;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-final small {\n  display: block;\n  margin-top: 2px;\n  color: var(--rm-muted);\n  font-size: 11px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-asr-final-state {\n  flex: none;\n  margin-left: auto;\n  color: var(--rm-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-asr-intro {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin: 7px 0;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n}\n\n.rm-root .rm-asr-intro strong {\n  color: #1f2937;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-intro-warn {\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-asr-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n\n.rm-root .rm-asr-card {\n  padding: 13px 14px;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  background: #fff;\n}\n\n.rm-root .rm-asr-card.selected {\n  border-color: #93c5fd;\n  background: #f8fbff;\n  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.07);\n}\n\n.rm-root .rm-asr-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.rm-root .rm-asr-card-title-wrap {\n  min-width: 0;\n}\n\n.rm-root .rm-asr-card-title {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n  color: #1f2937;\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.rm-root .rm-asr-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: #eef2f7;\n  color: #4b5563;\n  font-size: 9.5px;\n  font-weight: 500;\n  line-height: 1.6;\n  white-space: nowrap;\n}\n\n.rm-root .rm-asr-badge.accent {\n  background: #dbeafe;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-asr-card-desc {\n  margin: 4px 0 0;\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-asr-status {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  gap: 5px;\n  padding-top: 1px;\n  color: var(--rm-muted);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.rm-root .rm-asr-status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #f59e0b;\n}\n\n.rm-root .rm-asr-status.ok {\n  color: var(--rm-green);\n}\n\n.rm-root .rm-asr-status.ok .rm-asr-status-dot {\n  background: #16a34a;\n}\n\n.rm-root .rm-asr-status.warn {\n  color: var(--rm-amber);\n}\n\n.rm-root .rm-asr-facts {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-top: 8px;\n}\n\n.rm-root .rm-asr-fact {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 10.5px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-asr-detail {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-top: 10px;\n}\n\n.rm-root .rm-asr-points strong {\n  color: #6b7280;\n  font-size: 10.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-points ul {\n  margin: 3px 0 0;\n  padding: 0;\n  list-style: none;\n}\n\n.rm-root .rm-asr-points li {\n  position: relative;\n  margin: 2px 0;\n  padding-left: 10px;\n  color: #4b5563;\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-asr-points li::before {\n  position: absolute;\n  top: 0.68em;\n  left: 1px;\n  width: 3px;\n  height: 3px;\n  border-radius: 50%;\n  background: #9ca3af;\n  content: '';\n}\n\n.rm-root .rm-asr-bestfor {\n  margin: 9px 0 0;\n  padding: 6px 8px;\n  border-left: 2px solid #cbd5e1;\n  border-radius: 0 6px 6px 0;\n  background: #fafafa;\n  color: #4b5563;\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-asr-bestfor strong {\n  color: #374151;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-speed-detail {\n  display: block;\n  margin-top: 2px;\n  color: var(--rm-faint);\n  font-size: 10.5px;\n}\n\n.rm-root .rm-asr-card-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 10px;\n  padding-top: 9px;\n  border-top: 1px dashed #edf0f4;\n}\n\n.rm-root .rm-asr-card-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n}\n\n.rm-root .rm-asr-select {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.rm-root .rm-asr-radio {\n  position: relative;\n  display: inline-block;\n  width: 12px;\n  height: 12px;\n  border: 1.5px solid #9ca3af;\n  border-radius: 50%;\n  background: transparent;\n}\n\n.rm-root .rm-asr-select.accent .rm-asr-radio {\n  border-color: var(--rm-accent);\n}\n\n.rm-root .rm-asr-select.accent .rm-asr-radio::after {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--rm-accent);\n  content: '';\n}\n\n.rm-root .rm-asr-warning {\n  margin: 8px 0 0;\n  padding: 6px 8px;\n  border-radius: 6px;\n  background: #fffbeb;\n  color: var(--rm-amber);\n  font-size: 10.5px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-asr-bench {\n  margin-top: 13px;\n  padding: 11px 12px;\n  border: 1px solid #edf0f4;\n  border-radius: 9px;\n  background: #fbfcfe;\n}\n\n.rm-root .rm-asr-bench-head {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 4px 8px;\n}\n\n.rm-root .rm-asr-bench-head strong {\n  color: #374151;\n  font-size: 11.5px;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-bench-head small {\n  color: var(--rm-faint);\n  font-size: 10px;\n  line-height: 1.55;\n}\n\n.rm-root .rm-asr-table-wrap {\n  margin-top: 7px;\n  overflow-x: auto;\n}\n\n.rm-root .rm-asr-table {\n  width: 100%;\n  min-width: 480px;\n  border-collapse: collapse;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-asr-table th,\n.rm-root .rm-asr-table td {\n  padding: 5px 7px;\n  border-bottom: 1px solid #edf0f4;\n  text-align: right;\n  white-space: nowrap;\n}\n\n.rm-root .rm-asr-table thead th {\n  color: #6b7280;\n  font-weight: 500;\n}\n\n.rm-root .rm-asr-table th:first-child {\n  text-align: left;\n}\n\n.rm-root .rm-asr-table tbody th {\n  color: #374151;\n  font-weight: 500;\n}\n\n.rm-root .rm-asr-table tbody tr.selected {\n  background: #eff6ff;\n}\n\n.rm-root .rm-asr-table td {\n  color: #4b5563;\n  font-variant-numeric: tabular-nums;\n}\n\n.rm-root .rm-asr-table td.best {\n  color: #15803d;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-table tbody tr:last-child th,\n.rm-root .rm-asr-table tbody tr:last-child td {\n  border-bottom: 0;\n}\n\n.rm-root .rm-asr-bench-note {\n  margin: 5px 0 0;\n  color: var(--rm-faint);\n  font-size: 10px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-asr-bench-note a {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-left: 5px;\n  color: var(--rm-accent-deep);\n  text-decoration: none;\n}\n\n.rm-root .rm-asr-bench-note a:hover {\n  text-decoration: underline;\n}\n\n@media (max-width: 720px) {\n  .rm-root .rm-asr-detail {\n    grid-template-columns: 1fr;\n  }\n\n  .rm-root .rm-asr-final-state {\n    width: 100%;\n    margin-left: 0;\n  }\n}\n\n/* Home audio import: hidden file input and shared progress display. */\n.rm-root .rm-import-input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n}\n\n\n.rm-root .rm-import-progress {\n  position: relative;\n  width: 100%;\n  height: 4px;\n  overflow: hidden;\n  border-radius: 99px;\n  background: #e5edf9;\n}\n\n.rm-root .rm-import-progress-bar {\n  height: 100%;\n  border-radius: inherit;\n  background: var(--rm-accent);\n  transition: width 0.18s ease;\n}\n\n.rm-root .rm-import-progress-bar.indeterminate {\n  width: 34%;\n  animation: rm-import-slide 1.25s ease-in-out infinite;\n}\n\n@keyframes rm-import-slide {\n  0% {\n    transform: translateX(-110%);\n  }\n  100% {\n    transform: translateX(310%);\n  }\n}\n\n\n.rm-root .rm-import-detail-box {\n  margin: 10px 0 0;\n  padding: 11px 13px;\n  border: 1px solid #bfdbfe;\n  border-radius: 10px;\n  background: #f8fbff;\n}\n\n.rm-root .rm-import-detail-box.error {\n  border-color: #fde68a;\n  background: #fffbeb;\n}\n\n.rm-root .rm-import-detail-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--rm-accent-deep);\n}\n\n.rm-root .rm-import-detail-box.error .rm-import-detail-row {\n  align-items: flex-start;\n  color: #b45309;\n}\n\n.rm-root .rm-import-detail-row > svg {\n  flex: none;\n}\n\n.rm-root .rm-import-detail-text {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.rm-root .rm-import-detail-text small {\n  color: var(--rm-muted);\n  font-size: 10.5px;\n  font-weight: 400;\n  line-height: 1.6;\n}\n\n.rm-root .rm-import-detail-pct {\n  flex: none;\n  color: var(--rm-accent-deep);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.rm-root .rm-import-detail-box .rm-import-progress {\n  margin-top: 8px;\n  background: #dbeafe;\n}\n\n.rm-root .rm-import-detail-note {\n  margin: 6px 0 0;\n  color: var(--rm-muted);\n  font-size: 10.5px;\n  line-height: 1.65;\n}\n\n\n.rm-root .rm-asr-reset {\n  padding: 2px 7px;\n  font-size: 10px;\n  line-height: 1.6;\n}\n\n.rm-root .rm-asr-confirm {\n  margin-top: 12px;\n  padding: 12px 13px;\n  border: 1px solid #bfdbfe;\n  border-radius: 10px;\n  background: #eff6ff;\n}\n\n.rm-root .rm-asr-confirm-head {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 4px 8px;\n}\n\n.rm-root .rm-asr-confirm-head strong {\n  color: #1e3a8a;\n  font-size: 12.5px;\n  font-weight: 650;\n}\n\n.rm-root .rm-asr-confirm-head span {\n  color: #64748b;\n  font-size: 10.5px;\n}\n\n.rm-root .rm-asr-confirm-flow {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-top: 9px;\n  color: #1e3a8a;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rm-root .rm-asr-confirm-flow b {\n  color: #60a5fa;\n  font-weight: 400;\n}\n\n.rm-root .rm-asr-confirm-list {\n  display: grid;\n  grid-template-columns: 38px 1fr;\n  gap: 4px 8px;\n  margin: 9px 0 0;\n  padding: 8px 0 0;\n  border-top: 1px solid #dbeafe;\n  font-size: 11px;\n  line-height: 1.65;\n}\n\n.rm-root .rm-asr-confirm-list dt {\n  color: #64748b;\n  font-weight: 500;\n}\n\n.rm-root .rm-asr-confirm-list dd {\n  margin: 0;\n  color: #334155;\n}\n\n.rm-root .rm-asr-confirm-actions {\n  display: flex;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-top: 10px;\n}\n\n/* Inline correction of a finalized transcript segment */\n.rm-root .rm-caption-text.rm-caption-editable {\n  margin: -1px -4px;\n  padding: 1px 4px;\n  border-radius: 5px;\n  cursor: text;\n  transition: background-color 140ms ease;\n}\n\n.rm-root .rm-caption-text.rm-caption-editable:hover {\n  background: rgba(37, 99, 235, 0.055);\n}\n\n@media (hover: none) {\n  .rm-root .rm-caption-text.rm-caption-editable {\n    cursor: default;\n  }\n}\n\n.rm-root .rm-caption-editor {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n}\n\n.rm-root .rm-caption-editor-input {\n  display: block;\n  width: 100%;\n  min-height: 32px;\n  margin: 0;\n  padding: 6px 9px;\n  border: 1px solid #93b9fa;\n  border-radius: 8px;\n  outline: none;\n  background: #ffffff;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.09);\n  color: #1f2937;\n  font: inherit;\n  font-size: 13.5px;\n  line-height: 1.7;\n  resize: none;\n  overflow-y: auto;\n}\n\n.rm-root .rm-caption-editor-input:read-only {\n  opacity: 0.78;\n}\n\n.rm-root .rm-caption-editor-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-height: 25px;\n}\n\n.rm-root .rm-caption-editor-note {\n  min-width: 0;\n  color: #8b93a1;\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n\n.rm-root .rm-caption-editor-note.error {\n  color: #b42318;\n}\n\n.rm-root .rm-caption-editor-actions {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 4px;\n}\n\n.rm-root .rm-caption-editor-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 25px;\n  height: 25px;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 6px;\n  cursor: pointer;\n  line-height: 1;\n  transition: background-color 120ms ease, color 120ms ease, opacity 120ms ease;\n}\n\n.rm-root .rm-caption-editor-btn.cancel {\n  background: #f3f4f6;\n  color: #5b6473;\n}\n\n.rm-root .rm-caption-editor-btn.cancel:hover:not(:disabled) {\n  background: #e5e7eb;\n  color: #111827;\n}\n\n.rm-root .rm-caption-editor-btn.save {\n  background: #2563eb;\n  color: #ffffff;\n}\n\n.rm-root .rm-caption-editor-btn.save:hover:not(:disabled) {\n  background: #1d4ed8;\n}\n\n.rm-root .rm-caption-editor-btn:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n.rm-root .rm-caption-editor-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n\n/* DSH frame-wide floating recording control (shell.overlay slot) */\n.rm-capture-alert {\n  position: fixed;\n  top: 54px;\n  right: 16px;\n  width: min(440px, calc(100vw - 32px));\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-overlay, Canvas);\n  color: var(--dsw-alias-label-primary, CanvasText);\n  border: 1px solid var(--dsw-alias-state-warn-primary, currentColor);\n  font: 14px/1.5 -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif;\n  box-shadow: 0 6px 20px var(--dsw-alias-border-l1);\n  pointer-events: auto;\n  z-index: 41;\n}\n.rm-capture-alert svg, .rm-capture-alert button { flex-shrink: 0; }\n.rm-capture-alert button {\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  border: 1px solid currentColor;\n  border-radius: 8px;\n  padding: 6px 10px;\n  cursor: pointer;\n  margin-left: auto;\n}\n.rm-capture-alert button:hover { background: var(--dsw-alias-bg-layer-2); }\n.rm-capture-alert button:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }\n.rm-float-control,\n.rm-float-control * {\n  box-sizing: border-box;\n}\n\n.rm-float-control {\n  position: fixed;\n  right: 26px;\n  bottom: 24px;\n  z-index: 30;\n  display: flex;\n  flex-direction: column;\n  width: 396px;\n  max-width: calc(100vw - 32px);\n  padding: 16px 18px 14px;\n  border: 1px solid rgba(15, 23, 42, 0.12);\n  border-radius: 22px;\n  background: rgba(255, 255, 255, 0.985);\n  box-shadow: 0 30px 60px -24px rgba(15, 23, 42, 0.34), 0 8px 22px -14px rgba(15, 23, 42, 0.16);\n  color: #111827;\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  font-size: 13px;\n  line-height: 1.5;\n  text-align: left;\n  pointer-events: auto;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  animation: rmFloatControlIn 180ms ease-out;\n}\n\n.rm-float-control button {\n  font: inherit;\n  -webkit-tap-highlight-color: transparent;\n}\n\n.rm-float-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n}\n\n.rm-float-heading {\n  display: flex;\n  flex: 1 1 auto;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.rm-float-dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);\n  animation: rmFloatPulse 1.6s ease-in-out infinite;\n}\n\n.rm-float-control.is-paused .rm-float-dot {\n  background: #d97706;\n  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.12);\n  animation: none;\n}\n\n.rm-float-status {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  min-width: 0;\n  font-size: 11.5px;\n}\n\n.rm-float-status strong {\n  flex: none;\n  color: #1d4ed8;\n  font-size: 11.5px;\n  font-weight: 650;\n  letter-spacing: 0.01em;\n}\n\n.rm-float-control.is-paused .rm-float-status strong {\n  color: #b45309;\n}\n\n.rm-float-title {\n  overflow: hidden;\n  max-width: 142px;\n  color: #98a2b3;\n  font-size: 11px;\n  font-weight: 400;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.rm-float-head-actions {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 5px;\n}\n\n.rm-float-hide-wrap {\n  position: relative;\n  display: flex;\n  flex: none;\n}\n\n.rm-float-hide {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 26px;\n  height: 26px;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  background: transparent;\n  color: #7b8aa0;\n  line-height: 1;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;\n}\n\n.rm-float-hide:hover:not(:disabled),\n.rm-float-hide.is-open {\n  border-color: #dbe5f5;\n  background: #edf4ff;\n  color: #2453b8;\n}\n\n.rm-float-hide:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n.rm-float-hide:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n\n.rm-float-hide-menu {\n  position: absolute;\n  right: 0;\n  bottom: calc(100% + 8px);\n  z-index: 6;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  width: 238px;\n  padding: 6px;\n  border: 1px solid rgba(15, 23, 42, 0.11);\n  border-radius: 12px;\n  background: #fff;\n  box-shadow: 0 16px 36px -14px rgba(15, 23, 42, 0.26), 0 2px 6px rgba(15, 23, 42, 0.05);\n  cursor: default;\n  animation: rmFloatMenuIn 120ms ease-out;\n}\n\n.rm-float-hide-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  width: 100%;\n  padding: 8px 10px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: #111827;\n  text-align: left;\n  cursor: pointer;\n}\n\n.rm-float-hide-option:hover:not(:disabled) {\n  background: #f2f6fc;\n}\n\n.rm-float-hide-option:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: -2px;\n}\n\n.rm-float-hide-option:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n.rm-float-hide-option strong {\n  font-size: 12.5px;\n  font-weight: 650;\n  line-height: 1.4;\n}\n\n.rm-float-hide-option small {\n  color: #6b7a90;\n  font-size: 10.5px;\n  font-weight: 400;\n  line-height: 1.45;\n}\n\n.rm-float-hide-divider {\n  display: block;\n  height: 1px;\n  margin: 3px 4px;\n  background: #edf1f6;\n}\n\n@keyframes rmFloatMenuIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n\n.rm-float-return {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 2px;\n  height: 26px;\n  padding: 0 7px 0 10px;\n  border: 1px solid #dbe5f5;\n  border-radius: 999px;\n  background: #f6f9ff;\n  color: #2453b8;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease;\n}\n\n.rm-float-return:hover {\n  border-color: #bfd3f7;\n  background: #edf4ff;\n}\n\n.rm-float-return:focus-visible,\n.rm-float-action:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n\n.rm-float-text {\n  display: -webkit-box;\n  overflow: hidden;\n  min-height: 66px;\n  max-height: 99px;\n  margin: 8px 0 9px;\n  color: #111827;\n  font-size: 22px;\n  font-weight: 600;\n  line-height: 1.5;\n  letter-spacing: -0.02em;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n}\n\n.rm-float-control.is-paused .rm-float-text {\n  color: #64748b;\n  font-weight: 500;\n}\n\n.rm-float-wave {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  height: 42px;\n  margin: 0 0 12px;\n  padding: 0 1px 12px;\n  border-bottom: 1px solid rgba(15, 23, 42, 0.07);\n  overflow: hidden;\n}\n\n.rm-float-wave span {\n  flex: 1 1 2px;\n  min-width: 2px;\n  max-width: 4px;\n  border-radius: 4px;\n  background: linear-gradient(180deg, #c7dcfd 0%, #6d9ef0 100%);\n  opacity: 0.85;\n  transform-origin: center;\n  animation: rmFloatWave 1.05s ease-in-out infinite alternate;\n}\n\n.rm-float-control.is-paused .rm-float-wave span {\n  background: #cbd5e1;\n  opacity: 0.5;\n  animation: none;\n  transform: scaleY(0.55);\n}\n\n.rm-float-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.rm-float-time {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 6px;\n  color: #5b6473;\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0.01em;\n}\n\n.rm-float-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n\n.rm-float-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  padding: 0 13px;\n  border: 1px solid transparent;\n  border-radius: 12px;\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease, opacity 120ms ease;\n}\n\n.rm-float-action.primary {\n  border-color: #dbe7ff;\n  background: #eef4ff;\n  color: #1d4ed8;\n}\n\n.rm-float-action.primary:hover:not(:disabled) {\n  border-color: #bfd4ff;\n  background: #e3eeff;\n}\n\n.rm-float-action.stop {\n  border-color: #e5e7eb;\n  background: #f3f4f6;\n  color: #273244;\n}\n\n.rm-float-action.stop:hover:not(:disabled) {\n  border-color: #fecaca;\n  background: #fef2f2;\n  color: #b42318;\n}\n\n.rm-float-action:disabled {\n  opacity: 0.52;\n  cursor: default;\n}\n\n.rm-float-error {\n  margin-top: 9px;\n  padding: 6px 8px;\n  border-radius: 8px;\n  background: #fef2f2;\n  color: #b42318;\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n@keyframes rmFloatControlIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n@keyframes rmFloatWave {\n  from {\n    opacity: 0.5;\n    transform: scaleY(0.42);\n  }\n  to {\n    opacity: 0.95;\n    transform: scaleY(1);\n  }\n}\n\n@keyframes rmFloatPulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.4; }\n}\n\n@media (max-width: 640px) {\n  .rm-float-control {\n    right: 12px;\n    bottom: 12px;\n    left: 12px;\n    width: auto;\n    max-width: none;\n    padding: 14px 14px 12px;\n    border-radius: 18px;\n  }\n\n  .rm-float-text {\n    min-height: 56px;\n    margin-top: 7px;\n    font-size: 19px;\n  }\n\n  .rm-float-title {\n    max-width: 100px;\n  }\n\n  .rm-float-action {\n    height: 34px;\n    padding: 0 10px;\n    font-size: 12px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .rm-float-control,\n  .rm-float-dot,\n  .rm-float-wave span {\n    animation: none;\n  }\n}\n\n/* The top layer keeps the downloads clear of the scrollable detail panes. */\n.rm-export-wrap {\n  position: relative;\n  display: inline-flex;\n}\n\n.rm-export-toggle {\n  white-space: nowrap;\n}\n\n.rm-root .rm-export-pop {\n  position: fixed;\n  margin: 0;\n  inset: auto;\n  z-index: 80;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  width: min(290px, calc(100vw - 16px));\n  max-height: calc(100dvh - 16px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 6px;\n  border: 1px solid var(--rm-line-strong);\n  border-radius: 10px;\n  color: var(--rm-ink);\n  background: var(--rm-card);\n  box-shadow: var(--rm-shadow);\n}\n\n.rm-root .rm-export-option {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  width: 100%;\n  padding: 9px 10px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--rm-ink);\n  text-align: left;\n  cursor: pointer;\n}\n\n.rm-root .rm-export-option:hover:not(:disabled),\n.rm-root .rm-export-transcript button:hover {\n  background: var(--rm-paper-deep);\n}\n\n.rm-root .rm-export-option:disabled {\n  color: var(--rm-muted);\n  cursor: not-allowed;\n}\n\n.rm-root .rm-export-pop button:focus-visible,\n.rm-root .rm-export-toggle:focus-visible {\n  outline: 2px solid var(--rm-accent);\n  outline-offset: -2px;\n}\n\n.rm-export-option strong {\n  font-size: 12.5px;\n  font-weight: 650;\n}\n\n.rm-export-option small {\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--rm-muted);\n}\n\n.rm-root .rm-export-transcript {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  border-top: 1px solid var(--rm-line);\n  padding: 6px 4px 0 10px;\n  font-size: 12px;\n}\n\n.rm-export-transcript span { margin-right: auto; }\n.rm-root .rm-export-transcript button {\n  cursor: pointer;\n  border: 0;\n  border-radius: 6px;\n  padding: 8px;\n  background: transparent;\n  color: var(--rm-accent-deep);\n}\n\n/* First-run setup dialog */\n\n.rm-top-setup {\n  cursor: pointer;\n  font-family: inherit;\n}\n\n.rm-top-setup:hover {\n  border-color: var(--rm-line-strong);\n  background: var(--rm-card);\n}\n\n.rm-setup-backdrop {\n  z-index: 40;\n  background: rgba(15, 23, 42, 0.36);\n}\n\n.rm-setup-dialog {\n  width: min(730px, 100%);\n  max-height: 100%;\n  padding: 0;\n  overflow-y: auto;\n  border-radius: 18px;\n  background: #fff;\n  box-shadow: 0 28px 90px -22px rgba(15, 23, 42, 0.55);\n  animation: rm-setup-in 180ms ease-out;\n}\n\n@keyframes rm-setup-in {\n  from {\n    opacity: 0;\n    transform: translateY(6px) scale(0.992);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n\n.rm-setup-net {\n  padding: 15px 24px 13px;\n  border-bottom: 1px solid rgba(37, 99, 235, 0.11);\n  background: linear-gradient(120deg, #f8fbff 0%, #eef5ff 62%, #f7faff 100%);\n}\n\n.rm-setup-net-line {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n\n.rm-setup-net-dot {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  margin-top: 5px;\n  border-radius: 50%;\n  background: #c1c9d4;\n  box-shadow: 0 0 0 3px rgba(193, 201, 212, 0.18);\n}\n\n.rm-setup-net.ok .rm-setup-net-dot {\n  background: #1e9e6a;\n  box-shadow: 0 0 0 3px rgba(30, 158, 106, 0.14);\n}\n\n.rm-setup-net.pending .rm-setup-net-dot {\n  background: #d99a1f;\n  box-shadow: 0 0 0 3px rgba(217, 154, 31, 0.15);\n}\n\n.rm-setup-net.fail .rm-setup-net-dot {\n  background: var(--rm-red);\n  box-shadow: 0 0 0 3px rgba(180, 35, 24, 0.14);\n}\n\n.rm-setup-net-copy {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  color: #5f6f86;\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n\n.rm-setup-net-copy strong {\n  color: #1f314d;\n  font-size: 13px;\n  font-weight: 650;\n}\n\n.rm-setup-probe {\n  flex: none;\n  height: 28px;\n  padding: 0 10px;\n  color: #1e4f9e;\n  background: rgba(255, 255, 255, 0.65);\n  border-color: rgba(37, 99, 235, 0.18);\n}\n\n.rm-setup-source-line {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px 10px;\n  margin-top: 10px;\n  padding-top: 10px;\n  border-top: 1px dashed rgba(37, 99, 235, 0.15);\n}\n\n.rm-setup-source-label {\n  flex: none;\n  color: #374a64;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rm-setup-source-select {\n  flex: 0 1 390px;\n  min-width: 0;\n  height: 33px;\n  padding: 0 29px 0 10px;\n  border: 1px solid rgba(37, 99, 235, 0.22);\n  border-radius: 8px;\n  outline: none;\n  background-color: rgba(255, 255, 255, 0.9);\n  color: #1e314b;\n  font-size: 12px;\n  text-overflow: ellipsis;\n}\n\n.rm-setup-source-select:focus-visible {\n  border-color: var(--rm-accent);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);\n}\n\n.rm-setup-source-select:disabled {\n  opacity: 0.6;\n}\n\n.rm-setup-source-hint {\n  flex: 1 1 150px;\n  color: #75849b;\n  font-size: 11px;\n  line-height: 1.45;\n}\n\n.rm-setup-effective {\n  margin-top: 8px;\n  color: #516982;\n  font-size: 11px;\n  line-height: 1.5;\n  font-variant-numeric: tabular-nums;\n}\n\n.rm-setup-body {\n  padding: 20px 26px 22px;\n}\n\n.rm-setup-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 28px;\n}\n\n.rm-setup-kicker {\n  color: var(--rm-accent);\n  font-size: 11px;\n  font-weight: 650;\n  letter-spacing: 0.04em;\n}\n\n.rm-setup-close {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 29px;\n  height: 29px;\n  margin-top: -7px;\n  margin-right: -7px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: #8a96a8;\n  cursor: pointer;\n}\n\n.rm-setup-close:hover {\n  background: #f1f4f9;\n  color: #344054;\n}\n\n.rm-setup-title {\n  margin: 3px 0 7px;\n  color: var(--rm-ink);\n  font-size: 23px;\n  font-weight: 650;\n  letter-spacing: -0.025em;\n  line-height: 1.35;\n}\n\n.rm-setup-lead {\n  max-width: 620px;\n  margin: 0 0 15px;\n  color: var(--rm-muted);\n  font-size: 12.5px;\n  line-height: 1.75;\n}\n\n.rm-setup-alert {\n  margin: 0 0 11px;\n  font-size: 12px;\n}\n\n.rm-setup-progress {\n  margin: 0 0 12px;\n  padding: 11px 14px 10px;\n  border: 1px solid rgba(37, 99, 235, 0.13);\n  border-radius: 12px;\n  background: #f8faff;\n}\n\n.rm-setup-progress-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  color: #2f4160;\n  font-size: 12px;\n  font-weight: 550;\n}\n\n.rm-setup-progress-head strong {\n  flex: none;\n  color: var(--rm-accent);\n  font-size: 12px;\n  font-weight: 650;\n  font-variant-numeric: tabular-nums;\n}\n\n.rm-setup-bar {\n  height: 6px;\n  margin: 8px 0 7px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: rgba(37, 99, 235, 0.12);\n}\n\n.rm-setup-bar > span {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: linear-gradient(90deg, #60a5fa, #2563eb);\n  transition: width 240ms ease;\n}\n\n.rm-setup-bar.indeterminate > span {\n  width: 36%;\n  animation: rm-setup-indeterminate 1.2s ease-in-out infinite;\n}\n\n@keyframes rm-setup-indeterminate {\n  from {\n    transform: translateX(-110%);\n  }\n  to {\n    transform: translateX(310%);\n  }\n}\n\n.rm-setup-progress-note {\n  display: block;\n  color: var(--rm-faint);\n  font-size: 11px;\n  line-height: 1.5;\n}\n\n.rm-setup-list {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  overflow: hidden;\n  border: 1px solid var(--rm-line);\n  border-radius: 13px;\n  background: #fff;\n}\n\n.rm-setup-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 15px;\n}\n\n.rm-setup-row + .rm-setup-row {\n  border-top: 1px solid #eef1f5;\n}\n\n.rm-setup-row-icon {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 35px;\n  height: 35px;\n  border-radius: 10px;\n  background: var(--rm-accent-soft);\n  color: var(--rm-accent);\n}\n\n.rm-setup-row.ok .rm-setup-row-icon {\n  background: #f2f5f9;\n  color: #6a7b92;\n}\n\n.rm-setup-row-copy {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.rm-setup-row-title {\n  color: var(--rm-ink);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.45;\n}\n\n.rm-setup-row-desc {\n  color: var(--rm-muted);\n  font-size: 11.5px;\n  line-height: 1.55;\n  overflow-wrap: anywhere;\n}\n\n.rm-setup-status {\n  flex: none;\n  padding: 3px 8px;\n  border: 1px solid rgba(180, 83, 9, 0.15);\n  border-radius: 999px;\n  background: #fff7e6;\n  color: var(--rm-amber);\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n\n.rm-setup-status.ok {\n  border-color: rgba(29, 122, 70, 0.14);\n  background: var(--rm-green-soft);\n  color: var(--rm-green);\n}\n\n.rm-setup-status.warn {\n  border-color: rgba(180, 35, 24, 0.14);\n  background: var(--rm-red-soft);\n  color: var(--rm-red);\n}\n\n.rm-setup-footnote {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0 0;\n  color: var(--rm-faint);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.rm-setup-footnote svg {\n  flex: none;\n  margin-top: 2px;\n}\n\n.rm-setup-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 17px;\n}\n\n.rm-setup-actions .rm-btn.accent {\n  height: 38px;\n  padding: 0 17px;\n  border-radius: 10px;\n  box-shadow: 0 8px 18px -12px rgba(37, 99, 235, 0.7);\n}\n\n.rm-setup-actions .rm-btn.ghost {\n  color: #526174;\n}\n\n.rm-setup-done-note {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-right: auto;\n  color: var(--rm-green);\n  font-size: 12px;\n  font-weight: 600;\n}\n\n@media (max-width: 760px) {\n  .rm-setup-backdrop {\n    padding: 10px;\n  }\n  .rm-setup-net {\n    padding: 13px 16px 11px;\n  }\n  .rm-setup-body {\n    padding: 16px 16px 18px;\n  }\n  .rm-setup-title {\n    font-size: 20px;\n  }\n  .rm-setup-source-select {\n    flex-basis: 100%;\n  }\n  .rm-setup-probe {\n    align-self: center;\n  }\n}\n";
  var __RM_ASR_CATALOG__ = {"models":[{"id":"sensevoice","name":"SenseVoice int8","shortName":"SenseVoice","roles":["final","legacy-live"],"engine":"sensevoice","engineVersion":"2024-07-17","builtin":true,"recommended":true,"chunkMs":null,"languages":"中文、英语、粤语、日语、韩语","license":"SenseVoice 上游许可（随内置模型包）","source":"https://github.com/FunAudioLLM/SenseVoice","downloadBytes":0,"installedBytes":239549735,"archive":null,"files":null,"description":"已内置的 SenseVoiceSmall int8：VAD 句末重新识别整段作为终稿，也是没有 X-ASR 时的旧预览回退。","advantages":["不额外占用下载空间，作为终稿和兜底始终可用","支持中文、英语、粤语、日语、韩语，带标点","非自回归离线识别，整句终稿通常很快"],"limits":["旧预览是“反复离线重解整句”，不是增量流式","通过 VAD 停顿切句，句末才有可靠终稿"],"bestFor":"终稿默认、无 X-ASR 时的兼容回退","speedLabel":"离线终稿 · 句末出字","speedDetail":"旧预览每个可见更新约 1.2 秒节流；SenseVoice 官方称 10 秒音频约 70ms（非本机实测）","benchmarkId":"sensevoice"},{"id":"x-asr-zh-en-480ms-int8","name":"X-ASR 中英流式 480ms（推荐）","shortName":"X-ASR 480ms","roles":["live"],"engine":"x-asr","engineVersion":"2026-06-05","builtin":false,"recommended":true,"chunkMs":480,"languages":"中文、英语","license":"Apache-2.0（模型与上游 X-ASR 项目）","source":"https://github.com/Gilgamesh-J/X-ASR","downloadBytes":133895136,"installedBytes":169347218,"archive":{"url":"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-x-asr-480ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05.tar.bz2","bytes":133895136,"sha256":"fa5f63d618e5a01526e275a358bb7772e403f84808a4769fba52cffd8160bf74"},"files":[{"path":"encoder.int8.onnx","bytes":155278641,"sha256":"908596dcc137a73b95be908ca55e88caa1b3dbbe8027c171615f4b0609c5eb1e"},{"path":"decoder.onnx","bytes":11309084,"sha256":"a1cbc9eac2d5e3fb6617a218c67ad6daaa7f4e0fd225f08b2c22ab0413c8c257"},{"path":"joiner.int8.onnx","bytes":2581422,"sha256":"aedb7fa697b2ab43f20499826fff7c997eea7d67db77be97769aeeeb726e63b3"},{"path":"tokens.txt","bytes":58806,"sha256":"b818a60878b9aae978cbb8ad594acbd403d76d1af2e31ef4197c84e2dbdba27c"},{"path":"bpe.model","bytes":119265,"sha256":"f87a38025a5fdd1e4e9591f6a44bb81295097ce0b80df6f4ab9f44e52c64ca5f"}],"description":"0.16B 中英双语的真正在线流式识别，480ms 分块；边说边出草稿，VAD 句末再由 SenseVoice 刷新终稿。","advantages":["真流式：首字快，说话过程中持续更新，不用等 VAD 停顿","中英混说、标点与英文大小写；下载安装约 169 MB","相比 960ms 档延迟更低，适合实时字幕"],"limits":["只支持中文和英语，不支持日语、粤语等其它语种","流式草稿准确率低于离线终稿；终稿仍会由 SenseVoice 覆盖"],"bestFor":"默认推荐：会议/课堂里优先追求“跟手”的实时字幕","speedLabel":"真流式 · 480ms 分块","speedDetail":"每约 480ms 音频推进一次草稿；公开基准为厂商自报，不代表本机延迟","benchmarkId":"x-asr-480"},{"id":"x-asr-zh-en-960ms-int8","name":"X-ASR 中英流式 960ms","shortName":"X-ASR 960ms","roles":["live"],"engine":"x-asr","engineVersion":"2026-06-05","builtin":false,"recommended":false,"chunkMs":960,"languages":"中文、英语","license":"Apache-2.0（模型与上游 X-ASR 项目）","source":"https://github.com/Gilgamesh-J/X-ASR","downloadBytes":133895831,"installedBytes":169345153,"archive":{"url":"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-x-asr-960ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05.tar.bz2","bytes":133895831,"sha256":"0a92b798bd6801c333c7ce8aebf5ba769bfe7f3f3511699a67837b2288428603"},"files":[{"path":"encoder.int8.onnx","bytes":155276576,"sha256":"017e3cf23097302dbc57ebd72cf4a209cf55c367920669e2d9ce9c0381a96ddd"},{"path":"decoder.onnx","bytes":11309084,"sha256":"a1cbc9eac2d5e3fb6617a218c67ad6daaa7f4e0fd225f08b2c22ab0413c8c257"},{"path":"joiner.int8.onnx","bytes":2581422,"sha256":"aedb7fa697b2ab43f20499826fff7c997eea7d67db77be97769aeeeb726e63b3"},{"path":"tokens.txt","bytes":58806,"sha256":"b818a60878b9aae978cbb8ad594acbd403d76d1af2e31ef4197c84e2dbdba27c"},{"path":"bpe.model","bytes":119265,"sha256":"f87a38025a5fdd1e4e9591f6a44bb81295097ce0b80df6f4ab9f44e52c64ca5f"}],"description":"同一 X-ASR 中英流式模型的 960ms 分块档：用略高的首字延迟换更稳的草稿。","advantages":["真流式、中英混说、标点与英文大小写；与 480ms 共用同一接口","模型卡自报五项公开基准平均低于 480ms 档，适合更看重草稿稳定的人"],"limits":["只支持中文和英语","分块更长，首字延迟和更新间隔通常高于 480ms 档"],"bestFor":"准确率优先的实时草稿；能接受比 480ms 档稍晚一点","speedLabel":"真流式 · 960ms 分块","speedDetail":"每约 960ms 音频推进一次草稿；公开基准为厂商自报，不代表本机延迟","benchmarkId":"x-asr-960"}],"benchmarks":{"source":"X-ASR 官方模型卡（厂商自报，非本机实测）","sourceUrl":"https://github.com/Gilgamesh-J/X-ASR","note":"不同测试集、不同训练数据，不能直接当作同一排名；LibriSpeech 与 GigaSpeech 为英文 WER，WenetSpeech 为中文 CER，单位均为 %（越低越好）。","columns":[{"key":"lsClean","label":"LS clean","title":"LibriSpeech clean（英文 WER %）","unit":"WER %"},{"key":"lsOther","label":"LS other","title":"LibriSpeech other（英文 WER %）","unit":"WER %"},{"key":"gigaSpeech","label":"GigaSpeech","title":"GigaSpeech（英文 WER %）","unit":"WER %"},{"key":"wenetNet","label":"Wenet net","title":"WenetSpeech net（中文 CER %）","unit":"CER %"},{"key":"wenetMeeting","label":"Wenet meeting","title":"WenetSpeech meeting（中文 CER %）","unit":"CER %"}],"results":{"x-asr-480":{"lsClean":3.14,"lsOther":7.57,"gigaSpeech":9.77,"wenetNet":7.38,"wenetMeeting":9.31},"x-asr-960":{"lsClean":3.12,"lsOther":7.22,"gigaSpeech":9.62,"wenetNet":6.96,"wenetMeeting":8.84},"x-asr-offline":{"lsClean":2.56,"lsOther":5.56,"gigaSpeech":9.17,"wenetNet":5.83,"wenetMeeting":7.06},"sensevoice":{"lsClean":3.16,"lsOther":7.21,"gigaSpeech":11.24,"wenetNet":5.73,"wenetMeeting":6.47}}},"defaults":{"live":"x-asr-zh-en-480ms-int8","final":"sensevoice","legacy":"sensevoice"}};
function createAudioPump(now = () => performance.now()) {
  const rate = 16000
  const frame = 1600
  function channel() {
    const chunks = []
    let size = 0
    return {
      get length() { return size },
      clear() { chunks.length = size = 0 },
      push(samples) {
        if (!samples.length) return
        chunks.push(samples)
        size += samples.length
      },
      take(count) {
        const output = new Int16Array(count)
        for (let offset = 0; offset < count && size;) {
          const chunk = chunks[0]
          const n = Math.min(count - offset, chunk.length)
          output.set(chunk.subarray(0, n), offset)
          if (chunk.length === n) chunks.shift()
          else chunks[0] = chunk.subarray(n)
          offset += n
          size -= n
        }
        return output
      },
    }
  }
  const mic = channel(), remote = channel()
  let sent = 0, paddedMic = 0, paddedRemote = 0, waitingSince = null
  const queued = () => Math.max(mic.length, remote.length)
  function drain(socket, stereo, useMic, useRemote, flush = false) {
    if (!socket || socket.readyState !== 1) return
    if (flush || !useMic || !useRemote) waitingSince = null
    while (queued() >= frame || (flush && queued())) {
      if (!flush && socket.bufferedAmount > 256 * 1024) return
      // Worklet and WS callbacks can be dispatched in separate bursts after
      // background throttling. A large queue alone is not a missing channel.
      if (!flush && useMic && useRemote && Math.min(mic.length, remote.length) < frame) {
        waitingSince ??= now()
        if (now() - waitingSince < 200 || queued() < 3 * frame) return
      } else waitingSince = null
      const count = Math.min(frame, queued())
      if (useMic) paddedMic += Math.max(0, count - mic.length)
      if (useRemote) paddedRemote += Math.max(0, count - remote.length)
      const left = mic.take(count)
      if (stereo) {
        const right = remote.take(count)
        const data = new Int16Array(count * 2)
        for (let i = 0; i < count; i++) {
          data[2 * i] = left[i]
          data[2 * i + 1] = right[i]
        }
        socket.send(data.buffer)
      } else socket.send(left.buffer)
      sent += count
    }
  }
  function stats() {
    return { sent: sent / rate, queued: queued() / rate, paddedMic, paddedRemote }
  }
  function clear() {
    mic.clear()
    remote.clear()
    waitingSince = null
  }
  return { mic, remote, drain, stats, queued, clear }
}
function createNoteTools() {
  const imagePath = /^note-images\/[a-f0-9]{24}\.png$/
  const shortcuts = {
    b: 'bold', i: 'italic', k: 'link', e: 'code', s: 'save', enter: 'check',
    'shift+x': 'strike', 'shift+7': 'ordered', 'shift+8': 'bullet', 'shift+9': 'task',
    '[': 'outdent', ']': 'indent',
  }

  function shortcut(event) {
    if (event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229 || event.altKey) return null
    const key = String(event.key).toLowerCase()
    if (!event.ctrlKey && !event.metaKey) {
      if (key === 'tab') return event.shiftKey ? 'outdent' : 'indent'
      return !event.shiftKey && (key === 'enter' || key === 'backspace') ? key : null
    }
    const digit = /^Digit([789])$/.exec(event.code)
    return shortcuts[(event.shiftKey ? 'shift+' : '') + (digit ? digit[1] : key)] || null
  }

  function range(value, start, end) {
    const from = start === 0 ? 0 : value.lastIndexOf('\n', start - 1) + 1
    // A selection ending just after a line break doesn't include the next line.
    const last = end > start && value[end - 1] === '\n' ? end - 1 : end
    const stop = value.indexOf('\n', last)
    const to = stop < 0 ? value.length : stop
    return { lineStart: from, lineEnd: to, block: value.slice(from, to) }
  }

  function marker(line) {
    const m = /^([ \t]*)(?:(\d{1,9})([.)．、）])|([-*+>]))([ \t]*)(\[[ xX]\](?:[ \t]+|$))?/.exec(line)
    if (!m) return null
    // Chinese quick notes often omit the space in “1.讨论” or “-议题”.
    // Keep decimals, horizontal rules and emphasis out of this shortcut.
    if (!m[5] && !/[．、）>]/.test(m[3] || m[4]) && !/^[\u3400-\u9fff]/.test(line.slice(m[0].length))) return null
    const [, indent, number, punctuation, symbol, gap, box] = m
    const kind = symbol === '>' ? 'quote' : box ? 'task' : number ? 'ordered' : 'bullet'
    return { kind, indent, number, punctuation, symbol, gap, box, prefix: m[0], body: line.slice(m[0].length) }
  }

  function replace(value, from, to, insert, start = from + insert.length, end = start) {
    return { value: value.slice(0, from) + insert + value.slice(to), start, end }
  }

  function list(value, start, end, kind) {
    const { lineStart, lineEnd, block } = range(value, start, end)
    const lines = block.split('\n')
    const used = lines.filter(line => line.trim())
    const remove = used.length > 0 && used.every(line => marker(line)?.kind === kind)
    let n = 0
    const text = lines.map(line => {
      if (lines.length > 1 && !line.trim()) return line
      const item = marker(line)
      const indent = item ? item.indent : /^[ \t]*/.exec(line)[0]
      const bare = item ? item.body : line.slice(indent.length)
      const prefix = { bullet: '- ', ordered: `${++n}. `, task: '- [ ] ', quote: '> ' }[kind]
      return indent + (remove ? '' : prefix) + bare
    }).join('\n')
    // A toolbar click on one line keeps the caret, not the entire line selected.
    const pos = start === end ? Math.max(lineStart, start + text.length - block.length) : lineStart
    return replace(value, lineStart, lineEnd, text, pos, start === end ? pos : lineStart + text.length)
  }

  function indentLines(value, start, end, outdent, tab) {
    const { lineStart, lineEnd, block } = range(value, start, end)
    const lines = block.split('\n')
    if (tab && !lines.some(line => marker(line))) return null
    const text = lines.map(line => outdent ? line.replace(/^(?:\t| {1,4})/, '') : `    ${line}`).join('\n')
    const delta = text.length - block.length
    const first = Math.max(lineStart, start + text.split('\n', 1)[0].length - lines[0].length)
    return replace(value, lineStart, lineEnd, text, first, Math.max(first, end + delta))
  }

  function inFence(value, lineStart) {
    let fence = ''
    for (const match of value.slice(0, lineStart).matchAll(/^ {0,3}(`{3,}|~{3,})(.*)$/gm)) {
      if (!fence) fence = match[1]
      else if (match[1].startsWith(fence) && !match[2].trim()) fence = ''
    }
    return Boolean(fence)
  }

  function edit(value, start, end, action, tab = false) {
    if (action === 'indent' || action === 'outdent') return indentLines(value, start, end, action === 'outdent', tab)
    const { lineStart, lineEnd, block } = range(value, start, end)
    const item = marker(block)
    if (action === 'check') {
      if (!item?.box || block.includes('\n')) return list(value, start, end, 'task')
      const at = lineStart + item.prefix.indexOf('[') + 1
      return replace(value, at, at + 1, value[at] === ' ' ? 'x' : ' ', start, end)
    }
    if (!item || start !== end || inFence(value, lineStart)) return null
    const afterMarker = lineStart + item.prefix.length
    if (action === 'backspace') {
      if (start !== afterMarker) return null
      return replace(value, lineStart, afterMarker, item.indent)
    }
    if (action !== 'enter' || start < afterMarker) return null
    if (!item.body.trim()) {
      if (item.indent) return indentLines(value, start, end, true, false)
      return replace(value, lineStart, lineEnd, '')
    }
    let number = Number(item.number) + 1
    const symbol = item.number ? `${number}${item.punctuation}` : item.symbol
    const gap = item.gap || (/[．、）>]/.test(symbol) ? '' : ' ')
    const insert = `\n${item.indent}${symbol}${gap}${item.box ? '[ ] ' : ''}`
    if (!item.number) return replace(value, start, end, insert)
    // Inserting between numbered siblings must not leave two identical numbers.
    let to = lineEnd
    let text = insert + value.slice(start, lineEnd)
    while (to < value.length) {
      const nextEnd = value.indexOf('\n', to + 1)
      const stop = nextEnd < 0 ? value.length : nextEnd
      const line = value.slice(to + 1, stop)
      const next = marker(line)
      if (next?.indent === item.indent && next.punctuation === item.punctuation && Number(next.number) === number) {
        text += `\n${item.indent}${++number}${line.slice(item.indent.length + next.number.length)}`
      } else if (line.trim() && line.startsWith(item.indent) && /^[ \t]/.test(line.slice(item.indent.length))) {
        text += `\n${line}`
      } else break
      to = stop
    }
    return replace(value, start, to, text, start + insert.length)
  }

  // Restrict note previews to local attachments. Raw HTML is disabled so an
  // imported note cannot fetch images via srcset, CSS, SVG or embedded media.
  function noteRenderer(markdownit, tasks, base) {
    const md = markdownit({ html: false, breaks: true, linkify: true })
    if (typeof tasks === 'function') md.use(tasks, { enabled: false })
    md.renderer.rules.image = (tokens, index, options, env, renderer) => {
      const token = tokens[index]
      const src = token.attrGet('src') || ''
      const alt = md.utils.escapeHtml(renderer.renderInlineAsText(token.children || [], options, env) || '会议截图')
      if (!imagePath.test(src) || !/^\d{8}-\d{6}$/.test(env.meetingId)) return `[${alt}：仅显示本次会议的本地图片]`
      return `<img loading="lazy" src="${base}/${env.meetingId}/${src}" alt="${alt}">`
    }
    // The existing font-size tool is the only inline HTML emitted by the editor.
    md.inline.ruler.before('autolink', 'note-font-size', (state, silent) => {
      const match = /^<span style="font-size: (12|14|16|18|20|24|28)px">([^<>\n]*)<\/span>/.exec(state.src.slice(state.pos))
      if (!match) return false
      if (!silent) state.push('html_inline', '', 0).content = `<span style="font-size: ${match[1]}px">${md.utils.escapeHtml(match[2])}</span>`
      state.pos += match[0].length
      return true
    })
    return md
  }

  return { edit, list, range, shortcut, noteRenderer, imagePath }
}
function createMeetingTools() {
  // Edits may still be saving after switching tabs or blurring a caption.
  // Do not download an old snapshot if a relevant write failed.
  function pendingEdits() {
    const writes = new Map()
    const errors = new Map()
    function track(key, request) {
      errors.delete(key)
      const done = request.then(() => {}, error => {
        if (writes.get(key) === done) errors.set(key, error)
      }).finally(() => {
        if (writes.get(key) === done) writes.delete(key)
      })
      writes.set(key, done)
      return request
    }
    async function wait(format) {
      const needed = key => format === 'zip' || (format === 'minutes' ? key === 'minutes.md' :
        format !== 'summary' && key.startsWith('caption:'))
      while (true) {
        const pending = [...writes].filter(([key]) => needed(key))
        if (!pending.length) break
        await Promise.all(pending.map(([, task]) => task))
      }
      for (const [key, error] of errors) {
        if (needed(key)) throw new Error(`更改未保存，请保存后再导出。${error?.message || ''}`)
      }
    }
    return { track, wait, markInvalid: (key, error) => errors.set(key, error), clearError: key => errors.delete(key) }
  }

  function startTime(caption) {
    const raw = caption.t0 ?? caption.start
    if (typeof raw !== 'number' && (typeof raw !== 'string' || !raw.trim())) return null
    const time = Number(raw)
    return Number.isFinite(time) && time >= 0 ? time : null
  }

  // Every selection pauses first, including when playback is already running.
  // Only an explicit second user action can start playback.
  function locate(seconds, player) {
    if (!Number.isFinite(seconds) || seconds < 0 || !player || player.error) return 'unavailable'
    player.pause()
    if (player.readyState < 1) return 'pending'
    if (Number.isFinite(player.duration) && seconds >= player.duration) return 'outside'
    try {
      player.currentTime = seconds
      return 'ready'
    } catch {
      return 'unavailable'
    }
  }

  async function toggleLocated(target, player) {
    if (!player || target.status === 'pending') return
    if (!player.paused) return player.pause()
    if (target.status !== 'paused' || player.ended) player.currentTime = target.seconds
    await player.play()
  }

  return { pendingEdits, startTime, locate, toggleLocated }
}
function createRecordingClient(React, h) {
const NS = 'recording-minutes'
// The host registers its prefix handler directly under the DSH web origin.
const API = '/recording-minutes'
const DICT = { title: '录音纪要' }
// Injected by scripts/build-client.mjs from lib/asr-catalog.js. In an old
// bundle without the injected value the section simply stays hidden.
const ASR_CATALOG = (typeof __RM_ASR_CATALOG__ === 'object' && __RM_ASR_CATALOG__) || {
  models: [],
  benchmarks: { columns: [], results: {} },
  defaults: {},
}
const STAGE_ITEMS = [
  { key: 'draft', label: '梳理摘要、章节与关键观点' },
  { key: 'validate', label: '校验结构与证据引用' },
  { key: 'render', label: '排版图文总结' },
  { key: 'done', label: '完成' },
]
const STAGE_INDEX = { queued: -1, draft: 0, validate: 1, repair: 1, render: 2, done: 3 }

let stylesInjected = false
function ensureStyles() {
  if (stylesInjected || typeof document === 'undefined') return
  const id = 'rm-recording-minutes-style'
  if (document.getElementById(id)) {
    stylesInjected = true
    return
  }
  const style = document.createElement('style')
  style.id = id
  style.textContent = typeof __RM_CSS__ === 'string' ? __RM_CSS__ : ''
  document.head.appendChild(style)
  stylesInjected = true
}

function cx(...values) {
  return values.filter(Boolean).join(' ')
}

function captionIsPartial(caption) {
  return caption.partial === true || caption.interim === true || caption.final === false
}

/**
 * What the reader should see. Recognized text is never destroyed: an AI
 * correction and an optional refinement are revisions layered over it.
 */
function captionEffectiveText(caption) {
  if (!caption) return ''
  if (caption.manualEdited === true) return String(caption.text || '')
  const ai = caption.ai && typeof caption.ai.text === 'string' ? caption.ai.text.trim() : ''
  if (ai) return ai
  const refined = typeof caption.refined === 'string' ? caption.refined.trim() : ''
  if (refined) return refined
  return String(caption.text || '')
}

function captionWasCorrected(caption) {
  if (!caption || !caption.ai || typeof caption.ai.text !== 'string') return false
  const shown = captionEffectiveText(caption)
  return caption.ai.changed === true || shown.trim() !== String(caption.text || '').trim()
}

// Never make readers wait for an animation to catch up with the recognizer.
function TypewriterCaption({ caption }) {
  const text = captionEffectiveText(caption)
  if (!captionIsPartial(caption)) return text
  return [
    text,
    h('span', { key: 'typing-caret', className: 'rm-typing-caret', 'aria-hidden': 'true' }),
  ]
}

/**
 * A final caption can be corrected in place. Double-click turns the text into a
 * small textarea; ✓ (or leaving the editor) saves, while ✕/Escape discards the
 * draft. Recognition frames are disabled until the segment is final.
 */
function EditableCaptionText({ caption, disabled = false, disabledReason = '', onSave, edits }) {
  const original = captionEffectiveText(caption)
  const partial = captionIsPartial(caption)
  const canEdit = !disabled && !partial && typeof onSave === 'function'
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState('')
  const areaRef = React.useRef(null)

  React.useEffect(() => {
    if (!editing) return undefined
    const area = areaRef.current
    if (!area) return undefined
    const timer = requestAnimationFrame(() => {
      area.focus()
      const end = area.value.length
      try {
        area.setSelectionRange(end, end)
      } catch {}
    })
    return () => cancelAnimationFrame(timer)
  }, [editing])

  React.useEffect(() => {
    if (!editing) return
    const area = areaRef.current
    if (!area) return
    area.style.height = 'auto'
    area.style.height = `${Math.max(26, Math.min(220, area.scrollHeight))}px`
  }, [editing, draft])

  if (!editing) {
    return h(
      'p',
      {
        className: cx('rm-caption-text', canEdit && 'rm-caption-editable'),
        onDoubleClick: event => {
          if (!canEdit) return
          event.preventDefault()
          if (window.getSelection) {
            try {
              window.getSelection().removeAllRanges()
            } catch {}
          }
          setDraft(original)
          setError('')
          setEditing(true)
        },
        title: partial
          ? '这句话还在识别中，结束后可双击编辑文字'
          : disabled
            ? disabledReason || '当前暂时不能编辑文字'
            : canEdit
              ? '双击编辑这段文字'
              : undefined,
      },
      h(TypewriterCaption, { caption }),
    )
  }

  async function commit() {
    if (saving) return
    const text = draft.replace(/\r\n?/g, '\n').trim()
    if (!text) {
      edits?.markInvalid(`caption:${caption.id}`, new Error('逐字稿内容不能为空'))
      setError('逐字稿内容不能为空')
      return
    }
    if (text === original.trim()) {
      edits?.clearError(`caption:${caption.id}`)
      setEditing(false)
      setError('')
      return
    }
    setSaving(true)
    setError('')
    try {
      await onSave(caption.id, text)
      setEditing(false)
    } catch (failure) {
      setError(failure && failure.message ? failure.message : '保存失败，请重试')
    } finally {
      setSaving(false)
    }
  }

  function cancel() {
    if (saving) return
    edits?.clearError(`caption:${caption.id}`)
    setEditing(false)
    setError('')
    setDraft('')
  }

  return h(
    'div',
    {
      className: 'rm-caption-editor',
      onBlur: event => {
        if (saving) return
        if (event.currentTarget.contains(event.relatedTarget)) return
        void commit()
      },
    },
    h('textarea', {
      ref: areaRef,
      className: 'rm-caption-editor-input',
      value: draft,
      rows: 1,
      maxLength: 20000,
      readOnly: saving,
      'aria-label': '编辑逐字稿文字',
      onChange: event => {
        setError('')
        setDraft(event.target.value)
      },
      onKeyDown: event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          cancel()
        } else if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void commit()
        }
      },
    }),
    h(
      'div',
      { className: 'rm-caption-editor-foot' },
      h(
        'span',
        { className: cx('rm-caption-editor-note', error && 'error'), role: error ? 'alert' : undefined },
        error || (saving ? '正在保存…' : 'Esc 取消 · 点击空白处保存'),
      ),
      h(
        'span',
        { className: 'rm-caption-editor-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'rm-caption-editor-btn cancel',
            title: '取消编辑',
            'aria-label': '取消编辑',
            disabled: saving,
            onMouseDown: event => event.preventDefault(),
            onClick: cancel,
          },
          h(Icon, { name: 'close', size: 14, strokeWidth: 2 }),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-caption-editor-btn save',
            title: '保存修改',
            'aria-label': '保存修改',
            disabled: saving,
            'aria-busy': saving ? 'true' : undefined,
            onMouseDown: event => event.preventDefault(),
            onClick: () => void commit(),
          },
          h(Icon, { name: 'check', size: 14, strokeWidth: 2.2 }),
        ),
      ),
    ),
  )
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function pad2(value) {
  return String(value).padStart(2, '0')
}

function formatClock(ms) {
  const total = Math.max(0, Math.floor((Number(ms) || 0) / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return h > 0 ? `${pad2(h)}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`
}

function safeDate(iso) {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

function formatDateTime(iso) {
  const date = safeDate(iso)
  if (!date) return ''
  const week = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()]
  return `${date.getMonth() + 1}月${date.getDate()}日 周${week} · ${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

function formatShortDate(iso) {
  const date = safeDate(iso)
  if (!date) return ''
  return `${date.getMonth() + 1}月${date.getDate()}日 ${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

function dateParts(iso) {
  const date = safeDate(iso)
  if (!date) return { day: '--', month: '---' }
  return { day: pad2(date.getDate()), month: `${pad2(date.getMonth() + 1)}月` }
}

function basename(path) {
  return String(path || '').split(/[\\/]/).filter(Boolean).pop() || ''
}

function sourceLabel(source) {
  if (source === 'mic') return '麦克风'
  if (source === 'remote') return '系统声音'
  return ''
}

function formatBytes(value) {
  const n = Number(value) || 0
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`
}

function asList(value) {
  return Array.isArray(value) ? value : []
}

async function apiRequest(path, options = {}) {
  const { method = 'GET', body } = options
  let response
  try {
    response = await fetch(API + path, {
      method,
      credentials: 'same-origin',
      headers: body === undefined ? undefined : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new Error('无法连接到录音纪要服务，请确认插件已加载')
  }
  const text = await response.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = text
  }
  if (!response.ok) {
    const message =
      data && typeof data === 'object' && typeof data.error === 'string'
        ? data.error
        : `请求失败（${response.status}）`
    const error = new Error(message)
    error.status = response.status
    error.data = data
    if (data && typeof data === 'object' && data.job) error.job = data.job
    throw error
  }
  return data
}

/** Raw multipart-free upload with byte progress; apiRequest always sends JSON. */
function uploadAudioFile(file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${API}/api/import/audio?name=${encodeURIComponent(file.name || 'audio.wav')}`)
    xhr.withCredentials = true
    xhr.setRequestHeader('content-type', 'application/octet-stream')
    xhr.upload.onprogress = event => {
      if (typeof onProgress === 'function' && event.lengthComputable && event.total > 0) {
        onProgress(Math.max(0, Math.min(1, event.loaded / event.total)))
      }
    }
    xhr.onerror = () => reject(new Error('无法连接到录音纪要服务，请确认插件已加载'))
    xhr.onabort = () => reject(new Error('音频上传已取消'))
    xhr.onload = () => {
      let data = null
      try {
        data = xhr.responseText ? JSON.parse(xhr.responseText) : null
      } catch {
        data = xhr.responseText || null
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        if (typeof onProgress === 'function') onProgress(1)
        resolve(data || {})
        return
      }
      const message =
        data && typeof data === 'object' && typeof data.error === 'string'
          ? data.error
          : `音频上传失败（${xhr.status || '网络错误'}）`
      const error = new Error(message)
      error.status = xhr.status
      error.data = data
      reject(error)
    }
    xhr.send(file)
  })
}

function Icon({ name, size = 18, className, style, strokeWidth = 1.8 }) {
  let children = null
  switch (name) {
    case 'mic':
      children = [
        h('rect', { key: 'a', x: 9, y: 3, width: 6, height: 11, rx: 3 }),
        h('path', { key: 'b', d: 'M5.5 11.5a6.5 6.5 0 0 0 13 0' }),
        h('path', { key: 'c', d: 'M12 18v3M8.5 21h7' }),
      ]
      break
    case 'system':
      children = [
        h('rect', { key: 'a', x: 3, y: 4, width: 18, height: 12, rx: 2 }),
        h('path', { key: 'b', d: 'M8 20h8M12 16v4' }),
        h('path', { key: 'c', d: 'M8 12l2.5-2.5L13 12l3-3' }),
      ]
      break
    case 'pause':
      children = [
        h('rect', { key: 'a', x: 7, y: 5, width: 3.2, height: 14, rx: 0.9, fill: 'currentColor', stroke: 'none' }),
        h('rect', { key: 'b', x: 13.8, y: 5, width: 3.2, height: 14, rx: 0.9, fill: 'currentColor', stroke: 'none' }),
      ]
      break
    case 'play':
      children = [h('path', { key: 'a', d: 'M8 5.5l10 6.5-10 6.5z', fill: 'currentColor', stroke: 'none' })]
      break
    case 'stop':
      children = [h('rect', { key: 'a', x: 7, y: 7, width: 10, height: 10, rx: 1.6, fill: 'currentColor', stroke: 'none' })]
      break
    case 'arrowLeft':
      children = [h('path', { key: 'a', d: 'M14.5 6l-6 6 6 6' })]
      break
    case 'arrowRight':
      children = [h('path', { key: 'a', d: 'M5 12h14M13 6l6 6-6 6' })]
      break
    case 'chevronRight':
      children = [h('path', { key: 'a', d: 'M9 6l6 6-6 6' })]
      break
    case 'chevronDown':
      children = [h('path', { key: 'a', d: 'M6 9l6 6 6-6' })]
      break
    case 'chevronLeft':
      children = [h('path', { key: 'a', d: 'M15 6l-6 6 6 6' })]
      break
    case 'list':
      children = [
        h('path', { key: 'a', d: 'M9 6h11M9 12h11M9 18h11' }),
        h('path', { key: 'b', d: 'M4.5 6h.01M4.5 12h.01M4.5 18h.01' }),
      ]
      break
    case 'plus':
      children = [h('path', { key: 'a', d: 'M12 5v14M5 12h14' })]
      break
    case 'check':
      children = [h('path', { key: 'a', d: 'M5 12.5l4.2 4L19 6.8' })]
      break
    case 'edit':
      children = [
        h('path', { key: 'a', d: 'M4 20l4.4-1 10.7-10.7a2.2 2.2 0 0 0-3.1-3.1L5.3 15.9 4 20z' }),
        h('path', { key: 'b', d: 'M14.4 7.2l2.9 2.9' }),
      ]
      break
    case 'close':
      children = [h('path', { key: 'a', d: 'M6 6l12 12M18 6L6 18' })]
      break
    case 'eyeOff':
      children = [
        h('path', { key: 'a', d: 'M3 3l18 18' }),
        h('path', {
          key: 'b',
          d: 'M10.6 5.2A10.4 10.4 0 0 1 12 5c5.1 0 8.6 4.2 9.8 7a13.4 13.4 0 0 1-3.1 4.3M6.2 6.6A13.2 13.2 0 0 0 2.2 12c1.2 2.8 4.7 7 9.8 7 1.4 0 2.7-.3 3.9-.9M9.8 9.8a3.1 3.1 0 0 0 4.4 4.4',
        }),
      ]
      break
    case 'sparkles':
      children = [
        h('path', { key: 'a', d: 'M11 3l1.5 4.1L17 8.7l-4.5 1.6L11 14.5l-1.5-4.2L5 8.7l4.5-1.6z' }),
        h('path', { key: 'b', d: 'M18.5 14l.8 2.1 2.2.8-2.2.8-.8 2.1-.8-2.1-2.2-.8 2.2-.8z' }),
      ]
      break
    case 'download':
      children = [h('path', { key: 'a', d: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14' })]
      break
    case 'upload':
      children = [h('path', { key: 'a', d: 'M12 16V5M7.5 9L12 4.5 16.5 9M5 20h14' })]
      break
    case 'users':
      children = [
        h('circle', { key: 'a', cx: 9, cy: 8, r: 3 }),
        h('path', { key: 'b', d: 'M3.5 20v-1.2A4.8 4.8 0 0 1 8.3 14h1.4a4.8 4.8 0 0 1 4.8 4.8V20M16 5.2a3 3 0 0 1 0 5.7M17 14.2a4.2 4.2 0 0 1 3.5 4.2V20' }),
      ]
      break
    case 'settings':
      children = [
        h('path', { key: 'a', d: 'M4 7h8M17 7h3M4 17h3M11 17h9' }),
        h('circle', { key: 'b', cx: 14.5, cy: 7, r: 2.2 }),
        h('circle', { key: 'c', cx: 9.5, cy: 17, r: 2.2 }),
      ]
      break
    case 'clock':
      children = [
        h('circle', { key: 'a', cx: 12, cy: 12, r: 8.4 }),
        h('path', { key: 'b', d: 'M12 7.6V12l2.8 1.8' }),
      ]
      break
    case 'shield':
      children = [
        h('path', { key: 'a', d: 'M12 3l7 2.7v5.5c0 4.3-2.7 7.9-7 9.8-4.3-1.9-7-5.5-7-9.8V5.7L12 3z' }),
        h('path', { key: 'b', d: 'M8.7 12l2.2 2.2 4.4-4.5' }),
      ]
      break
    case 'refresh':
      children = [
        h('path', { key: 'a', d: 'M19.5 8.5A8 8 0 1 0 20 15' }),
        h('path', { key: 'b', d: 'M20 4v5h-5' }),
      ]
      break
    case 'trash':
      children = [
        h('path', { key: 'a', d: 'M4.5 7h15M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7' }),
        h('path', { key: 'b', d: 'M10 10.7v5.8M14 10.7v5.8' }),
      ]
      break
    case 'external':
      children = [h('path', { key: 'a', d: 'M13 5h6v6M19 5l-8 8M10 6H5v13h13v-5' })]
      break
    case 'file':
      children = [
        h('path', { key: 'a', d: 'M6 3.5h8l4 4v13H6z' }),
        h('path', { key: 'b', d: 'M14 3.5v4h4M9 12h6M9 15.5h6' }),
      ]
      break
    case 'note':
      children = [
        h('path', { key: 'a', d: 'M5 4.5h14v15H5z' }),
        h('path', { key: 'b', d: 'M9 9h6M9 12.5h6M9 16h3.5' }),
      ]
      break
    case 'alert':
      children = [
        h('path', { key: 'a', d: 'M12 3.8l9 15.5H3z' }),
        h('path', { key: 'b', d: 'M12 9.5v4.2M12 16.4v.3' }),
      ]
      break
    case 'speaker':
      children = [
        h('path', { key: 'a', d: 'M4 9.5v5h4l5 4V5.5l-5 4H4z' }),
        h('path', { key: 'b', d: 'M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' }),
      ]
      break
    case 'wave':
      children = [h('path', { key: 'a', d: 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4' })]
      break
    case 'loading':
      children = [h('path', { key: 'a', d: 'M20 12a8 8 0 1 1-2.4-5.7' })]
      break
    default:
      children = [h('circle', { key: 'a', cx: 12, cy: 12, r: 7 })]
  }
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      focusable: 'false',
      className,
      style: { display: 'block', flex: 'none', ...(style || {}) },
    },
    children,
  )
}

function Waveform({ levelRef, active, paused, bars = 32, className = '' }) {
  const barRefs = React.useRef([])
  const count = Math.max(6, bars)
  React.useEffect(() => {
    let raf = 0
    let alive = true
    let last = 0
    const draw = now => {
      if (!alive) return
      raf = requestAnimationFrame(draw)
      if (now - last < 33) return
      last = now
      const raw = active && !paused && levelRef ? Number(levelRef.current) || 0 : 0
      const amp = Math.pow(Math.max(0, Math.min(1, raw)), 0.72)
      const t = now / 1000
      for (let i = 0; i < barRefs.current.length; i++) {
        const el = barRefs.current[i]
        if (!el) continue
        const center = 1 - Math.abs(i / Math.max(1, count - 1) - 0.5) * 1.25
        const spread = 0.35 + Math.max(0.1, center) * 0.65
        const idle = active
          ? 0.12 + (paused ? 0 : 0.05 * Math.abs(Math.sin(t * 2.2 + i * 0.62)))
          : 0.11
        const motion = paused
          ? 0.04
          : 0.09 * Math.abs(Math.sin(t * 2.4 + i * 0.61 + Math.sin(i * 0.7) * 0.9))
        const voice = amp * spread * (0.68 + 0.32 * Math.abs(Math.sin(t * 8.5 + i * 0.93)))
        const height = Math.max(0.07, Math.min(1, idle + motion + voice))
        el.style.transform = `scaleY(${height.toFixed(3)})`
      }
    }
    raf = requestAnimationFrame(draw)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
    }
  }, [active, paused, levelRef, count])
  return h(
    'div',
    {
      className: cx('rm-wave', active && 'active', paused && 'paused', className),
      'aria-hidden': true,
    },
    Array.from({ length: count }, (_, index) =>
      h('span', {
        key: index,
        className: 'rm-wave-bar',
        ref: el => {
          barRefs.current[index] = el
        },
      }),
    ),
  )
}

/* ---------- Browser PCM capture: mic + optional system-audio sidecar ---------- */

function createResampler(inputRate, outputRate = 16000) {
  const ratio = inputRate / outputRate
  let tail = new Float32Array(0)
  let phase = 0
  return {
    reset() {
      tail = new Float32Array(0)
      phase = 0
    },
    process(input) {
      if (!input || input.length === 0) return new Int16Array(0)
      if (ratio === 1) {
        const out = new Int16Array(input.length)
        for (let i = 0; i < input.length; i++) {
          const value = Math.max(-1, Math.min(1, input[i]))
          out[i] = Math.round(value * (value < 0 ? 32768 : 32767))
        }
        return out
      }
      const data = new Float32Array(tail.length + input.length)
      data.set(tail)
      data.set(input, tail.length)
      const positions = []
      let pos = phase
      while (pos + 1 < data.length) {
        positions.push(pos)
        pos += ratio
      }
      const output = new Int16Array(positions.length)
      for (let i = 0; i < positions.length; i++) {
        const at = positions[i]
        const index = Math.floor(at)
        const frac = at - index
        let sample = data[index] * (1 - frac) + data[index + 1] * frac
        if (sample > 1) sample = 1
        else if (sample < -1) sample = -1
        output[i] = sample < 0 ? Math.round(sample * 32768) : Math.round(sample * 32767)
      }
      const nextPos = phase + positions.length * ratio
      const keepFrom = Math.max(0, Math.min(Math.floor(nextPos), data.length - 1))
      phase = nextPos - keepFrom
      tail = data.slice(keepFrom)
      return output
    },
  }
}

function rmsLevelFloat(samples) {
  if (!samples || samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i]
  const rms = Math.sqrt(sum / samples.length)
  const db = 20 * Math.log10(rms + 1e-7)
  return Math.max(0, Math.min(1, (db + 55) / 45))
}

function rmsAmplitude(samples) {
  if (!samples || samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i]
  return Math.sqrt(sum / samples.length)
}

function rmsLevelInt16(samples) {
  if (!samples || samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) {
    const value = samples[i] / 32768
    sum += value * value
  }
  const rms = Math.sqrt(sum / samples.length)
  const db = 20 * Math.log10(rms + 1e-7)
  return Math.max(0, Math.min(1, (db + 55) / 45))
}

function mediaErrorMessage(error) {
  const name = error && error.name
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return '麦克风权限未开启。请在系统设置中允许 DeepSeek Harness 使用麦克风后重试'
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return '没有找到可用的麦克风设备'
  if (name === 'NotReadableError' || name === 'TrackStartError') return '麦克风正被其他程序占用，暂时无法使用'
  return '无法打开麦克风，请检查系统录音权限后重试'
}

function openSocket(url, label) {
  return new Promise((resolve, reject) => {
    let socket
    try {
      socket = new WebSocket(url)
    } catch {
      reject(new Error(`${label}连接失败`))
      return
    }
    let settled = false
    const timer = setTimeout(() => {
      if (settled) return
      settled = true
      try {
        socket.close()
      } catch {}
      reject(new Error(`${label}连接超时，请稍后重试`))
    }, 6000)
    socket.onopen = () => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(socket)
    }
    socket.onerror = () => {}
    socket.onclose = () => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      reject(new Error(`${label}连接失败，请稍后重试`))
    }
  })
}

function createCaptureController({ onFatal, onNotice, onSourcesChange, getSettings, onCaption, onEnded } = {}) {
  const state = { active: false, paused: false, stopping: false }
  const queue = createAudioPump()
  let epoch = 0, barrier = 0, pendingDrain = null
  let lastMic = 0, lastRemote = 0, lastStats = 0
  const warnings = new Set()
  let stream = null
  let audioCtx = null
  let sourceNode = null
  let micFilterNode = null
  let processorNode = null
  let sinkNode = null
  let resampler = null
  let ingestSocket = null
  let remoteSocket = null
  let pumpTimer = null
  let options = { mic: true, systemAudio: false }
  let layoutRemote = false
  let micEnabled = false
  let remoteEnabled = false
  let startedServer = false
  let stoppingPromise = null
  let level = 0
  let micLevel = 0
  let remoteLevel = 0
  let audioSettings = { micProcessing: 'clean', micDeviceId: '' }
  let useFarField = false
  let farFieldBoost = 1

  function updateLevel() {
    level = Math.max(micLevel, remoteLevel)
  }

  function publishSources() {
    if (onSourcesChange) onSourcesChange({ mic: micEnabled, systemAudio: remoteEnabled })
  }

  function resetBuffers() {
    queue.clear()
    if (resampler) resampler.reset()
    micLevel = 0
    remoteLevel = 0
    level = 0
    lastMic = lastRemote = Date.now()
    warnings.clear()
    syncWorklet()
  }

  function clearPump() {
    if (pumpTimer) clearInterval(pumpTimer)
    pumpTimer = null
  }

  function closeSocket(socket) {
    if (!socket) return
    socket.onopen = null
    socket.onmessage = null
    socket.onerror = null
    socket.onclose = null
    try {
      socket.close()
    } catch {}
  }

  function closeRemoteSocket() {
    const socket = remoteSocket
    remoteSocket = null
    closeSocket(socket)
  }

  function closeSockets() {
    const sockets = [ingestSocket, remoteSocket]
    ingestSocket = null
    remoteSocket = null
    for (const socket of sockets) {
      if (!socket) continue
      closeSocket(socket)
    }
  }

  function releaseAudio() {
    clearPump()
    if (processorNode) {
      if (processorNode.port) {
        processorNode.port.onmessage = null
        processorNode.port.close()
      }
      try {
        processorNode.onaudioprocess = null
      } catch {}
      try {
        processorNode.disconnect()
      } catch {}
      processorNode = null
    }
    micFilterNode?.disconnect()
    micFilterNode = null
    if (sourceNode) {
      try {
        sourceNode.disconnect()
      } catch {}
      sourceNode = null
    }
    if (sinkNode) {
      try {
        sinkNode.disconnect()
      } catch {}
      sinkNode = null
    }
    if (stream) {
      for (const track of stream.getTracks()) {
        try {
          track.stop()
        } catch {}
      }
      stream = null
    }
    if (audioCtx) {
      try {
        audioCtx.onstatechange = null
      } catch {}
      const closing = audioCtx
      audioCtx = null
      closing.close().catch(() => {})
    }
    resampler = null
    resetBuffers()
  }

  function sendControl(message) {
    if (ingestSocket?.readyState !== 1) return false
    try {
      ingestSocket.send(JSON.stringify(message))
      return true
    } catch { return false }
  }

  function warn(reason) {
    if (warnings.has(reason)) return
    warnings.add(reason)
    sendControl({ type: 'issue', reason })
    showRecordingAlert({ at: Date.now(), reason })
  }

  function fail(reason) {
    if (!state.active || state.stopping) return
    state.active = false
    state.failure = reason
    clearPump()
    showRecordingAlert({ at: Date.now(), reason, ended: true })
    onFatal?.(recordingMessage(reason))
  }

  function sendFrame() {
    if (!state.active || state.paused || state.stopping) return
    try {
      queue.drain(ingestSocket, layoutRemote, micEnabled, remoteEnabled)
      if (queue.queued() > 16000 * 2) warn('backpressure')
      else warnings.delete('backpressure')
      if (queue.queued() > 16000 * 30) fail('backpressure')
    } catch { fail('disconnected') }
  }

  function sendStats() {
    lastStats = Date.now()
    sendControl({ type: 'stats', ...queue.stats(), dropped: 0, reconnects: 0,
      state: audioCtx?.state || 'system', hidden: document.hidden, focused: document.hasFocus(),
      rate: audioCtx?.sampleRate, peak: micLevel, remotePeak: remoteLevel, mic: micEnabled })
  }

  function flushAudio() {
    if (ingestSocket?.readyState !== 1) return Promise.resolve(false)
    try { queue.drain(ingestSocket, layoutRemote, micEnabled, remoteEnabled, true) }
    catch { return Promise.resolve(false) }
    sendStats()
    pendingDrain?.done(false)
    return new Promise(resolve => {
      const id = ++barrier
      const done = ok => {
        clearTimeout(timer)
        if (pendingDrain?.id === id) pendingDrain = null
        resolve(ok)
      }
      const timer = setTimeout(() => done(false), 1800)
      pendingDrain = { id, done }
      if (!sendControl({ type: 'drain', id })) done(false)
    })
  }

  function checkInputs() {
    if (!state.active || state.paused || state.stopping) return
    sendFrame()
    const now = Date.now()
    if (micEnabled && now - lastMic >= 6000) {
      warn('mic-stalled')
      if (audioCtx && audioCtx.state !== 'running') audioCtx.resume().catch(() => {})
    }
    if (remoteEnabled && now - lastRemote >= 10000) warn('remote-stalled')
    if (now - lastStats >= 30000) sendStats()
  }

  function startPump() {
    clearPump()
    pumpTimer = setInterval(checkInputs, 1000)
  }

  async function waitForRemote(initialState) {
    if (initialState.remoteAudio && initialState.remoteAudio.status === 'ready' && initialState.remoteAudioPort)
      return initialState
    for (let attempt = 0; attempt < 72; attempt++) {
      await sleep(250)
      let snapshot
      try {
        snapshot = await apiRequest('/api/overview')
      } catch {
        continue
      }
      const incoming = snapshot.state || {}
      if (incoming.status !== 'recording' || incoming.startedAt !== state.startedAt) throw new Error('录音已切换或停止，请重试')
      const remote = incoming.remoteAudio || {}
      if (remote.status === 'ready' && incoming.remoteAudioPort && incoming.remoteAudioToken) return incoming
      if (remote.status === 'failed' || remote.status === 'error') {
        const reason = remote.reason ? `：${String(remote.reason).slice(0, 160)}` : ''
        throw new Error(`系统声音录制未能启动${reason}。可关闭“系统声音”，改用麦克风录音`)
      }
    }
    throw new Error('系统声音没有就绪。请检查系统录音权限，或关闭“系统声音”后重试')
  }

  function syncWorklet() {
    epoch++
    processorNode?.port?.postMessage(state.active && micEnabled && !state.paused ? epoch : 0)
  }

  async function ensureAudioContext() {
    if (audioCtx && processorNode) return
    const Ctor = window.AudioContext || window.webkitAudioContext
    if (!Ctor) throw new Error('当前环境不支持音频采集')
    // Prefer the browser's band-limited device-rate conversion to 16 kHz.
    try { audioCtx = new Ctor({ sampleRate: 16000 }) } catch { audioCtx = new Ctor() }
    const ctx = audioCtx
    resampler = createResampler(audioCtx.sampleRate, 16000)
    if (ctx.audioWorklet && window.AudioWorkletNode) {
      try {
        await ctx.audioWorklet.addModule(`${API}/capture-worklet.js`)
        if (ctx !== audioCtx) return
        processorNode = new window.AudioWorkletNode(ctx, 'rm-meeting-input', { channelCount: 1, channelCountMode: 'explicit' })
        processorNode.port.onmessage = ({ data }) => {
          if (data.epoch === epoch) receiveMic(data.samples)
        }
        processorNode.onprocessorerror = () => { if (ctx === audioCtx) micLost() }
        syncWorklet()
      } catch { /* Older webviews may not allow loading audio modules. */ }
    }
    if (ctx !== audioCtx) return
    if (!processorNode) {
      processorNode = audioCtx.createScriptProcessor(1024, 1, 1)
      processorNode.onaudioprocess = event => receiveMic(event.inputBuffer.getChannelData(0))
    }
    if (audioCtx.createBiquadFilter) {
      // A gentle low cut removes desk rumble and air-conditioning hum that the
      // detector would otherwise treat as voice energy at far-field thresholds.
      micFilterNode = audioCtx.createBiquadFilter()
      micFilterNode.type = 'highpass'
      micFilterNode.frequency.value = 85
      micFilterNode.Q.value = 0.7
      micFilterNode.connect(processorNode)
    }
    sinkNode = audioCtx.createGain()
    sinkNode.gain.value = 0
    function receiveMic(raw) {
      if (!state.active || state.paused || state.stopping || !micEnabled || stream?.getAudioTracks()[0]?.muted) return
      if (!raw || raw.length === 0) return
      lastMic = Date.now()
      warnings.delete('mic-stalled')
      const copy = useFarField && !processorNode.port ? raw.slice() : raw
      if (useFarField) {
        // Browser AGC stops at its own floor. An additional slow RMS leveller
        // lifts quiet, distant speech into the recognizer's useful range while
        // staying gentle on loud/near speech, then a soft limiter prevents clips.
        const rms = rmsAmplitude(copy)
        if (rms >= 0.00025) {
          // Aim slightly above what the browser's own AGC typically delivers so
          // "distant voice" mode is actually an improvement instead of a quieter
          // signal. Keep the boost through short pauses so the next word is not
          // swallowed while the leveller ramps up again.
          const want = Math.max(0.7, Math.min(10, 0.1 / Math.max(rms, 0.0003)))
          // Rise gently over quiet speech, but drop immediately when a near
          // voice or the first loud syllable arrives. A slow release here would
          // over-amplify the onset into hard clipping.
          const rise = 1 - 0.86 ** (copy.length / ctx.sampleRate / 0.085)
          farFieldBoost = want < farFieldBoost ? want : farFieldBoost + (want - farFieldBoost) * rise
          for (let i = 0; i < copy.length; i++) {
            const v = copy[i] * farFieldBoost
            const a = Math.abs(v)
            copy[i] = a > 0.86 ? Math.sign(v) * (0.86 + 0.14 * Math.tanh((a - 0.86) / 0.14)) : v
          }
        }
      }
      micLevel = rmsLevelFloat(copy)
      updateLevel()
      queue.mic.push(resampler.process(copy))
      sendFrame()
    }
    processorNode.connect(sinkNode)
    sinkNode.connect(audioCtx.destination)
  }

  function micLost() {
    if (!state.active || !micEnabled || state.stopping) return
    if (!remoteEnabled) return fail('input-ended')
    warn('mic-ended')
    void setMic(false).catch(() => fail('disconnected'))
  }

  async function attachMic() {
    if (!stream) throw new Error('麦克风尚未开启')
    await ensureAudioContext()
    if (!audioCtx || !stream || !state.active) throw new Error('录音已结束')
    const track = stream.getAudioTracks()[0]
    if (!track || track.readyState === 'ended') throw new Error('麦克风连接已断开')
    track.onended = () => { if (stream?.getAudioTracks()[0] === track) micLost() }
    if (audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume()
      } catch {}
    }
    if (sourceNode) {
      try {
        sourceNode.disconnect()
      } catch {}
      sourceNode = null
    }
    sourceNode = audioCtx.createMediaStreamSource(stream)
    sourceNode.connect(micFilterNode || processorNode)
    lastMic = Date.now()
    warnings.delete('mic-ended')
  }

  async function openMicrophone() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function')
      throw new Error('当前环境无法访问麦克风，请改用系统声音录音')
    const mode = audioSettings.micProcessing
    const audio =
      mode === 'raw'
        ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 }
        : mode === 'call'
          ? { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }
          : { echoCancellation: true, noiseSuppression: false, autoGainControl: true, channelCount: 1 }
    if (audioSettings.micDeviceId) audio.deviceId = { exact: audioSettings.micDeviceId }
    try {
      return await navigator.mediaDevices.getUserMedia({ audio })
    } catch (error) {
      if (audio.deviceId && (error.name === 'OverconstrainedError' || error.name === 'NotFoundError')) {
        delete audio.deviceId
        try {
          const fallback = await navigator.mediaDevices.getUserMedia({ audio })
          if (onNotice) onNotice('所选麦克风暂不可用，已改用系统默认麦克风')
          return fallback
        } catch (retryError) {
          throw new Error(mediaErrorMessage(retryError))
        }
      }
      throw new Error(mediaErrorMessage(error))
    }
  }

  async function attachRemote(snapshot) {
    if (!snapshot || !snapshot.remoteAudioPort || !snapshot.remoteAudioToken)
      throw new Error('系统声音通道尚未就绪')
    const url = `ws://127.0.0.1:${snapshot.remoteAudioPort}/audio?token=${encodeURIComponent(snapshot.remoteAudioToken)}`
    const socket = await openSocket(url, '系统声音流')
    if (state.stopping || !startedServer) { closeSocket(socket); throw new Error('录音已结束') }
    lastRemote = Date.now()
    warnings.delete('remote-ended')
    socket.binaryType = 'arraybuffer'
    socket.onmessage = event => {
      if (!state.active || state.paused || state.stopping || !remoteEnabled) return
      if (!(event.data instanceof ArrayBuffer)) return
      if (event.data.byteLength % 2 !== 0) return
      const pcm = new Int16Array(event.data)
      if (!pcm.length) return
      lastRemote = Date.now()
      warnings.delete('remote-stalled')
      remoteLevel = rmsLevelInt16(pcm)
      updateLevel()
      queue.remote.push(pcm)
      sendFrame()
    }
    socket.onclose = () => {
      if (remoteSocket !== socket) return
      remoteSocket = null
      if (!state.active || state.stopping) return
      remoteEnabled = false
      remoteLevel = 0
      updateLevel()
      publishSources()
      if (micEnabled) {
        warn('remote-ended')
      } else {
        fail('input-ended')
      }
    }
    remoteSocket = socket
    return socket
  }

  async function start(nextOptions, currentState) {
    const mic = nextOptions.mic !== false
    const systemAudio = nextOptions.systemAudio === true
    const prefs = typeof getSettings === 'function' ? getSettings() || {} : {}
    audioSettings = {
      micProcessing: prefs.micProcessing === 'raw' || prefs.micProcessing === 'call' ? prefs.micProcessing : 'clean',
      micDeviceId: typeof prefs.micDeviceId === 'string' ? prefs.micDeviceId : '',
      farField: prefs.farField !== false,
    }
    useFarField = audioSettings.farField && audioSettings.micProcessing !== 'raw'
    farFieldBoost = 1
    if (!mic && !systemAudio) throw new Error('请至少打开“系统声音”或“麦克风”中的一项')
    if (!currentState || !currentState.models || currentState.models.core !== true)
      throw new Error('首次使用前，请先下载本地语音识别模型')
    if (systemAudio && (!currentState.support || currentState.support.systemAudio !== true))
      throw new Error('当前设备暂不支持系统声音录制，请关闭“系统声音”后重试')
    // Once the engine locks its stereo layout on the first frame, keep that
    // layout for the rest of the meeting even when the user toggles one source
    // off and later on again. The disabled channel is simply filled with zeros.
    layoutRemote = !!(currentState.support && currentState.support.systemAudio === true)
    options = { mic, systemAudio }
    state.active = false
    state.paused = false
    state.stopping = false
    startedServer = false
    stoppingPromise = null
    micEnabled = false
    remoteEnabled = false
    if (mic) {
      stream = await openMicrophone()
    }
    micEnabled = mic
    remoteEnabled = systemAudio
    try {
      const started = await apiRequest('/api/start', {
        method: 'POST',
        body: { mic, systemAudio },
      })
      startedServer = true
      let snapshot = started.state || {}
      state.startedAt = snapshot.startedAt
      state.dir = snapshot.dir
      if (systemAudio) {
        snapshot = await waitForRemote(snapshot)
        await attachRemote(snapshot)
      }
      const engineInfo = await apiRequest('/token')
      const tracks = layoutRemote ? 'mic,remote' : 'mic'
      const wsUrl = `ws://127.0.0.1:${engineInfo.port}/ingest?tracks=${tracks}&startedAt=${state.startedAt}&token=${encodeURIComponent(engineInfo.token)}`
      ingestSocket = await openSocket(wsUrl, '实时转写服务')
      ingestSocket.binaryType = 'arraybuffer'
      ingestSocket.onclose = () => fail('disconnected')
      ingestSocket.onmessage = event => {
        if (typeof event.data !== 'string') return
        let message
        try { message = JSON.parse(event.data) } catch { return }
        if (message.type === 'drained' && pendingDrain && pendingDrain.id === message.id) {
          pendingDrain.done(message.samples === Math.round(queue.stats().sent * 16000))
        } else if (message.type === 'caption') {
          onCaption?.(message.caption, state.dir)
        } else if (message.type === 'recording-event') {
          showRecordingAlert(message.event)
        } else if (message.type === 'status' && message.dir === state.dir) {
          if (message.status === 'idle') endedByEngine()
          else if (message.paused === true) pause()
          else if (message.paused === false) resume()
        }
      }
      if (systemAudio && remoteSocket?.readyState !== 1) throw new Error('系统声音在启动期间断开，请重试')
      state.active = true
      state.paused = false
      resetBuffers()
      if (mic) await attachMic()
      if (!state.active || ingestSocket?.readyState !== 1) throw new Error('录音在启动期间已中断')
      startPump()
      publishSources()
      return { state: snapshot }
    } catch (error) {
      clearPump()
      closeSockets()
      releaseAudio()
      state.active = false
      state.paused = false
      micEnabled = false
      remoteEnabled = false
      publishSources()
      if (startedServer) {
        try {
          await apiRequest('/api/stop', { method: 'POST', body: { startedAt: state.startedAt, reason: 'setup-failed' } })
        } catch {}
        startedServer = false
      }
      throw error
    }
  }

  async function setMic(enabled) {
    if (!state.active) throw new Error('录音尚未开始，请返回列表后重新进入')
    if (enabled === micEnabled) return
    if (!enabled) {
      if (!remoteEnabled) throw new Error('请至少保留“系统声音”或“麦克风”中的一项')
      if (!state.paused) queue.drain(ingestSocket, layoutRemote, micEnabled, remoteEnabled, true)
      micEnabled = false
      syncWorklet()
      if (stream) {
        for (const track of stream.getTracks()) {
          try {
            track.stop()
          } catch {}
        }
        stream = null
      }
      if (sourceNode) {
        try {
          sourceNode.disconnect()
        } catch {}
        sourceNode = null
      }
      queue.mic.clear()
      micLevel = 0
      updateLevel()
      publishSources()
      return
    }
    // Create/resume the audio graph while the click still counts as user
    // activation. This matters when the meeting started with system audio only.
    await ensureAudioContext()
    if (!audioCtx || !state.active) throw new Error('录音已结束')
    if (audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume()
      } catch {}
    }
    const opened = await openMicrophone()
    if (!state.active) {
      for (const track of opened.getTracks()) {
        try {
          track.stop()
        } catch {}
      }
      throw new Error('录音已结束')
    }
    stream = opened
    if (resampler) resampler.reset()
    queue.mic.clear()
    try { await attachMic() } catch (error) {
      for (const track of opened.getTracks()) track.stop()
      if (stream === opened) stream = null
      throw error
    }
    micEnabled = true
    syncWorklet()
    publishSources()
  }

  async function setSystemAudio(enabled) {
    if (!state.active) throw new Error('录音尚未开始，请返回列表后重新进入')
    if (!layoutRemote) throw new Error('当前设备暂不支持系统声音录制，请继续使用麦克风')
    if (enabled === remoteEnabled) return
    if (!enabled) {
      if (!micEnabled) throw new Error('请至少保留“系统声音”或“麦克风”中的一项')
      if (!state.paused) queue.drain(ingestSocket, layoutRemote, micEnabled, remoteEnabled, true)
      remoteEnabled = false
      closeRemoteSocket()
      queue.remote.clear()
      remoteLevel = 0
      updateLevel()
      publishSources()
      try {
        await apiRequest('/api/system-audio', { method: 'POST', body: { enabled: false } })
      } catch {}
      return
    }
    remoteEnabled = true
    publishSources()
    try {
      const response = await apiRequest('/api/system-audio', { method: 'POST', body: { enabled: true } })
      const snapshot = await waitForRemote((response && response.state) || {})
      if (!state.active) throw new Error('录音已结束')
      await attachRemote(snapshot)
    } catch (error) {
      remoteEnabled = false
      closeRemoteSocket()
      queue.remote.clear()
      remoteLevel = 0
      updateLevel()
      publishSources()
      try {
        await apiRequest('/api/system-audio', { method: 'POST', body: { enabled: false } })
      } catch {}
      throw error
    }
  }

  function pause() {
    if (!state.active || state.paused) return
    state.paused = true
    clearPump()
    resetBuffers()
  }

  async function requestPause() {
    if (!state.active || state.paused || state.stopping) return
    state.paused = true
    syncWorklet()
    clearPump()
    try {
      if (!await flushAudio()) warn('backpressure')
      resetBuffers()
      return await apiRequest('/api/pause', { method: 'POST' })
    } catch (error) {
      resume()
      throw error
    }
  }

  function resume() {
    if (!state.active || !state.paused) return
    state.paused = false
    resetBuffers()
    startPump()
  }

  function endedByEngine() {
    if (!state.active || state.stopping) return
    startedServer = false
    state.active = false
    micEnabled = remoteEnabled = false
    closeSockets()
    releaseAudio()
    publishSources()
    onEnded?.()
  }

  async function stop() {
    if (stoppingPromise) return stoppingPromise
    state.active = false
    state.stopping = true
    state.paused = false
    level = 0
    clearPump()
    const draining = startedServer && ingestSocket ? flushAudio() : null
    micEnabled = remoteEnabled = false
    publishSources()
    closeRemoteSocket()
    releaseAudio()
    stoppingPromise = (async () => {
      let result = null
      let caught = null
      if (draining && !await draining && !state.failure) state.failure = 'backpressure'
      closeSockets()
      if (startedServer) {
        try {
          result = await apiRequest('/api/stop', { method: 'POST', body: { startedAt: state.startedAt, reason: state.failure } })
          const event = result?.state?.recordingEvent
          if (event?.ended) state.failure = event.reason
          if (state.failure) showRecordingAlert(event?.ended ? event : { reason: state.failure, ended: true, at: Date.now() })
          startedServer = false
        } catch (error) {
          caught = error
        }
      }
      state.stopping = false
      stoppingPromise = null
      if (caught) throw caught
      return result
    })()
    return stoppingPromise
  }

  async function dispose() {
    if (startedServer || state.active) return stop()
    closeSockets()
    releaseAudio()
  }

  return {
    state,
    get level() {
      return level
    },
    get sources() {
      return { mic: micEnabled, systemAudio: remoteEnabled }
    },
    get issue() {
      if (state.paused || !state.active) return null
      return ['backpressure', 'mic-stalled', 'remote-stalled'].find(reason => warnings.has(reason)) || null
    },
    start,
    setMic,
    setSystemAudio,
    pause,
    requestPause,
    endedByEngine,
    resume,
    stop,
    dispose,
  }
}

/* ---------- AI summary workspace ---------- */

function JobProgress({ job }) {
  const index = Object.prototype.hasOwnProperty.call(STAGE_INDEX, job.stage) ? STAGE_INDEX[job.stage] : -1
  const isDone = job.stage === 'done'
  return h(
    React.Fragment,
    null,
    h('div', { className: 'rm-gen-mark' }, h(Icon, { name: 'sparkles', size: 13 }), 'AI 会议纪要'),
    h('h3', { className: 'rm-job-title' }, isDone ? '会议纪要已整理完成' : '正在整理会议纪要…'),
    h(
      'p',
      { className: 'rm-job-stage' },
      job.message || '这一步可能需要一两分钟。生成在后台继续，你可以自由切换标签或返回列表。',
    ),
    h(
      'div',
      { className: 'rm-info-box', style: { marginTop: 0, marginBottom: 16 } },
      '生成期间，录音转写、原始逐字稿和人工笔记仍然可以继续使用。',
    ),
    h(
      'ul',
      { className: 'rm-stages' },
      STAGE_ITEMS.map((stage, i) => {
        const done = isDone || i < index
        const current = !isDone && i === index
        return h(
          'li',
          { key: stage.key, className: cx('rm-stage', done && 'done', current && 'current') },
          h(
            'span',
            { className: 'rm-stage-dot' },
            done ? h(Icon, { name: 'check', size: 10, strokeWidth: 2.4 }) : current ? h('span', { style: { width: 5, height: 5, borderRadius: '50%', background: 'currentColor', display: 'block' } }) : null,
          ),
          stage.label,
        )
      }),
    ),
    h(
      'span',
      { className: 'rm-gen-status-pill' },
      h(Icon, { name: 'loading', size: 13, className: 'rm-spin' }),
      isDone ? '整理完成' : '生成中',
    ),
  )
}

function SummaryPanel({ detail, id, routes, settings, onRefresh, pushNotice }) {
  const [showOptions, setShowOptions] = React.useState(false)
  const defaults = settings || {}
  const [model, setModel] = React.useState(defaults.minutesModel || 'auto')
  const [effort, setEffort] = React.useState(defaults.minutesEffort || 'auto')
  const [instructions, setInstructions] = React.useState(defaults.minutesPrompt || '')
  const [starting, setStarting] = React.useState(false)
  const job = detail.job || null
  const generating = !!(job && job.status === 'running')
  const hasSummary = detail.hasSummary === true
  const latestError = job && job.status === 'error' ? String(job.error || '生成没有完成，请稍后重试') : ''
  const canGenerate = (Number(detail.captionCount) || 0) > 0 || String(detail.notes || '').trim().length > 0
  const modelChoices = asList(routes)
    .filter(route => route && route.provider && route.model)
    .map(route => ({
      value: `${route.provider}|${route.model}`,
      label: `${route.name || route.model} · ${route.provider}`,
    }))
  const summaryUrl = `${API}/api/meetings/${encodeURIComponent(id)}/summary.html?v=${encodeURIComponent(String(detail.summaryUpdatedAt || ''))}`
  // The desktop shell denies new dsh-app:// windows; this absolute http(s)
  // link is signed by the host and is forwarded to the system browser.
  const summaryOpenUrl = detail.summaryOpenUrl || summaryUrl
  const stamp = detail.summaryUpdatedAt ? formatShortDate(new Date(detail.summaryUpdatedAt).toISOString()) : ''

  React.useEffect(() => {
    if (generating) setShowOptions(false)
  }, [generating])

  async function handleGenerate() {
    if (!canGenerate || starting || generating) return
    setStarting(true)
    try {
      await apiRequest('/api/generate', {
        method: 'POST',
        body: {
          id,
          model: model || 'auto',
          effort: effort || 'auto',
          instructions: instructions.trim(),
        },
      })
      setShowOptions(false)
      await onRefresh()
    } catch (error) {
      pushNotice(error.message || '无法开始生成纪要', 'error', {
        label: '刷新状态',
        onClick: () => {
          onRefresh().catch(() => {})
        },
      })
      await onRefresh().catch(() => {})
    } finally {
      setStarting(false)
    }
  }

  if (generating) {
    return h(
      'div',
      { className: 'rm-summary-panel' },
      h('div', { className: 'rm-gen-shell rm-job' }, h(JobProgress, { job })),
    )
  }

  if (hasSummary && !showOptions) {
    return h(
      'div',
      { className: 'rm-summary-panel' },
      h(
        'div',
        { className: 'rm-summary-bar' },
        h(
          'span',
          { className: 'rm-summary-bar-title' },
          h(Icon, { name: 'sparkles', size: 13 }),
          stamp ? `AI 图文总结已生成 · ${stamp}` : 'AI 图文总结已生成',
        ),
        h(
          'span',
          { className: 'rm-summary-bar-actions' },
          h(
            'button',
            { type: 'button', className: 'rm-btn ghost small', onClick: () => setShowOptions(true) },
            h(Icon, { name: 'refresh', size: 14 }),
            '重新生成',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'rm-btn ghost small',
              onClick: () => window.open(summaryOpenUrl, '_blank', 'noopener,noreferrer'),
            },
            h(Icon, { name: 'external', size: 14 }),
            '新窗口',
          ),
        ),
      ),
      latestError
        ? h(
            'div',
            { style: { padding: '10px 14px 0' } },
            h(
              'div',
              { className: 'rm-error-box', style: { marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 } },
              h('span', null, `最近一次重新生成未完成：${latestError}`),
              h(
                'button',
                { type: 'button', className: 'rm-btn ghost small', onClick: () => setShowOptions(true) },
                '重试',
              ),
            ),
          )
        : null,
      h(
        'div',
        { className: 'rm-summary-frame-wrap' },
        h('iframe', {
          key: String(detail.summaryUpdatedAt || 'summary'),
          className: 'rm-summary-iframe',
          title: 'AI 图文会议纪要',
          src: summaryUrl,
          sandbox: 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads',
        }),
      ),
    )
  }

  return h(
    'div',
    { className: 'rm-summary-panel' },
    h(
      'div',
      { className: 'rm-gen-shell' },
      h(
        'div',
        { className: 'rm-gen-card' },
        h('div', { className: 'rm-gen-mark' }, h(Icon, { name: 'sparkles', size: 13 }), 'AI 会议纪要'),
        h(
          'h3',
          { className: 'rm-gen-title' },
          hasSummary ? '重新整理会议纪要' : '生成 AI 图文总结',
        ),
        h(
          'p',
          { className: 'rm-gen-desc' },
          '基于逐字稿与人工笔记，整理核心结论、章节脉络、关键观点与后续行动，输出可离线打开的图文总结，并保留可追溯的原文依据。',
        ),
        latestError
          ? h('div', { className: 'rm-error-box', style: { marginTop: 0, marginBottom: 14 } }, `上一次生成未完成：${latestError}`)
          : null,
        !canGenerate
          ? h(
              'div',
              { className: 'rm-info-box', style: { marginTop: 0 } },
              '还缺少可整理的内容。请先录制一段会议，在“笔记”里写下要点，或手动编辑“录音纪要”后再生成。',
            )
          : null,
        h(
          'div',
          { className: 'rm-field' },
          h('label', { htmlFor: 'rm-summary-model' }, '模型', h('small', null, '来自 DSH 已配置的模型')),
          h(
            'select',
            {
              id: 'rm-summary-model',
              className: 'rm-select',
              value: model,
              onChange: event => setModel(event.target.value),
            },
            h('option', { value: 'auto' }, '自动选择可用模型'),
            modelChoices.map(choice => h('option', { key: choice.value, value: choice.value }, choice.label)),
          ),
        ),
        h(
          'div',
          { className: 'rm-field-row' },
          h(
            'div',
            { className: 'rm-field' },
            h('label', { htmlFor: 'rm-summary-effort' }, '整理强度'),
            h(
              'select',
              {
                id: 'rm-summary-effort',
                className: 'rm-select',
                value: effort,
                onChange: event => setEffort(event.target.value),
              },
              h('option', { value: 'auto' }, '自动（推荐）'),
              h('option', { value: 'low' }, '快速'),
              h('option', { value: 'medium' }, '均衡'),
              h('option', { value: 'high' }, '深入'),
            ),
          ),
          h(
            'div',
            { className: 'rm-field' },
            h('label', null, '当前素材'),
            h(
              'div',
              { className: 'rm-select', style: { display: 'flex', alignItems: 'center', cursor: 'default' } },
              `${Number(detail.captionCount) || 0} 段逐字稿 · ${String(detail.notes || '').trim() ? '含人工笔记' : '不含笔记'}`,
            ),
          ),
        ),
        h(
          'div',
          { className: 'rm-field' },
          h('label', { htmlFor: 'rm-summary-instructions' }, '补充要求', h('small', null, '可选')),
          h('textarea', {
            id: 'rm-summary-instructions',
            className: 'rm-textarea',
            value: instructions,
            maxLength: 8000,
            onChange: event => setInstructions(event.target.value),
            placeholder: '例如：突出待办与负责人；用更正式的语气；补充风险与下一步。默认已带入全局设置中的提示词，可在此临时修改。',
          }),
        ),
        h(
          'div',
          { className: 'rm-gen-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'rm-btn accent',
              disabled: !canGenerate || starting || generating,
              onClick: handleGenerate,
            },
            starting
              ? h(Icon, { name: 'loading', size: 15, className: 'rm-spin' })
              : h(Icon, { name: 'sparkles', size: 15 }),
            starting ? '正在开始…' : hasSummary ? '重新生成图文总结' : '生成图文总结',
          ),
          hasSummary
            ? h(
                'button',
                { type: 'button', className: 'rm-btn ghost', onClick: () => setShowOptions(false) },
                '取消，保留当前纪要',
              )
            : null,
        ),
        h(
          'p',
          { className: 'rm-gen-note' },
          '纪要由 AI 根据当前逐字稿与笔记生成，请核对关键事实。生成会进入后台任务，完成后自动在此处打开；HTML 文件保存在本篇纪要目录中，可离线查看或打印为 PDF。',
        ),
      ),
    ),
  )
}

/* ---------- Markdown preview: local vendor assets, Mermaid, headings ---------- */

const RM_MD_VENDOR = {
  markdownit: API + '/vendor/markdown-it.min.js',
  footnote: API + '/vendor/markdown-it-footnote.min.js',
  tasklists: API + '/vendor/markdown-it-task-lists.min.js',
  purify: API + '/vendor/purify.min.js',
  mermaid: API + '/vendor/mermaid.min.js',
}
const noteTools = createNoteTools()
const meetingTools = createMeetingTools()
const rmMdAssets = { core: null, engine: null, notes: null, mermaid: null }

function loadVendorScript(src) {
  return new Promise((resolve, reject) => {
    const existing = Array.from(document.scripts).find(script => script.dataset && script.dataset.rmVendor === src)
    if (existing) {
      if (existing.dataset.rmLoaded === '1') return resolve()
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('页面渲染组件加载失败，请重启录音纪要服务后重试')), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = false
    script.dataset.rmVendor = src
    script.addEventListener(
      'load',
      () => {
        script.dataset.rmLoaded = '1'
        resolve()
      },
      { once: true },
    )
    script.addEventListener(
      'error',
      () => {
        script.remove()
        reject(new Error('页面渲染组件加载失败，请确认录音纪要插件服务已重启'))
      },
      { once: true },
    )
    document.head.appendChild(script)
  })
}

function ensureMarkdownEngine() {
  if (rmMdAssets.engine) return Promise.resolve(rmMdAssets.engine)
  if (rmMdAssets.core) return rmMdAssets.core
  rmMdAssets.core = (async () => {
    await loadVendorScript(RM_MD_VENDOR.markdownit)
    await loadVendorScript(RM_MD_VENDOR.footnote)
    await loadVendorScript(RM_MD_VENDOR.tasklists)
    await loadVendorScript(RM_MD_VENDOR.purify)
    if (typeof window.markdownit !== 'function' || !window.DOMPurify) {
      throw new Error('Markdown 渲染组件初始化失败')
    }
    const engine = window.markdownit({ html: true, linkify: true, typographer: true })
    if (typeof window.markdownitFootnote === 'function') engine.use(window.markdownitFootnote)
    if (typeof window.markdownitTaskLists === 'function') {
      engine.use(window.markdownitTaskLists, { enabled: false, label: true, labelAfter: true })
    }
    rmMdAssets.engine = engine
    return engine
  })().catch(error => {
    rmMdAssets.core = null
    throw error
  })
  return rmMdAssets.core
}

function ensureMermaid() {
  if (rmMdAssets.mermaid) return rmMdAssets.mermaid
  rmMdAssets.mermaid = (async () => {
    await loadVendorScript(RM_MD_VENDOR.mermaid)
    if (!window.mermaid || typeof window.mermaid.run !== 'function') {
      throw new Error('Mermaid 图表组件初始化失败')
    }
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
      themeVariables: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontSize: '13px',
        primaryColor: '#eff6ff',
        primaryTextColor: '#111827',
        primaryBorderColor: '#93c5fd',
        secondaryColor: '#f8fafc',
        tertiaryColor: '#f8fafc',
        lineColor: '#94a3b8',
        clusterBkg: '#f8fafc',
        clusterBorder: '#cbd5e1',
        edgeLabelBackground: '#ffffff',
      },
    })
    return window.mermaid
  })().catch(error => {
    rmMdAssets.mermaid = null
    throw error
  })
  return rmMdAssets.mermaid
}

function MarkdownReader({ source, tocOpen, placeholder, noteId }) {
  const rootRef = React.useRef(null)
  const scrollRef = React.useRef(null)
  const sequenceRef = React.useRef(0)
  const [phase, setPhase] = React.useState('loading')
  const [error, setError] = React.useState('')
  const [toc, setToc] = React.useState([])
  const [activeId, setActiveId] = React.useState('')
  const text = String(source || '')
  const hasSource = text.trim().length > 0

  React.useEffect(() => {
    let cancelled = false
    const sequence = ++sequenceRef.current
    setPhase('loading')
    setError('')
    setToc([])
    setActiveId('')
    const run = async () => {
      try {
        const engine = await ensureMarkdownEngine()
        if (cancelled || !rootRef.current) return
        const host = rootRef.current
        if (!hasSource) {
          host.innerHTML = ''
          setPhase('ready')
          return
        }
        if (noteId && !rmMdAssets.notes) {
          rmMdAssets.notes = noteTools.noteRenderer(window.markdownit, window.markdownitTaskLists, `${API}/api/meetings`)
        }
        const raw = noteId ? rmMdAssets.notes.render(text, { meetingId: noteId }) : engine.render(text)
        const clean = window.DOMPurify.sanitize(raw, {
          USE_PROFILES: { html: true },
          ADD_ATTR: ['target', 'rel', 'style'],
          FORBID_TAGS: ['style', 'script', 'iframe', 'object', 'embed', 'form', 'button', 'textarea', 'select'],
        })
        host.innerHTML = clean

        // Stable heading ids for the table of contents. Depth is relative to
        // the shallowest heading in this document so sub-lists stay compact.
        const headingEls = Array.from(host.querySelectorAll('h1, h2, h3, h4, h5, h6'))
        const minLevel = headingEls.reduce((min, el) => Math.min(min, Number(el.tagName.slice(1))), 7)
        const headings = headingEls.map((el, index) => {
          const id = `rm-md-h-${sequence}-${index}`
          el.id = id
          const level = Number(el.tagName.slice(1))
          return {
            id,
            text: (el.textContent || '').trim() || '未命名章节',
            level,
            indent: Math.min(3, Math.max(0, level - minLevel)),
          }
        })
        setToc(headings)
        setActiveId(headings[0] ? headings[0].id : '')

        Array.from(host.querySelectorAll('table')).forEach(table => {
          if (table.parentElement && table.parentElement.classList.contains('rm-md-table-wrap')) return
          const wrap = document.createElement('div')
          wrap.className = 'rm-md-table-wrap'
          table.parentNode.insertBefore(wrap, table)
          wrap.appendChild(table)
        })
        Array.from(host.querySelectorAll('a[href]')).forEach(link => {
          const href = link.getAttribute('href') || ''
          if (/^https?:/i.test(href)) {
            link.setAttribute('target', '_blank')
            link.setAttribute('rel', 'noreferrer noopener')
          }
        })
        Array.from(host.querySelectorAll('input[type="checkbox"]')).forEach(input => {
          input.disabled = true
          input.setAttribute('aria-label', '任务复选框')
        })

        const mermaidNodes = []
        if (!noteId) Array.from(host.querySelectorAll('pre > code.language-mermaid, pre > code.lang-mermaid')).forEach((code, index) => {
          const diagramSource = (code.textContent || '').trim()
          if (!diagramSource) return
          const pre = code.parentElement
          const block = document.createElement('div')
          block.className = 'rm-md-mermaid-block'
          const diagram = document.createElement('div')
          diagram.className = 'rm-md-mermaid-diagram'
          diagram.id = `rm-mmd-${sequence}-${index}`
          diagram.textContent = diagramSource
          const details = document.createElement('details')
          details.className = 'rm-md-mermaid-source'
          const summary = document.createElement('summary')
          summary.textContent = '查看图表代码'
          const codeBox = document.createElement('pre')
          const codeEl = document.createElement('code')
          codeEl.textContent = diagramSource
          codeBox.appendChild(codeEl)
          details.appendChild(summary)
          details.appendChild(codeBox)
          block.appendChild(diagram)
          block.appendChild(details)
          pre.replaceWith(block)
          mermaidNodes.push(diagram)
        })
        setPhase('ready')

        if (mermaidNodes.length > 0) {
          try {
            const mermaid = await ensureMermaid()
            if (cancelled) return
            for (const node of mermaidNodes) {
              if (cancelled || !node.isConnected) continue
              try {
                await mermaid.run({ nodes: [node], suppressErrors: true })
                if (cancelled || !node.isConnected) continue
                const svg = node.querySelector('svg')
                const errorSvg = svg && (
                  svg.getAttribute('aria-roledescription') === 'error'
                  || Boolean(svg.querySelector('.error-icon'))
                  || /syntax error|parse error/i.test(svg.textContent || '')
                )
                if (!svg || errorSvg) throw new Error('图表语法有误，请检查 Mermaid 代码')
              } catch (diagramError) {
                if (cancelled || !node.isConnected) continue
                node.innerHTML = ''
                node.classList.add('error')
                const note = document.createElement('div')
                note.className = 'rm-md-mermaid-error'
                note.textContent = `Mermaid 图表渲染失败：${(diagramError && diagramError.message) || '请检查图表语法'}`
                node.appendChild(note)
              }
            }
          } catch (mermaidError) {
            if (cancelled) return
            for (const node of mermaidNodes) {
              if (!node.isConnected) continue
              node.innerHTML = ''
              node.classList.add('error')
              const note = document.createElement('div')
              note.className = 'rm-md-mermaid-error'
              note.textContent = `Mermaid 图表组件加载失败：${(mermaidError && mermaidError.message) || '请稍后重试'}`
              node.appendChild(note)
            }
          }
        }
      } catch (renderError) {
        if (cancelled) return
        setPhase('error')
        setError((renderError && renderError.message) || 'Markdown 渲染失败')
        if (rootRef.current) rootRef.current.innerHTML = ''
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [text, hasSource, noteId])

  function jumpToHeading(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveId(id)
  }

  function handleContentScroll() {
    const scroller = scrollRef.current
    const host = rootRef.current
    if (!scroller || !host || toc.length === 0) return
    const top = scroller.getBoundingClientRect().top + 64
    let current = toc[0].id
    for (const item of toc) {
      const el = document.getElementById(item.id)
      if (!el || !host.contains(el)) continue
      if (el.getBoundingClientRect().top <= top) current = item.id
      else break
    }
    setActiveId(previous => (previous === current ? previous : current))
  }

  return h(
    'div',
    { className: cx('rm-md-reader', !tocOpen && 'toc-collapsed') },
    tocOpen
      ? h(
          'nav',
          { className: 'rm-md-toc', id: 'rm-md-toc', 'aria-label': '文档标题导航' },
          h(
            'div',
            { className: 'rm-md-toc-head' },
            h('span', null, '文档目录'),
            toc.length > 0 ? h('span', { className: 'rm-md-toc-count' }, toc.length) : null,
          ),
          toc.length > 0
            ? h(
                'div',
                { className: 'rm-md-toc-list' },
                toc.map(item =>
                  h(
                    'button',
                    {
                      key: item.id,
                      type: 'button',
                      className: cx('rm-md-toc-item', activeId === item.id && 'active'),
                      style: { paddingLeft: 9 + item.indent * 11 },
                      title: item.text,
                      'aria-current': activeId === item.id ? 'location' : undefined,
                      onClick: () => jumpToHeading(item.id),
                    },
                    item.text,
                  ),
                ),
              )
            : h('p', { className: 'rm-md-toc-empty' }, '当前文档没有标题'),
        )
      : null,
    h(
      'div',
      { className: 'rm-md-main' },
      phase === 'loading'
        ? h(
            'div',
            { className: 'rm-md-state' },
            h(Icon, { name: 'loading', size: 18, className: 'rm-spin' }),
            '正在加载文档渲染组件…',
          )
        : null,
      phase === 'error'
        ? h('div', { className: 'rm-md-state error', role: 'alert' }, h(Icon, { name: 'alert', size: 18 }), error)
        : null,
      phase === 'ready' && !hasSource
        ? h(
            'div',
            { className: 'rm-md-empty' },
            h(Icon, { name: 'file', size: 26 }),
            h('p', null, placeholder || '这里还没有纪要内容。切换到“编辑”即可开始撰写。'),
          )
        : null,
      h(
        'div',
        {
          className: 'rm-md-scroll',
          ref: scrollRef,
          onScroll: handleContentScroll,
          hidden: phase !== 'ready' || !hasSource,
        },
        h('article', { className: 'rm-md-content', ref: rootRef }),
      ),
    ),
  )
}

/* ---------- Markdown / notes editor with debounced save ---------- */

const NOTE_FONT_SIZES = [12, 14, 16, 18, 20, 24, 28]

const markdownBlockRange = noteTools.range

function markdownHeadingAt(value, position) {
  const { block } = markdownBlockRange(value, position, position)
  const found = block.match(/^\s{0,3}(#{1,6})\s+/)
  return found ? String(found[1].length) : 'p'
}

function markdownApplyLines(value, start, end, transform) {
  const { lineStart, lineEnd, block } = markdownBlockRange(value, start, end)
  const nextBlock = block.split('\n').map(transform).join('\n')
  const pos = start === end ? Math.max(lineStart, start + nextBlock.length - block.length) : lineStart
  return {
    value: value.slice(0, lineStart) + nextBlock + value.slice(lineEnd),
    start: pos,
    end: start === end ? pos : lineStart + nextBlock.length,
  }
}

function markdownToggleWrap(value, start, end, prefix, suffix, placeholder) {
  const from = Math.max(0, Math.min(start, value.length))
  const to = Math.max(from, Math.min(end, value.length))
  const selected = value.slice(from, to)
  if (from === to) {
    const next = value.slice(0, from) + prefix + placeholder + suffix + value.slice(to)
    const selectFrom = from + prefix.length
    return { value: next, start: selectFrom, end: selectFrom + placeholder.length }
  }
  if (
    from >= prefix.length &&
    value.slice(from - prefix.length, from) === prefix &&
    value.slice(to, to + suffix.length) === suffix
  ) {
    const next = value.slice(0, from - prefix.length) + selected + value.slice(to + suffix.length)
    return { value: next, start: from - prefix.length, end: from - prefix.length + selected.length }
  }
  if (
    selected.length >= prefix.length + suffix.length &&
    selected.startsWith(prefix) &&
    selected.endsWith(suffix)
  ) {
    const inner = selected.slice(prefix.length, selected.length - suffix.length)
    const next = value.slice(0, from) + inner + value.slice(to)
    return { value: next, start: from, end: from + inner.length }
  }
  const next = value.slice(0, from) + prefix + selected + suffix + value.slice(to)
  return { value: next, start: from + prefix.length, end: from + prefix.length + selected.length }
}

const markdownApplyList = noteTools.list

function markdownFormatLink(value, start, end) {
  const from = Math.max(0, Math.min(start, value.length))
  const to = Math.max(from, Math.min(end, value.length))
  const selected = value.slice(from, to) || '链接文字'
  const inserted = `[${selected}](https://)`
  const next = value.slice(0, from) + inserted + value.slice(to)
  const urlFrom = from + selected.length + 3
  return { value: next, start: urlFrom, end: urlFrom + 8 }
}

function markdownApplyFontSize(value, start, end, size) {
  const from = Math.max(0, Math.min(start, value.length))
  const to = Math.max(from, Math.min(end, value.length))
  const selected = value.slice(from, to)
  if (size === 'default') {
    const stripped = selected.replace(/<span style="font-size:\s*\d+(?:\.\d+)?px;?">([\s\S]*?)<\/span>/g, '$1')
    if (stripped === selected) return { value, start: from, end: to }
    return {
      value: value.slice(0, from) + stripped + value.slice(to),
      start: from,
      end: from + stripped.length,
    }
  }
  const prefix = `<span style="font-size: ${size}px">`
  return markdownToggleWrap(value, from, to, prefix, '</span>', '文字')
}

async function uploadNoteImage(noteId, file, signal) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error('请选择 PNG、JPEG 或 WebP 图片')
  const limit = 12 * 1024 * 1024
  if (file.size > limit) throw new Error('单张图片不能超过 12 MB，请裁剪后重试')
  // Rasterize before upload, discarding filenames, EXIF data and active content.
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error('无法读取图片，请重新截图或选择其他图片') })
  let png
  try {
    if (bitmap.width * bitmap.height > 24000000 || Math.max(bitmap.width, bitmap.height) > 16384) {
      throw new Error('图片尺寸过大，请裁剪后重试')
    }
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    canvas.getContext('2d').drawImage(bitmap, 0, 0)
    png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  } finally {
    bitmap.close()
  }
  if (!png || png.size > limit) throw new Error('图片转为 PNG 后过大，请裁剪到 12 MB 以内')
  const response = await fetch(`${API}/api/meetings/${encodeURIComponent(noteId)}/note-images`, {
    method: 'POST', body: png, credentials: 'same-origin', signal,
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || !noteTools.imagePath.test(data?.path)) throw new Error(data?.error || '图片保存失败，请重试')
  return `![会议截图](${data.path})`
}

function MarkdownEditor({ initialContent, onSave, placeholder, variant, emptyPlaceholder, noteId, exportRef, edits }) {
  const [value, setValue] = React.useState(initialContent || '')
  const [status, setStatus] = React.useState('saved')
  const [error, setError] = React.useState('')
  const isRich = variant !== 'notes'
  const [mode, setMode] = React.useState(isRich ? 'preview' : 'edit')
  const [tocOpen, setTocOpen] = React.useState(true)
  const showingPreview = mode === 'preview'
  const [showKeys, setShowKeys] = React.useState(false)
  const [imageError, setImageError] = React.useState('')
  const [uploading, setUploading] = React.useState(false)
  const imageInputRef = React.useRef(null)
  const uploadRef = React.useRef(null)
  const releaseTabRef = React.useRef(false)
  const textareaRef = React.useRef(null)
  const selectionRef = React.useRef({
    start: (initialContent || '').length,
    end: (initialContent || '').length,
  })
  const pendingSelectionRef = React.useRef(null)
  const [selectionTick, setSelectionTick] = React.useState(0)
  const savedRef = React.useRef(initialContent || '')
  const valueRef = React.useRef(initialContent || '')
  const dirtyRef = React.useRef(false)
  const savingRef = React.useRef(false)
  const queuedRef = React.useRef(null)
  const timerRef = React.useRef(null)
  const onSaveRef = React.useRef(onSave)
  onSaveRef.current = onSave

  React.useEffect(() => {
    const incoming = initialContent || ''
    if (!dirtyRef.current && !savingRef.current && incoming !== savedRef.current) {
      savedRef.current = incoming
      valueRef.current = incoming
      setValue(incoming)
      selectionRef.current = { start: incoming.length, end: incoming.length }
    }
  }, [initialContent])

  React.useLayoutEffect(() => {
    if (showingPreview) return
    const el = textareaRef.current
    const pending = pendingSelectionRef.current
    if (!el || !pending) return
    pendingSelectionRef.current = null
    try {
      if (pending.focus !== false) el.focus({ preventScroll: true })
      el.setSelectionRange(pending.start, pending.end)
    } catch {}
  }, [selectionTick, showingPreview])

  async function persist(next) {
    if (savingRef.current) {
      queuedRef.current = next
      return
    }
    if (next === savedRef.current) {
      edits?.clearError(`${variant}.md`)
      dirtyRef.current = false
      setStatus('saved')
      return
    }
    savingRef.current = true
    setStatus('saving')
    setError('')
    try {
      await onSaveRef.current(next)
      savedRef.current = next
      if (valueRef.current === next) {
        dirtyRef.current = false
        setStatus('saved')
      } else {
        setStatus('unsaved')
      }
    } catch (err) {
      dirtyRef.current = true
      setStatus('error')
      setError((err && err.message) || '保存失败')
    } finally {
      savingRef.current = false
      const queued = queuedRef.current
      queuedRef.current = null
      if (queued !== null) persist(valueRef.current)
    }
  }

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (uploadRef.current) {
        uploadRef.current.abort()
        captureBridge.warnUpload?.()
      }
      if (dirtyRef.current) persist(valueRef.current)
    }
  }, [])

  function schedulePersist() {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      persist(valueRef.current)
    }, 1100)
  }

  function syncSelection() {
    const el = textareaRef.current
    if (!el) return
    const next = { start: el.selectionStart, end: el.selectionEnd }
    const prev = selectionRef.current
    selectionRef.current = next
    if (prev.start !== next.start || prev.end !== next.end) setSelectionTick(tick => tick + 1)
  }

  function handleChange(event) {
    const next = event.target.value
    setValue(next)
    valueRef.current = next
    selectionRef.current = { start: event.target.selectionStart, end: event.target.selectionEnd }
    dirtyRef.current = true
    setStatus('unsaved')
    setError('')
    schedulePersist()
  }

  function applyEdit(result, focus = true) {
    if (!result) return
    if (result.value === valueRef.current) {
      selectionRef.current = { start: result.start, end: result.end }
      pendingSelectionRef.current = selectionRef.current
      setSelectionTick(tick => tick + 1)
      return
    }
    // Chromium keeps native undo/redo when only the changed range is inserted
    // through the editing command. Controlled state remains the fallback.
    const el = textareaRef.current
    if (el && !showingPreview && (focus || document.activeElement === el) && document.execCommand) {
      const old = el.value
      let from = 0
      let tail = 0
      while (from < old.length && old[from] === result.value[from]) from++
      while (tail < old.length - from && tail < result.value.length - from &&
        old[old.length - tail - 1] === result.value[result.value.length - tail - 1]) tail++
      try {
        el.focus({ preventScroll: true })
        el.setSelectionRange(from, old.length - tail)
        const insert = result.value.slice(from, result.value.length - tail)
        document.execCommand(insert ? 'insertText' : 'delete', false, insert)
      } catch {}
    }
    setValue(result.value)
    valueRef.current = result.value
    dirtyRef.current = true
    setStatus('unsaved')
    setError('')
    selectionRef.current = { start: result.start, end: result.end }
    pendingSelectionRef.current = { ...selectionRef.current, focus }
    setSelectionTick(tick => tick + 1)
    schedulePersist()
  }

  function selectionNow() {
    const el = textareaRef.current
    if (el && document.activeElement === el) {
      selectionRef.current = { start: el.selectionStart, end: el.selectionEnd }
    }
    return selectionRef.current
  }

  function runFormat(kind, arg) {
    const source = valueRef.current
    const { start, end } = selectionNow()
    let result = null
    if (kind === 'heading') {
      const prefix = arg === 'p' ? '' : '#'.repeat(Number(arg))
      result = markdownApplyLines(source, start, end, line => {
        const bare = line.replace(/^\s{0,3}#{1,6}\s+/, '')
        return prefix ? `${prefix} ${bare}` : bare
      })
    } else if (kind === 'fontSize') {
      result = markdownApplyFontSize(source, start, end, arg)
    } else if (kind === 'bold') {
      result = markdownToggleWrap(source, start, end, '**', '**', '加粗文字')
    } else if (kind === 'italic') {
      result = markdownToggleWrap(source, start, end, '*', '*', '斜体文字')
    } else if (kind === 'strike') {
      result = markdownToggleWrap(source, start, end, '~~', '~~', '删除线文字')
    } else if (kind === 'code') {
      result = markdownToggleWrap(source, start, end, '`', '`', '代码')
    } else if (kind === 'codeBlock') {
      const raw = start === end ? '代码片段' : source.slice(start, end)
      const prefix = '```\n'
      const suffix = '\n```\n'
      result = {
        value: source.slice(0, start) + prefix + raw + suffix + source.slice(end),
        start: start + prefix.length,
        end: start + prefix.length + raw.length,
      }
    } else if (['bullet', 'ordered', 'task', 'quote'].includes(kind)) {
      result = markdownApplyList(source, start, end, kind)
    } else if (kind === 'link') {
      result = markdownFormatLink(source, start, end)
    }
    applyEdit(result)
  }

  function handleSaveClick() {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = null
    persist(valueRef.current)
  }

  React.useImperativeHandle(exportRef, () => ({
    hasText: () => Boolean(valueRef.current.trim()),
    flush() {
      if (uploadRef.current) throw new Error('图片正在保存，请稍后再导出')
      if (dirtyRef.current) handleSaveClick()
    },
  }))

  function handleKey(event) {
    if (event.key === 'Escape') {
      releaseTabRef.current = true
      setShowKeys(false)
      return
    }
    const tab = event.key === 'Tab'
    const allowTab = releaseTabRef.current
    releaseTabRef.current = false
    if (tab && allowTab) return
    const action = noteTools.shortcut(event)
    if (!action) return
    if (['enter', 'backspace', 'indent', 'outdent', 'check'].includes(action)) {
      const { start, end } = selectionNow()
      const result = noteTools.edit(valueRef.current, start, end, action, tab)
      if (!result) return
      event.preventDefault()
      event.stopPropagation()
      applyEdit(result)
    } else {
      event.preventDefault()
      event.stopPropagation()
      if (action === 'save') handleSaveClick()
      else runFormat(action)
    }
  }

  async function addImages(files) {
    if (!noteId || !files.length) return
    if (uploadRef.current) return setImageError('正在保存上一张图片，请稍后再粘贴')
    if (files.length > 8) return setImageError('一次最多粘贴 8 张图片')
    const controller = new AbortController()
    uploadRef.current = controller
    const original = valueRef.current
    const target = selectionNow()
    const links = []
    setImageError('')
    setUploading(true)
    try {
      for (const file of files) links.push(await uploadNoteImage(noteId, file, controller.signal))
    } catch (err) {
      if (!controller.signal.aborted) setImageError(err.message || '图片保存失败，请重试')
    } finally {
      uploadRef.current = null
      setUploading(false)
    }
    if (controller.signal.aborted || !links.length) return
    // Never overwrite text typed during the upload. If the original selection
    // changed, insert at the current caret without replacing the new selection.
    const current = valueRef.current
    const { start, end } = current === original ? target : selectionNow()
    const insert = links.join('\n')
    const pos = start + insert.length
    applyEdit({ value: current.slice(0, start) + insert + current.slice(current === original ? end : start), start: pos, end: pos }, false)
    handleSaveClick()
  }

  function pasteImages(event) {
    const files = Array.from(event.clipboardData.items || [])
      .filter(item => item.kind === 'file' && item.type.startsWith('image/'))
      .map(item => item.getAsFile()).filter(Boolean)
    if (!files.length) files.push(...Array.from(event.clipboardData.files || []).filter(file => file.type.startsWith('image/')))
    if (!files.length) return
    event.preventDefault()
    event.stopPropagation()
    void addImages(files)
  }

  const label =
    status === 'saved'
      ? '已自动保存'
      : status === 'saving'
        ? '正在保存…'
        : status === 'error'
          ? `保存失败：${error}`
          : '有未保存更改'
  const headingValue = markdownHeadingAt(valueRef.current, selectionRef.current.start)
  const formatButton = (kind, label, title, content) =>
    h(
      'button',
      {
        type: 'button',
        className: 'rm-format-btn',
        'aria-label': label,
        title,
        onMouseDown: event => event.preventDefault(),
        onClick: () => runFormat(kind),
      },
      content,
    )
  const formatBar = showingPreview
    ? null
    : h(
        'div',
        { className: 'rm-formatbar', role: 'toolbar', 'aria-label': 'Markdown 格式工具' },
        h(
          'label',
          { className: 'rm-format-field' },
          h('span', { className: 'rm-format-caption' }, '标题'),
          h(
            'select',
            {
              className: 'rm-format-select',
              'aria-label': '标题层级',
              value: headingValue,
              onChange: event => runFormat('heading', event.target.value),
            },
            h('option', { value: 'p' }, '正文'),
            h('option', { value: '1' }, '一级标题'),
            h('option', { value: '2' }, '二级标题'),
            h('option', { value: '3' }, '三级标题'),
          ),
        ),
        h(
          'label',
          { className: 'rm-format-field' },
          h('span', { className: 'rm-format-caption' }, '字号'),
          h(
            'select',
            {
              className: 'rm-format-select',
              'aria-label': '字号',
              value: '',
              onChange: event => runFormat('fontSize', event.target.value || 'default'),
            },
            h('option', { value: '' }, '默认'),
            NOTE_FONT_SIZES.map(size => h('option', { key: size, value: String(size) }, `${size}px`)),
          ),
        ),
        h('span', { className: 'rm-format-sep', 'aria-hidden': true }),
        formatButton('bold', '加粗', '加粗（Ctrl/⌘+B）', h('strong', null, 'B')),
        formatButton('italic', '斜体', '斜体（Ctrl/⌘+I）', h('em', null, 'I')),
        formatButton('strike', '删除线', '删除线（Ctrl/⌘+Shift+X）', h('s', null, 'S')),
        formatButton('code', '行内代码', '行内代码（Ctrl/⌘+E）', h('code', null, '</>')),
        formatButton('codeBlock', '代码块', '代码块', h('span', { className: 'rm-format-glyph' }, '{ }')),
        h('span', { className: 'rm-format-sep', 'aria-hidden': true }),
        formatButton('bullet', '无序列表', '无序列表（Ctrl/⌘+Shift+8）', '• 列表'),
        formatButton('ordered', '有序列表', '有序列表（Ctrl/⌘+Shift+7）', '1. 列表'),
        formatButton('task', '待办事项', '待办事项（Ctrl/⌘+Shift+9）', '☑ 待办'),
        formatButton('quote', '引用', '引用', '❝'),
        formatButton('link', '链接', '插入链接（Ctrl/⌘+K）', '链接'),
        noteId ? h('button', {
          type: 'button', className: 'rm-format-btn', disabled: uploading,
          title: '插入本地图片，也可以直接粘贴截图（Ctrl/⌘+V）',
          onMouseDown: event => event.preventDefault(), onClick: () => imageInputRef.current?.click(),
        }, '图片') : null,
        noteId ? h('input', {
          type: 'file', hidden: true, ref: imageInputRef, accept: 'image/png,image/jpeg,image/webp', multiple: true,
          onChange: event => {
            const files = Array.from(event.target.files || [])
            event.target.value = ''
            textareaRef.current?.focus({ preventScroll: true })
            void addImages(files)
          },
        }) : null,
      )
  return h(
    'div',
    { className: cx('rm-editor-wrap', showingPreview && 'previewing') },
    h(
      'div',
      { className: 'rm-editor-toolbar' },
      h(
        'span',
        { className: cx('rm-editor-status', status === 'error' && 'error'), role: status === 'error' ? 'alert' : 'status' },
        h(
          'span',
          {
            style: {
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: status === 'error' ? 'currentColor' : status === 'saved' ? 'var(--rm-green)' : 'var(--rm-amber)',
              display: 'inline-block',
            },
          },
        ),
        uploading ? '正在保存图片，请暂勿切页…' : label,
      ),
      h(
        'div',
        { className: 'rm-editor-tools' },
        !showingPreview ? h('button', {
          type: 'button', className: 'rm-btn ghost small', 'aria-expanded': showKeys,
          onClick: () => setShowKeys(open => !open),
        }, '快捷键') : null,
        h(
          'div',
          { className: 'rm-segmented', role: 'group', 'aria-label': isRich ? '录音纪要视图' : '会议笔记视图' },
          h(
            'button',
            {
              type: 'button',
              className: cx('rm-segment', showingPreview && 'active'),
              'aria-pressed': showingPreview,
              onClick: () => setMode('preview'),
            },
            h(Icon, { name: 'file', size: 12 }),
            '预览',
          ),
          h(
            'button',
            {
              type: 'button',
              className: cx('rm-segment', !showingPreview && 'active'),
              'aria-pressed': !showingPreview,
              onClick: () => {
                if (!showingPreview) return textareaRef.current?.focus()
                pendingSelectionRef.current = selectionRef.current
                setMode('edit')
              },
            },
            h(Icon, { name: 'edit', size: 12 }),
            '编辑',
          ),
        ),
        isRich && showingPreview
          ? h(
              'button',
              {
                type: 'button',
                className: 'rm-btn ghost small',
                onClick: () => setTocOpen(open => !open),
                'aria-expanded': tocOpen,
                'aria-controls': 'rm-md-toc',
                title: tocOpen ? '收起文档标题导航' : '展开文档标题导航',
              },
              h(Icon, { name: tocOpen ? 'chevronLeft' : 'list', size: 13 }),
              tocOpen ? '收起目录' : '展开目录',
            )
          : null,
        h(
          'button',
          {
            type: 'button',
            className: 'rm-btn ghost small',
            onClick: handleSaveClick,
            title: '立即保存（Ctrl/⌘+S）',
            disabled: status === 'saving',
          },
          h(Icon, { name: 'check', size: 14 }),
          '保存',
        ),
      ),
    ),
    formatBar,
    showKeys && !showingPreview ? h('div', { className: 'rm-note-keys', tabIndex: 0 },
      h('div', null, 'Enter 继续列表，空项再按退出。Shift+Enter 换行，行首退格去掉标记。'),
      h('div', null, '列表中 Tab / Shift+Tab 调整缩进，按 Esc 再按 Tab 离开编辑区。'),
      h('div', null, '按住 ⌘ 或 Ctrl：B 加粗，I 斜体，K 链接，E 行内代码，Shift+X 删除线，S 保存。'),
      h('div', null, '⌘/Ctrl+Shift+7 / 8 / 9：有序列表、无序列表、待办。⌘/Ctrl+Enter 勾选或取消待办。'),
      noteId ? h('div', null, '⌘/Ctrl+V 粘贴截图，点“预览”查看。图片保存在本次会议目录，单张不超过 12 MB。') : null,
    ) : null,
    imageError ? h('div', { className: 'rm-note-error', role: 'alert' }, imageError,
      h('button', { type: 'button', className: 'rm-btn ghost small', onClick: () => setImageError('') }, '关闭')) : null,
    showingPreview
      ? h(MarkdownReader, { source: value, noteId, tocOpen: isRich && tocOpen, placeholder: emptyPlaceholder || placeholder })
      : null,
    h('textarea', {
          hidden: showingPreview,
          className: cx('rm-editor', variant === 'notes' && 'notes'),
          ref: textareaRef,
          value,
          onChange: handleChange,
          onSelect: syncSelection,
          onClick: syncSelection,
          onKeyUp: syncSelection,
          onKeyDown: handleKey,
          onPaste: noteId ? pasteImages : undefined,
          onBlur: () => {
            syncSelection()
            if (dirtyRef.current) {
              if (timerRef.current) clearTimeout(timerRef.current)
              timerRef.current = null
              persist(valueRef.current)
            }
          },
          placeholder,
          spellCheck: false,
          'aria-label': variant === 'notes' ? '会议笔记' : '录音纪要 Markdown',
        }),
  )
}

function TitleEditor({ title, id, onSaved, pushNotice }) {
  const [editing, setEditing] = React.useState(false)
  const [value, setValue] = React.useState(title || '')
  const [saving, setSaving] = React.useState(false)
  const inputRef = React.useRef(null)
  React.useEffect(() => {
    if (!editing) setValue(title || '')
  }, [title, editing])
  React.useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])
  async function save() {
    const next = value.trim().slice(0, 120)
    if (!next) {
      pushNotice('录音纪要名称不能为空', 'error')
      return
    }
    if (next === (title || '')) {
      setEditing(false)
      return
    }
    setSaving(true)
    try {
      await apiRequest(`/api/meetings/${encodeURIComponent(id)}/meta`, {
        method: 'PATCH',
        body: { title: next },
      })
      setEditing(false)
      await onSaved()
    } catch (error) {
      pushNotice(error.message || '重命名失败', 'error')
    } finally {
      setSaving(false)
    }
  }
  if (!editing) {
    return h(
      React.Fragment,
      null,
      h('h1', { className: 'rm-detail-title', title: title || '未命名录音纪要' }, title || '未命名录音纪要'),
      h(
        'button',
        {
          type: 'button',
          className: 'rm-icon-btn rm-title-edit-btn',
          onClick: () => setEditing(true),
          title: '重命名录音纪要',
          'aria-label': '重命名录音纪要',
        },
        h(Icon, { name: 'edit', size: 15 }),
      ),
    )
  }
  return h(
    'form',
    {
      className: 'rm-title-form',
      onSubmit: event => {
        event.preventDefault()
        save()
      },
    },
    h('input', {
      ref: inputRef,
      className: 'rm-title-input',
      value,
      maxLength: 120,
      disabled: saving,
      onChange: event => setValue(event.target.value),
      onKeyDown: event => {
        if (event.key === 'Escape') {
          setEditing(false)
          setValue(title || '')
        }
      },
      'aria-label': '录音纪要名称',
    }),
    h(
      'button',
      { type: 'submit', className: 'rm-btn accent small', disabled: saving },
      h(Icon, { name: 'check', size: 14 }),
      saving ? '保存中…' : '保存',
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'rm-btn ghost small',
        disabled: saving,
        onClick: () => {
          setEditing(false)
          setValue(title || '')
        },
      },
      '取消',
    ),
  )
}

function SpeakerDialog({ speaker, speakers = [], meetingTitle, onClose, onSave, saving, error }) {
  const assigning = speaker.assignCaptionId != null
  const candidates = (Array.isArray(speakers) ? speakers : []).filter(
    item => (item.source || null) === (speaker.source || null),
  )
  const [target, setTarget] = React.useState(assigning ? 'new' : '')
  const [name, setName] = React.useState(speaker.name || '')
  const [remember, setRemember] = React.useState(true)
  const inputRef = React.useRef(null)
  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [target])
  function chooseTarget(event) {
    const value = event.target.value
    setTarget(value)
    if (value === 'new') {
      setName('')
      return
    }
    const chosen = candidates.find(item => String(item.speaker) === String(value))
    setName((chosen && chosen.name) || '')
  }
  function submit(event) {
    event.preventDefault()
    const clean = name.trim()
    if (assigning ? target === 'new' && !clean : !clean) return
    onSave(clean, {
      assign: assigning,
      target: assigning ? (target === 'new' ? 'new' : Number(target)) : undefined,
      remember: remember && Boolean(clean),
    })
  }
  const canSubmit = assigning ? target !== 'new' || Boolean(name.trim()) : Boolean(name.trim())
  const canRemember = Boolean(name.trim()) && !saving
  return h(
    'div',
    {
      className: 'rm-modal-backdrop',
      onMouseDown: event => {
        if (event.target === event.currentTarget) onClose()
      },
    },
    h(
      'form',
      {
        className: 'rm-modal rm-speaker-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': assigning ? '指定讲话人' : '标记讲话人',
        onSubmit: submit,
        onKeyDown: event => {
          if (event.key === 'Escape') onClose()
        },
      },
      h('div', { className: 'rm-modal-kicker' }, 'SPEAKER LABEL'),
      h('h3', { className: 'rm-modal-title' }, assigning ? '这段发言是谁说的？' : '这位讲话人是谁？'),
      h(
        'p',
        { className: 'rm-modal-desc' },
        assigning
          ? '这段发言还没有归到任何讲话人。选择一位已有讲话人，或新增讲话人；相关片段会一起更新。' +
              (speaker.source ? ` 声音来源：${sourceLabel(speaker.source)}。` : '')
          : `给 ${speaker.label || '讲话人'} 一个真实姓名，这篇纪要里的相关片段会同步更新。` +
              (speaker.source ? ` 声音来源：${sourceLabel(speaker.source)}。` : ''),
      ),
      assigning
        ? h(
            'label',
            { className: 'rm-modal-field' },
            h('span', null, '标记为'),
            h(
              'select',
              {
                className: 'rm-modal-select',
                value: target,
                onChange: chooseTarget,
                disabled: saving,
                'aria-label': '选择讲话人',
              },
              h('option', { value: 'new' }, '新增讲话人'),
              candidates.map(item =>
                h(
                  'option',
                  { key: item.key, value: String(item.speaker) },
                  item.name ? `${item.label} · ${item.name}` : `${item.label}（未命名）`,
                ),
              ),
            ),
          )
        : null,
      h(
        'label',
        { className: 'rm-modal-field' },
        h('span', null, assigning && target !== 'new' ? '讲话人姓名（可修改）' : '讲话人姓名'),
        h('input', {
          ref: inputRef,
          className: 'rm-modal-input',
          value: name,
          maxLength: 40,
          onChange: event => setName(event.target.value),
          placeholder: '输入姓名或称呼，例如：张总、产品经理',
          'aria-label': '讲话人姓名',
          disabled: saving,
        }),
      ),
      h(
        'label',
        { className: cx('rm-speaker-remember', !canRemember && !name.trim() && 'muted') },
        h('input', {
          type: 'checkbox',
          checked: remember && Boolean(name.trim()),
          onChange: event => setRemember(event.target.checked),
          disabled: !canRemember,
        }),
        h(
          'span',
          null,
          h('strong', null, '记住这个声音，下次自动识别'),
          h('small', null, '保存姓名后，用这段录音里该讲话人的清晰片段生成声纹档案；下次开会自动匹配称呼。'),
        ),
      ),
      error ? h('div', { className: 'rm-error-box' }, error) : null,
      h(
        'div',
        { className: 'rm-modal-actions' },
        assigning
          ? null
          : h(
              'button',
              {
                type: 'button',
                className: 'rm-btn ghost small left',
                disabled: saving,
                onClick: () => onSave('', { remember: false }),
              },
              '恢复自动标记',
            ),
        h('button', { type: 'button', className: 'rm-btn ghost small', onClick: onClose, disabled: saving }, '取消'),
        h(
          'button',
          { type: 'submit', className: 'rm-btn accent small', disabled: saving || !canSubmit },
          saving ? '保存中…' : '保存标记',
        ),
      ),
      meetingTitle ? h('p', { className: 'rm-gen-note', style: { marginTop: 10, textAlign: 'center' } }, `当前纪要：${meetingTitle}`) : null,
    ),
  )
}

async function saveSpeakerChange(meetingId, dialog, name, options = {}) {
  const assigning = options.assign === true
  let learnSource = dialog.source || null
  let learnSpeaker = dialog.speaker
  if (assigning) {
    const result = await apiRequest(`/api/meetings/${encodeURIComponent(meetingId)}/speaker/assign`, {
      method: 'POST',
      body: {
        captionId: dialog.assignCaptionId,
        speaker: options.target === 'new' ? 'new' : Number(options.target),
        ...(name ? { name } : {}),
      },
    })
    learnSource = result && result.source != null ? result.source : null
    learnSpeaker = result && result.speaker != null ? Number(result.speaker) : null
  } else {
    await apiRequest(`/api/meetings/${encodeURIComponent(meetingId)}/speaker`, {
      method: 'POST',
      body: { source: dialog.source || null, speaker: dialog.speaker, name },
    })
  }
  let learnError = null
  if (options.remember === true && name && learnSpeaker != null) {
    try {
      await apiRequest(`/api/meetings/${encodeURIComponent(meetingId)}/voiceprint/learn`, {
        method: 'POST',
        body: { source: learnSource, speaker: learnSpeaker, name },
      })
    } catch (error) {
      learnError = error
    }
  }
  return { assigning, learnError }
}

function DeleteMeetingDialog({ meeting, deleting, error, onCancel, onConfirm }) {
  const cancelRef = React.useRef(null)
  React.useEffect(() => {
    if (cancelRef.current) cancelRef.current.focus()
  }, [])
  React.useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Escape' && !deleting) onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [deleting, onCancel])
  const title = (meeting && meeting.title) || '未命名录音纪要'
  return h(
    'div',
    {
      className: 'rm-modal-backdrop',
      onMouseDown: event => {
        if (event.target === event.currentTarget && !deleting) onCancel()
      },
    },
    h(
      'div',
      {
        className: 'rm-modal rm-delete-dialog',
        role: 'alertdialog',
        'aria-modal': 'true',
        'aria-label': '删除录音纪要',
      },
      h('div', { className: 'rm-modal-kicker' }, '删除后无法恢复'),
      h('h3', { className: 'rm-modal-title' }, '删除这条录音纪要？'),
      h(
        'p',
        { className: 'rm-modal-desc' },
        `将永久删除“${title}”的录音、逐字稿、Markdown 纪要、笔记和 AI 总结。删除后无法恢复。`,
      ),
      error ? h('div', { className: 'rm-error-box', role: 'alert' }, error) : null,
      h(
        'div',
        { className: 'rm-modal-actions' },
        h(
          'button',
          {
            ref: cancelRef,
            type: 'button',
            className: 'rm-btn ghost small',
            disabled: deleting,
            onClick: onCancel,
          },
          '取消',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-btn danger small',
            disabled: deleting,
            onClick: onConfirm,
          },
          deleting ? '删除中…' : '确认删除',
        ),
      ),
    ),
  )
}

/* ---------- First-run environment setup ---------- */

const BOOTSTRAP_CATEGORY_NAMES = {
  hf: 'Hugging Face',
  github: 'GitHub',
  npm: 'npm',
  python: 'Python 运行时',
}

function BootstrapDialog({ bootstrap, download, onClose, onRefresh, pushNotice }) {
  const [status, setStatus] = React.useState(bootstrap || null)
  const [probing, setProbing] = React.useState(false)
  const [probeError, setProbeError] = React.useState('')
  const [actionBusy, setActionBusy] = React.useState(false)
  const [actionError, setActionError] = React.useState('')
  const [sourceBusy, setSourceBusy] = React.useState(false)
  const aliveRef = React.useRef(true)
  const probedRef = React.useRef(false)

  React.useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
    }
  }, [])

  React.useEffect(() => {
    if (bootstrap && aliveRef.current) setStatus(previous => ({ ...(previous || {}), ...bootstrap }))
  }, [bootstrap])

  React.useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const refreshParent = React.useCallback(() => {
    try {
      const pending = onRefresh && onRefresh()
      if (pending && typeof pending.catch === 'function') pending.catch(() => {})
    } catch {}
  }, [onRefresh])

  const runProbe = React.useCallback(async () => {
    setProbing(true)
    setProbeError('')
    try {
      const next = await apiRequest('/api/bootstrap/probe', { method: 'POST', body: {} })
      if (aliveRef.current && next) setStatus(previous => ({ ...(previous || {}), ...next }))
      refreshParent()
    } catch (error) {
      if (aliveRef.current) setProbeError(error.message || '下载源测速失败，请稍后重试')
    } finally {
      if (aliveRef.current) setProbing(false)
    }
  }, [refreshParent])

  React.useEffect(() => {
    if (probedRef.current) return
    probedRef.current = true
    runProbe().catch(() => {})
  }, [runProbe])

  if (!status) {
    return h(
      'div',
      { className: 'rm-modal-backdrop' },
      h(
        'div',
        { className: 'rm-modal rm-setup-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': '初始化检查' },
        h('div', { className: 'rm-md-state' }, h(Icon, { name: 'loading', size: 18, className: 'rm-spin' }), '正在读取初始化状态…'),
      ),
    )
  }

  const models = status.models || {}
  const python = status.python || {}
  const pythonInstall = python.install || {}
  const needCore = models.core !== true
  const needSpeaker = models.speaker !== true
  const needPython = python.ready !== true
  const needModels = needCore || needSpeaker
  const downloadActive = !!(download && download.active)
  const pythonActive = !!pythonInstall.active
  const busy = actionBusy || downloadActive || pythonActive
  const allReady = status.ready === true
  const pythonCanAuto = python.supported !== false
  const sources = Array.isArray(status.sources) ? status.sources : []
  const reachable = sources.filter(source => source.ok === true)
  const fastest = reachable
    .slice()
    .sort((a, b) => Number(a.latencyMs || 999999) - Number(b.latencyMs || 999999))[0]
  const preference = status.preference || 'auto'
  const effective = status.effective || {}
  const percent = (value, total) =>
    Number(total) > 0 ? Math.max(0, Math.min(100, Math.round((Number(value) / Number(total)) * 100))) : null
  const downloadPct = download ? percent(download.received, download.total) : null
  const pythonPct = pythonInstall.total > 0 ? Math.round(Math.max(0, Math.min(1, Number(pythonInstall.progress) || 0)) * 100) : null
  const downloadFailed = !!(download && download.failed && !download.active)
  const sourceLabel = source => {
    const parts = [source.label || source.id, source.host || ''].filter(Boolean)
    const timing = source.ok
      ? `${source.latencyMs != null ? `${source.latencyMs} ms` : '已连通'}`
      : (source.error || (status.probed ? '不可用' : '待测速'))
    return `${parts.join(' · ')}（${timing}）`
  }

  async function chooseSource(event) {
    const nextPreference = event.target.value
    setSourceBusy(true)
    setActionError('')
    try {
      const next = await apiRequest('/api/bootstrap/source', { method: 'POST', body: { preference: nextPreference } })
      if (aliveRef.current && next) setStatus(previous => ({ ...(previous || {}), ...next }))
      refreshParent()
      pushNotice(nextPreference === 'auto' ? '下载源已切换为自动选择' : '已固定下载源，其余类型仍自动选择', 'success')
      await runProbe()
    } catch (error) {
      if (aliveRef.current) setActionError(error.message || '切换下载源失败，请稍后重试')
    } finally {
      if (aliveRef.current) setSourceBusy(false)
    }
  }

  async function installMissing() {
    if (busy) return
    if (!needModels && !(needPython && pythonCanAuto)) return
    setActionBusy(true)
    setActionError('')
    try {
      if (needModels && !downloadActive) {
        await apiRequest('/api/models/download', {
          method: 'POST',
          body: { core: needCore, diarization: needSpeaker },
        })
      }
      if (needPython && pythonCanAuto && !pythonActive) {
        await apiRequest('/api/bootstrap/python/install', { method: 'POST', body: {} })
      }
      refreshParent()
    } catch (error) {
      if (aliveRef.current) setActionError(error.message || '无法开始初始化，请稍后重试')
      refreshParent()
    } finally {
      if (aliveRef.current) setActionBusy(false)
    }
  }

  const row = ({ key, ok, pending, iconName, title, description, badge, tone }) =>
    h(
      'li',
      { key, className: cx('rm-setup-row', ok && 'ok', !ok && 'missing') },
      h('span', { className: 'rm-setup-row-icon' }, h(Icon, { name: iconName, size: 18 })),
      h(
        'span',
        { className: 'rm-setup-row-copy' },
        h('strong', { className: 'rm-setup-row-title' }, title),
        h('span', { className: 'rm-setup-row-desc' }, description),
      ),
      h('span', { className: cx('rm-setup-status', ok && 'ok', tone || '') }, badge),
    )

  const coreRow = row({
    key: 'core',
    ok: !needCore,
    pending: needCore && downloadActive,
    iconName: 'wave',
    title: '语音识别与语音活动检测',
    description: needCore ? '用于实时转写和生成逐字稿' : '模型已安装，可以离线转写',
    badge: !needCore ? '已就绪' : downloadActive ? '下载中' : '待安装',
  })
  const speakerRow = row({
    key: 'speaker',
    ok: !needSpeaker,
    pending: needSpeaker && downloadActive,
    iconName: 'users',
    title: '说话人识别与声纹模型',
    description: needSpeaker ? '用于区分讲话人并保存声纹' : '模型已安装，可以区分讲话人',
    badge: !needSpeaker ? '已就绪' : downloadActive ? '下载中' : '待安装',
  })
  const pythonRow = row({
    key: 'python',
    ok: !needPython,
    pending: needPython && pythonActive,
    iconName: 'file',
    title: 'AI 纪要运行环境',
    description: !needPython
      ? 'Python 3 与 Markdown 组件已就绪'
      : !pythonCanAuto
        ? '请安装 Python 3 并安装 markdown 库，或设置 DSH_RECORDING_MINUTES_PYTHON 后重启 DSH'
        : `自动下载内置 Python ${python.version || '3'} 与 Markdown 组件，无需单独安装`,
    badge: !needPython ? '已就绪' : !pythonCanAuto ? '需手动安装' : pythonActive ? '安装中' : '待安装',
    tone: needPython && !pythonCanAuto ? 'warn' : '',
  })

  const effectiveText = Object.keys(BOOTSTRAP_CATEGORY_NAMES)
    .map(category => {
      const id = effective[category]
      const found = sources.find(source => source.id === id)
      if (!found) return ''
      return `${BOOTSTRAP_CATEGORY_NAMES[category]} → ${found.host}`
    })
    .filter(Boolean)
    .join(' · ')

  return h(
    'div',
    { className: 'rm-modal-backdrop rm-setup-backdrop' },
    h(
      'div',
      {
        className: 'rm-modal rm-setup-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': '初始化检查',
      },
      h(
        'section',
        {
          className: cx('rm-setup-net', !probing && reachable.length > 0 ? 'ok' : reachable.length === 0 && status.probed ? 'fail' : 'pending'),
          'aria-label': '下载源连接状态',
        },
        h(
          'div',
          { className: 'rm-setup-net-line' },
          h('span', { className: 'rm-setup-net-dot', 'aria-hidden': true }),
          h(
            'div',
            { className: 'rm-setup-net-copy' },
            h(
              'strong',
              null,
              probing
                ? '正在检测下载源连接状态…'
                : status.probed
                  ? `下载源网络连接：${reachable.length}/${sources.length} 个可用`
                  : '下载源尚未测速',
            ),
            probing
              ? '正在并行测试各源延迟，请稍候'
              : fastest
                ? `自动选择延迟最低的线路：${fastest.host} · ${fastest.latencyMs} ms`
                : status.probed
                  ? '当前没有可用的探测源，下载时将自动回退至官方源'
                  : '点击重新测速以选择最快的镜像源',
          ),
          h(
            'button',
            { type: 'button', className: 'rm-btn small rm-setup-probe', disabled: probing, onClick: () => runProbe() },
            h(Icon, { name: 'refresh', size: 13, className: probing ? 'rm-spin' : undefined }),
            probing ? '测速中' : '重新测速',
          ),
        ),
        h(
          'div',
          { className: 'rm-setup-source-line' },
          h(
            'label',
            { htmlFor: 'rm-setup-source', className: 'rm-setup-source-label' },
            '下载源',
          ),
          h(
            'select',
            {
              id: 'rm-setup-source',
              className: 'rm-setup-source-select',
              value: preference,
              disabled: sourceBusy || probing,
              'aria-label': '选择下载源',
              onChange: chooseSource,
            },
            h('option', { value: 'auto' }, '自动选择最优线路（推荐）'),
            sources.map(source =>
              h('option', { key: source.id, value: source.id, disabled: status.probed && !source.ok }, sourceLabel(source)),
            ),
          ),
          h(
            'span',
            { className: 'rm-setup-source-hint' },
            preference === 'auto'
              ? '每次测速后自动切换到各自类别中延迟最低的源'
              : '已固定所选来源；其他下载类别仍自动选最快源',
          ),
        ),
        effectiveText && !probing
          ? h('div', { className: 'rm-setup-effective' }, `当前生效：${effectiveText}`)
          : null,
      ),
      h(
        'div',
        { className: 'rm-setup-body' },
        h(
          'div',
          { className: 'rm-setup-head' },
          h('div', { className: 'rm-setup-kicker' }, '本地运行环境 · 初始化检查'),
          h(
            'button',
            { type: 'button', className: 'rm-setup-close', 'aria-label': '关闭初始化检查', onClick: onClose },
            h(Icon, { name: 'close', size: 17 }),
          ),
        ),
        h(
          'h2',
          { className: 'rm-setup-title' },
          allReady ? '本地运行环境已就绪' : '开始前，先准备好本地运行环境',
        ),
        h(
          'p',
          { className: 'rm-setup-lead' },
          allReady
            ? '模型、Python 运行环境和 Markdown 组件均已检查通过，现在可以开始录音纪要了。'
            : '一次完成检测与安装，之后转写和 AI 纪要都可以在本机离线运行。音频与文字不会上传到云端。',
        ),
        probeError
          ? h('div', { className: 'rm-error-box rm-setup-alert', role: 'alert' }, probeError)
          : null,
        actionError
          ? h('div', { className: 'rm-error-box rm-setup-alert', role: 'alert' }, actionError)
          : null,
        downloadActive
          ? h(
              'div',
              { className: 'rm-setup-progress' },
              h(
                'div',
                { className: 'rm-setup-progress-head' },
                h('span', null, `正在下载模型${download.label ? ` · ${download.label}` : ''}`),
                h('strong', null, downloadPct != null ? `${downloadPct}%` : ''),
              ),
              h(
                'div',
                { className: cx('rm-setup-bar', downloadPct == null && 'indeterminate'), role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': downloadPct == null ? undefined : downloadPct },
                h('span', { style: downloadPct != null ? { width: `${downloadPct}%` } : undefined }),
              ),
              h(
                'span',
                { className: 'rm-setup-progress-note' },
                download && Number(download.total) > 0
                  ? `${formatBytes(download.received)} / ${formatBytes(download.total)} · 下载完成后自动校验并安装`
                  : download && Number(download.received) > 0
                    ? `已下载 ${formatBytes(download.received)} · 正在获取文件大小`
                    : '正在连接所选下载源，等待第一个数据块…',
              ),
            )
          : null,
        pythonActive
          ? h(
              'div',
              { className: 'rm-setup-progress' },
              h(
                'div',
                { className: 'rm-setup-progress-head' },
                h('span', null, pythonInstall.phase === 'extracting' ? '正在解压并配置 Python 运行时' : '正在下载 Python 运行时'),
                h('strong', null, pythonPct != null ? `${pythonPct}%` : ''),
              ),
              h(
                'div',
                { className: 'rm-setup-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pythonPct == null ? undefined : pythonPct },
                h('span', { style: { width: `${pythonPct == null ? 8 : pythonPct}%` } }),
              ),
              h('span', { className: 'rm-setup-progress-note' }, '仅首次安装，完成后无需联网即可生成 AI 纪要'),
            )
          : null,
        downloadFailed
          ? h(
              'div',
              { className: 'rm-error-box rm-setup-alert', role: 'alert' },
              `模型下载未完成：${download.label || '请检查网络后重试'}`,
            )
          : null,
        pythonInstall.phase === 'error' && pythonInstall.error
          ? h(
              'div',
              { className: 'rm-error-box rm-setup-alert', role: 'alert' },
              `Python 运行时安装失败：${pythonInstall.error}`,
            )
          : null,
        h('ul', { className: 'rm-setup-list' }, coreRow, speakerRow, pythonRow),
        h(
          'p',
          { className: 'rm-setup-footnote' },
          h(Icon, { name: 'shield', size: 13 }),
          '下载完成后自动校验文件完整性。实时草稿增强模型为可选项，可在全局设置中按需下载。',
        ),
        allReady
          ? h(
              'div',
              { className: 'rm-setup-actions' },
              h('span', { className: 'rm-setup-done-note' }, h(Icon, { name: 'check', size: 15 }), '全部检查通过'),
              h(
                'button',
                { type: 'button', className: 'rm-btn accent', onClick: onClose },
                '进入录音纪要',
              ),
            )
          : h(
              'div',
              { className: 'rm-setup-actions' },
              h(
                'button',
                { type: 'button', className: 'rm-btn ghost', onClick: onClose },
                busy ? '后台安装，稍后再说' : '稍后再说',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'rm-btn accent',
                  disabled: busy || !(needModels || (needPython && pythonCanAuto)),
                  onClick: installMissing,
                },
                busy
                  ? h(Icon, { name: 'loading', size: 15, className: 'rm-spin' })
                  : h(Icon, { name: 'download', size: 15 }),
                actionBusy ? '正在启动安装…' : busy ? '正在安装…' : needModels || (needPython && pythonCanAuto) ? '一键安装缺失环境' : '暂无可自动安装的项',
              ),
            ),
      ),
    ),
  )
}

/* ---------- Landing page with recorder console and meeting history ---------- */

function HomeView({
  overview,
  loadError,
  consent,
  onConsentChange,
  onStart,
  starting,
  stopping,
  captureConnected,
  onStopOrphan,
  onOpenMeeting,
  onDownloadModels,
  onImportAudio,
  importUpload,
  onOpenSettings,
  onOpenBootstrap,
  onRefresh,
  onRequestDelete,
  deletingId,
  onRetry,
  now,
}) {
  const st = overview && overview.state ? overview.state : null
  const support = (st && st.support) || {}
  const models = (st && st.models) || {}
  const download = (st && st.download) || null
  const bootstrap = (st && st.bootstrap) || null
  const activeId = overview && overview.activeId ? overview.activeId : null
  const meetings = overview && Array.isArray(overview.meetings) ? overview.meetings : []
  const downloading = !!(download && download.active)
  const progressPct =
    download && Number(download.total) > 0
      ? Math.max(0, Math.min(100, Math.round((Number(download.received) / Number(download.total)) * 100)))
      : 0
  const coreReady = models.core === true
  const diarizationReady = models.diarization === true
  const systemSupported = support.systemAudio === true
  const recordingActive = !!activeId || (st && st.status === 'recording')
  const importJob = st && st.importJob && typeof st.importJob === 'object' ? st.importJob : null
  const importJobActive = !!(importJob && importJob.active)
  const uploadActive = !!(importUpload && importUpload.active)
  const uploadFailed = !!(importUpload && importUpload.failed)
  const importBusy = uploadActive || importJobActive
  const importBlocked = recordingActive || starting || stopping || importBusy || !coreReady
  const importInputRef = React.useRef(null)
  const importPct = uploadActive
    ? Math.round(Math.max(0, Math.min(1, Number(importUpload.progress) || 0)) * 100)
    : importJobActive
      ? Math.round(Math.max(0, Math.min(1, Number(importJob.progress) || 0)) * 100)
      : 0
  const importHint = recordingActive
    ? '录音进行中，结束并保存后可导入'
    : !coreReady
      ? '请先在设置中下载语音识别模型'
      : uploadActive
        ? '正在上传音频'
        : importJobActive
          ? '正在解析音频'
          : '支持 WAV、FLAC、MP3、AAC 等格式'
  const importButtonLabel = uploadActive
    ? `上传中 ${importPct}%`
    : importJobActive
      ? `解析中 ${importPct}%`
      : '导入音频解析'
  const importButtonTitle = uploadFailed ? `上次导入失败：${importUpload.error || '请确认音频文件完整后重试'}` : importHint

  function chooseImportFile() {
    if (importBlocked) return
    if (importInputRef.current) importInputRef.current.click()
  }

  function acceptImportFile(file) {
    if (!file || importBlocked || typeof onImportAudio !== 'function') return
    onImportAudio(file)
  }

  const activeBaseRef = React.useRef({ ms: 0, at: Date.now() })
  React.useEffect(() => {
    activeBaseRef.current = { ms: Number(st && st.activeMs) || 0, at: Date.now() }
  }, [st && st.activeMs, st && st.paused, activeId])
  const activeMs =
    activeBaseRef.current.ms +
    (st && st.status === 'recording' && !st.paused ? Math.max(0, now - activeBaseRef.current.at) : 0)

  const envBlocked = !!(bootstrap && (bootstrap.models?.core !== true || bootstrap.python?.ready !== true))
  const startDisabled = !st || !coreReady || !!activeId || starting || stopping || envBlocked
  const startHint = !st
    ? '正在连接本地录音服务'
    : activeId
      ? '已有一段录音正在进行'
      : envBlocked
        ? '请先完成运行环境初始化'
      : !coreReady
        ? '请先下载本地语音模型'
        : '实时转写 · 自动保存 · 本地处理'

  function toggle(source) {
    if (starting) return
    if (source === 'systemAudio' && !systemSupported) return
    onConsentChange({ ...consent, [source]: !consent[source] })
  }

  return h(
    'div',
    { className: 'rm-home-scroll' },
    h(
      'div',
      { className: 'rm-home-inner' },
      h(
        'header',
        { className: 'rm-brand-bar' },
        h(
          'div',
          { className: 'rm-brand' },
          h('div', { className: 'rm-brand-mark' }, h(Icon, { name: 'wave', size: 22, strokeWidth: 2.1 })),
          h(
            'div',
            { className: 'rm-brand-text' },
            h('div', { className: 'rm-brand-name' }, '录音纪要', h('span', { className: 'rm-brand-badge' }, '本地处理')),
            h('div', { className: 'rm-brand-caption' }, '语音转写 · AI 会议纪要'),
          ),
        ),
        h(
          'div',
          { className: 'rm-top-meta' },
          h(
            'span',
            { className: cx('rm-top-pill', st ? 'ok' : 'warn') },
            h(Icon, { name: st ? 'shield' : 'alert', size: 13 }),
            st ? '本地服务已就绪' : loadError ? '本地服务未连接' : '正在连接本地服务',
          ),
          h(
            'span',
            { className: 'rm-top-pill' },
            h(Icon, { name: 'sparkles', size: 13 }),
            'AI 图文纪要',
          ),
          h(
            'button',
            {
              type: 'button',
              className: cx('rm-top-pill rm-top-setup', bootstrap && bootstrap.ready === false && 'warn'),
              onClick: onOpenBootstrap,
              'aria-label': '初始化检查',
              title: '检查模型、Python 运行环境和下载源',
            },
            h(Icon, { name: 'shield', size: 13 }),
            bootstrap && bootstrap.ready === false ? '环境待初始化' : '初始化检查',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'rm-top-pill rm-top-refresh',
              onClick: onRefresh,
              'aria-label': '刷新界面',
              title: '重新加载 DSH 界面，以显示最新版本的插件界面',
            },
            h(Icon, { name: 'refresh', size: 13 }),
            '刷新界面',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'rm-top-pill rm-top-settings',
              onClick: onOpenSettings,
              'aria-label': '全局设置',
              title: '全局设置',
            },
            h(Icon, { name: 'settings', size: 13 }),
            '全局设置',
          ),
        ),
      ),
      h(
        'section',
        { className: 'rm-hero' },
        h(
          'div',
          { className: 'rm-hero-copy' },
          h('div', { className: 'rm-kicker' }, '本地录音与转写'),
          h(
            'h1',
            { className: 'rm-hero-title' },
            '会议录音，',
            h('br', null),
            '转写与纪要一处完成。',
          ),
          h(
            'p',
            { className: 'rm-hero-lead' },
            '开始录音后，左侧实时转写并区分讲话人；右侧同步记录笔记、编辑 Markdown 纪要。会后可生成一份离线可打开的 AI 图文总结。',
          ),
          h(
            'ul',
            { className: 'rm-hero-features' },
            h('li', null, '实时转写'),
            h('li', null, '音量提示'),
            h('li', null, '区分讲话人'),
            h('li', null, '本地保存'),
            h('li', null, 'Markdown 预览'),
            h('li', null, 'AI 图文总结'),
          ),
          loadError
            ? h(
                'div',
                { className: 'rm-error-box', role: 'alert' },
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' } },
                  h('span', null, `连接本地服务失败：${loadError}`),
                  h('button', { type: 'button', className: 'rm-btn ghost small', onClick: onRetry }, h(Icon, { name: 'refresh', size: 14 }), '重试'),
                ),
              )
            : null,
        ),
        h(
          'div',
          { className: 'rm-console-card' },
          h(
            'div',
            { className: 'rm-console-head' },
            h(
              'div',
              null,
              h('div', { className: 'rm-console-eyebrow' }, '准备就绪'),
              h('h2', { className: 'rm-console-title' }, '开始新的录音纪要'),
            ),
            h('div', { className: 'rm-console-stamp' }, '本地处理'),
          ),
          activeId
            ? h(
                'div',
                { className: 'rm-active-banner' },
                h(
                  'span',
                  null,
                  h('strong', null, st && st.paused ? '当前录音已暂停' : '有一段录音正在进行'),
                  ` · 已记录 ${formatClock(activeMs)}`,
                  !captureConnected ? ' · 页面音频采集尚未接入' : '',
                ),
                h(
                  'span',
                  { style: { display: 'inline-flex', gap: 7, flexWrap: 'wrap', flex: 'none' } },
                  h(
                    'button',
                    { type: 'button', className: 'rm-btn accent small', onClick: () => onOpenMeeting(activeId) },
                    captureConnected ? '进入当前录音' : '查看当前录音',
                  ),
                  !captureConnected
                    ? h(
                        'button',
                        { type: 'button', className: 'rm-btn ghost small', disabled: stopping, onClick: onStopOrphan },
                        h(Icon, { name: 'stop', size: 12 }),
                        stopping ? '正在保存…' : '结束并保存',
                      )
                    : null,
                ),
              )
            : null,
          h(
            'button',
            {
              type: 'button',
              className: 'rm-record-btn',
              disabled: startDisabled,
              onClick: onStart,
              title: startHint,
            },
            h(
              'span',
              { className: 'rm-record-btn-icon' },
              starting
                ? h(Icon, { name: 'loading', size: 22, className: 'rm-spin' })
                : h(Icon, { name: 'mic', size: 22 }),
            ),
            h(
              'span',
              { className: 'rm-record-label' },
              starting ? '正在准备录音…' : '开始录音纪要',
              h('span', { className: 'rm-record-hint' }, starting ? '正在获取所需权限，请稍候' : startHint),
            ),
          ),
          h(
            'div',
            { className: 'rm-source-grid' },
            h(
              'label',
              { className: cx('rm-source-card', consent.systemAudio && 'checked', (!systemSupported || starting) && 'disabled') },
              h('input', {
                type: 'checkbox',
                checked: !!consent.systemAudio,
                disabled: !systemSupported || starting,
                onChange: () => toggle('systemAudio'),
                style: { position: 'absolute', opacity: 0, width: 1, height: 1, pointerEvents: 'none' },
              }),
              h('span', { className: 'rm-source-check', 'aria-hidden': true }, consent.systemAudio ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : null),
              h(
                'span',
                { className: 'rm-source-copy' },
                h('span', { className: 'rm-source-name' }, h(Icon, { name: 'system', size: 14 }), '系统声音'),
                h('span', { className: 'rm-source-desc' }, systemSupported ? '会议里播放的声音、线上会议' : '当前设备暂不支持系统声音录制'),
              ),
            ),
            h(
              'label',
              { className: cx('rm-source-card', consent.mic && 'checked', starting && 'disabled') },
              h('input', {
                type: 'checkbox',
                checked: !!consent.mic,
                disabled: starting,
                onChange: () => toggle('mic'),
                style: { position: 'absolute', opacity: 0, width: 1, height: 1, pointerEvents: 'none' },
              }),
              h('span', { className: 'rm-source-check', 'aria-hidden': true }, consent.mic ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : null),
              h(
                'span',
                { className: 'rm-source-copy' },
                h('span', { className: 'rm-source-name' }, h(Icon, { name: 'mic', size: 14 }), '麦克风'),
                h('span', { className: 'rm-source-desc' }, '面对面讨论、我的发言与现场声音'),
              ),
            ),
          ),
          !st
            ? h(
                'div',
                { className: 'rm-model-box' },
                '正在检测本地语音模型与录音能力…',
                loadError ? h('div', { style: { marginTop: 7 } }, '如果刚启动 DSH，请稍候重试。') : null,
              )
            : !coreReady
              ? h(
                  'div',
                  { className: 'rm-model-box' },
                  h(
                    'div',
                    { style: { display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between', flexWrap: 'wrap' } },
                    h('span', null, downloading ? `正在下载本地语音模型${download.label ? ` · ${download.label}` : ''}` : '首次使用前需要下载本地语音模型（语音识别 + 声纹）'),
                    !downloading
                      ? h(
                          'button',
                          { type: 'button', className: 'rm-btn accent small', onClick: () => onDownloadModels(false) },
                          h(Icon, { name: 'download', size: 14 }),
                          '下载本地语音模型',
                        )
                      : null,
                  ),
                  downloading
                    ? h(
                        'div',
                        { className: 'rm-progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': progressPct },
                        h('div', { className: 'rm-progress-bar', style: { width: `${progressPct}%` } }),
                      )
                    : null,
                  downloading && Number(download.total) > 0
                    ? h('div', { style: { marginTop: 5, fontSize: 11, opacity: 0.8 } }, `${formatBytes(download.received)} / ${formatBytes(download.total)} · ${progressPct}%`)
                    : null,
                  download && download.failed
                    ? h('div', { style: { marginTop: 6 } }, `下载失败：${download.label || '请检查网络后重试'}`)
                    : null,
                )
              : h(
                  'div',
                  { className: 'rm-model-box ready' },
                  h(
                    'span',
                    { style: { display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0, lineHeight: 1.5 } },
                    h(Icon, { name: 'shield', size: 14 }),
                    downloading
                      ? `模型安装中${download.label ? ` · ${download.label}` : ''}`
                      : diarizationReady
                        ? '本地语音识别与说话人识别均已就绪'
                        : '本地语音识别已就绪',
                  ),
                  !diarizationReady && !downloading
                    ? h(
                        'button',
                        { type: 'button', className: 'rm-inline-link', onClick: () => onDownloadModels(true) },
                        '安装说话人识别模型',
                      )
                    : downloading && !diarizationReady
                      ? h(
                          'span',
                          { className: 'rm-inline-link', style: { cursor: 'default', textDecoration: 'none' } },
                          Number(download.total) > 0 ? `${progressPct}%` : '稍候',
                        )
                      : null,
                ),
          downloading && coreReady
            ? h(
                'div',
                { className: 'rm-progress', style: { height: 4 } },
                h('div', { className: 'rm-progress-bar', style: { width: `${progressPct}%` } }),
              )
            : null,
          h(
            'div',
            { className: 'rm-console-note' },
            h('span', null, '音频与文字默认保存在本机，使用前请征得会议参与者同意。'),
            h('span', { style: { whiteSpace: 'nowrap' } }, '仅本机保存'),
          ),
        ),
      ),
      h(
        'section',
        { className: 'rm-history' },
        h(
          'div',
          { className: 'rm-section-head' },
          h(
            'div',
            { className: 'rm-section-title-wrap' },
            h('h2', { className: 'rm-section-title' }, '历史录音纪要'),
            h('span', { className: 'rm-count-pill' }, meetings.length),
          ),
          h(
            'div',
            { className: 'rm-history-tools' },
            h(
              'span',
              { className: 'rm-section-sub rm-history-formats', id: 'rm-import-formats' },
              '支持 WAV、FLAC、MP3、AAC 等格式',
            ),
            h('input', {
              ref: importInputRef,
              type: 'file',
              className: 'rm-import-input',
              accept: '.wav,.flac,.mp3,.aac,.m4a,.mp4,.mov,.ogg,.oga,.opus,.wma,.aif,.aiff,.webm,.mkv,audio/*',
              tabIndex: -1,
              'aria-hidden': true,
              onChange: event => {
                const file = event.target.files && event.target.files[0]
                event.target.value = ''
                acceptImportFile(file)
              },
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'rm-btn small rm-history-import-btn',
                onClick: chooseImportFile,
                disabled: importBlocked,
                title: importButtonTitle,
                'aria-describedby': 'rm-import-formats',
                'aria-busy': importBusy || undefined,
              },
              h(Icon, { name: uploadActive ? 'loading' : 'upload', size: 13, className: uploadActive ? 'rm-spin' : undefined }),
              importButtonLabel,
            ),
          ),
        ),
        !overview && !loadError
          ? h(
              'div',
              { className: 'rm-empty-history' },
              h('div', { className: 'rm-empty-art' }, h(Icon, { name: 'loading', size: 28, className: 'rm-spin' })),
              h('div', null, h('h3', { className: 'rm-empty-title' }, '正在翻开之前的记录…'), h('p', { className: 'rm-empty-text' }, '马上就好。')),
            )
          : meetings.length === 0
            ? h(
                'div',
                { className: 'rm-empty-history' },
                h('div', { className: 'rm-empty-art' }, h(Icon, { name: 'wave', size: 32 })),
                h(
                  'div',
                  null,
                  h('h3', { className: 'rm-empty-title' }, '还没有录音纪要'),
                  h('p', { className: 'rm-empty-text' }, '点击右上方的“开始录音纪要”。会议结束后，这里会为你保留逐字稿、Markdown 纪要、笔记与 AI 图文总结。'),
                ),
              )
            : h(
                'ul',
                { className: 'rm-meeting-list' },
                meetings.map(meeting => {
                  const parts = dateParts(meeting.startedAt)
                  const isLiveRow = (activeId && meeting.id === activeId) || meeting.isLive === true
                  const excerpt =
                    String(meeting.excerpt || '').trim() ||
                    (meeting.hasSummary
                      ? '图文纪要已经生成，点击查看详情。'
                      : meeting.hasMinutes
                        ? 'Markdown 纪要与逐字稿已保存，尚未生成 AI 图文总结。'
                        : '逐字稿已自动保存，可以继续补充纪要、笔记或生成 AI 总结。')
                  return h(
                    'li',
                    { key: meeting.id, className: 'rm-meeting-item' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'rm-meeting-row',
                        onClick: () => onOpenMeeting(meeting.id),
                        'aria-label': `查看录音纪要：${meeting.title || '未命名录音纪要'}`,
                      },
                      h(
                        'span',
                        { className: 'rm-date-block' },
                        h('span', { className: 'rm-date-day' }, parts.day),
                        h('span', { className: 'rm-date-month' }, parts.month),
                      ),
                      h(
                        'span',
                        { className: 'rm-row-main' },
                        h(
                          'span',
                          { className: 'rm-row-top' },
                          h('span', { className: 'rm-row-title' }, meeting.title || '未命名录音纪要'),
                          isLiveRow ? h('span', { className: 'rm-chip accent' }, h(Icon, { name: 'wave', size: 11 }), '录音中') : null,
                          meeting.source === 'import'
                            ? h('span', { className: 'rm-chip' }, h(Icon, { name: 'upload', size: 11 }), '导入音频')
                            : null,
                          meeting.hasSummary ? h('span', { className: 'rm-chip green' }, '已生成 AI 纪要') : null,
                          meeting.hasNotes ? h('span', { className: 'rm-chip' }, '含笔记') : null,
                        ),
                        h('span', { className: 'rm-row-excerpt' }, excerpt),
                        h(
                          'span',
                          { className: 'rm-row-meta' },
                          h('span', null, h(Icon, { name: 'clock', size: 13 }), formatDateTime(meeting.startedAt)),
                          h('span', null, '·'),
                          h('span', null, `${Number(meeting.captionCount) || 0} 段逐字稿`),
                          meeting.hasSummary ? null : h('span', null, '·'),
                          meeting.hasSummary ? null : h('span', null, '尚未生成 AI 总结'),
                        ),
                      ),
                      h(
                        'span',
                        { className: 'rm-row-side' },
                        h('span', { className: 'rm-row-duration' }, formatClock((Number(meeting.durationSeconds) || 0) * 1000), h('small', null, 'DURATION')),
                        h(
                          'span',
                          { className: 'rm-row-arrow' },
                          '查看详情',
                          h(Icon, { name: 'arrowRight', size: 14 }),
                        ),
                      ),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'rm-meeting-delete',
                        onClick: () => onRequestDelete(meeting),
                        disabled: recordingActive || starting || stopping || !!deletingId,
                        title:
                          deletingId === meeting.id
                            ? '正在删除…'
                            : recordingActive
                              ? '录音进行中，请先结束并保存录音'
                              : '删除录音纪要',
                        'aria-label': `删除录音纪要：${meeting.title || '未命名录音纪要'}`,
                        'aria-haspopup': 'dialog',
                        'aria-busy': deletingId === meeting.id ? 'true' : undefined,
                      },
                      '删除',
                    ),
                  )
                }),
              ),
      ),
    ),
  )
}

/* ---------- Meeting detail: live transcript + Markdown/notes/AI workspace ---------- */

function DetailView({
  detail,
  overview,
  selectedId,
  captureConnected,
  levelRef,
  stopping,
  onBack,
  onPause,
  onResume,
  onStop,
  onDownloadModels,
  onRefreshDetail,
  pushNotice,
  onOpenMeeting,
  onOpenSettings,
  onRefresh,
  settings,
}) {
  const meeting = detail.meeting || {}
  const captions = asList(detail.captions)
  const speakers = asList(detail.speakers)
  const speakerByKey = new Map(speakers.map(speaker => [speaker.key, speaker]))
  const live = detail.isRecording === true
  const st = (overview && overview.state) || {}
  const paused = live && st.paused === true
  const engine = detail.engine || {}
  const diarizing = engine.diarizing === true
  const diarizingAny = engine.diarizingAny === true
  const [tab, setTab] = React.useState('summary')
  const editorRef = React.useRef(null)
  const [edits] = React.useState(meetingTools.pendingEdits)
  const audioRef = React.useRef(null)
  const pendingSeek = React.useRef(null)
  const [located, setLocated] = React.useState(null)
  const [audioFailed, setAudioFailed] = React.useState(false)
  const [speakerDialog, setSpeakerDialog] = React.useState(null)
  const [speakerSaving, setSpeakerSaving] = React.useState(false)
  const [speakerError, setSpeakerError] = React.useState('')
  const [now, setNow] = React.useState(Date.now())
  const baseRef = React.useRef({ ms: 0, at: Date.now() })
  const scrollRef = React.useRef(null)
  const stickRef = React.useRef(live)
  const routes = (overview && overview.llmRoutes) || (st && st.llmRoutes) || []
  const otherActiveId = overview && overview.activeId && overview.activeId !== selectedId ? overview.activeId : null
  const lastCaption = captions.length > 0 ? captions[captions.length - 1] : null
  const lastCaptionText = lastCaption
    ? `${captionEffectiveText(lastCaption)}${captionIsPartial(lastCaption) ? '…' : ''}`
    : ''

  React.useEffect(() => {
    baseRef.current = { ms: live ? Number(st.activeMs) || 0 : 0, at: Date.now() }
    setNow(Date.now())
  }, [live, st.activeMs, st.paused])

  React.useEffect(() => {
    if (!live) return undefined
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [live])

  React.useEffect(() => {
    if (live) stickRef.current = true
  }, [live])

  React.useEffect(() => {
    if (stickRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [captions.length, lastCaptionText, live])

  const totalMs = live
    ? baseRef.current.ms + (paused ? 0 : Math.max(0, now - baseRef.current.at))
    : (Number(meeting.durationSeconds) || Number(detail.durationSeconds) || 0) * 1000

  function openSpeaker(speaker) {
    setSpeakerError('')
    setSpeakerDialog(speaker)
  }

  function openSpeakerForCaption(caption) {
    if (captionIsPartial(caption)) return
    if (!caption.speakerKey) {
      openSpeaker({
        key: '',
        source: caption.source || null,
        speaker: null,
        name: '',
        label: caption.speakerLabel || sourceLabel(caption.source) || '未标记讲话人',
        assignCaptionId: caption.id,
      })
      return
    }
    const found = speakerByKey.get(caption.speakerKey)
    openSpeaker(
      found || {
        key: caption.speakerKey,
        source: caption.source || null,
        speaker: caption.speaker,
        name: caption.speakerName || '',
        label: caption.speakerLabel || `发言人 ${caption.speaker}`,
      },
    )
  }

  async function saveSpeaker(name, options = {}) {
    if (!speakerDialog || speakerSaving) return
    const dialog = speakerDialog
    setSpeakerSaving(true)
    setSpeakerError('')
    try {
      const result = await saveSpeakerChange(selectedId, dialog, name, options)
      setSpeakerDialog(null)
      await onRefreshDetail()
      const base = result.assigning
        ? name
          ? `已为这段发言标记“${name}”`
          : '已为这段发言指定讲话人'
        : name
          ? `讲话人已标记为“${name}”`
          : '已恢复自动说话人标记'
      if (result.learnError) {
        pushNotice(`${base}，但声纹暂未记住：${result.learnError.message || '请稍后再试'}`, 'info')
      } else if (options.remember === true && name) {
        pushNotice(`${base}，已记住声纹，下次可自动识别`, 'success')
      } else {
        pushNotice(base, 'success')
      }
    } catch (error) {
      setSpeakerError(error.message || '标记失败')
    } finally {
      setSpeakerSaving(false)
    }
  }

  async function handleDiarize() {
    if (diarizingAny) return
    try {
      await apiRequest(`/api/meetings/${encodeURIComponent(selectedId)}/diarize`, { method: 'POST' })
      pushNotice('正在区分讲话人，完成后会自动更新逐字稿', 'info')
      await onRefreshDetail()
    } catch (error) {
      const maybeModelMissing = /模型|model|下载|下载后/i.test(String(error.message || ''))
      pushNotice(
        error.message || '无法开始区分讲话人',
        'error',
        maybeModelMissing
          ? {
              label: '下载模型',
              onClick: () => {
                Promise.resolve(onDownloadModels(true)).catch(() => {})
              },
            }
          : null,
      )
      await onRefreshDetail().catch(() => {})
    }
  }

  const minutesPlaceholder =
    '# 录音纪要\n\n## 会议主题\n\n## 要点与结论\n\n## 待办事项\n\n在左侧查看逐字稿，也可以在这里手动整理，内容会自动保存。'
  const notesPlaceholder = '在这里记录会议中的想法、待办、疑问或关键词。\n\n录音和笔记会自动保存在同一篇纪要中，方便生成 AI 总结时对照。'

  function saveFile(file, content) {
    return edits.track(file, apiRequest(`/api/meetings/${encodeURIComponent(selectedId)}/file`, {
      method: 'PUT',
      body: { name: file, content },
    }).then(() => onRefreshDetail()))
  }

  async function saveCaptionText(captionId, text) {
    const result = await edits.track(`caption:${captionId}`, apiRequest(`/api/meetings/${encodeURIComponent(selectedId)}/caption`, {
      method: 'POST',
      body: { captionId, text },
    }))
    await onRefreshDetail()
    pushNotice('逐字稿已更新', 'success')
    return result
  }

  const tabs = [
    { id: 'summary', label: 'AI 总结', icon: 'sparkles' },
    { id: 'minutes', label: '录音纪要', icon: 'file' },
    { id: 'notes', label: '笔记', icon: 'note' },
  ]
  const jobRunning = detail.job && detail.job.status === 'running'
  const importJob = detail.importJob && typeof detail.importJob === 'object' ? detail.importJob : null
  const importing = detail.isImporting === true || !!(importJob && importJob.active)
  const importFailed = !!(importJob && importJob.failed)
  const importPct = Math.round(Math.max(0, Math.min(1, Number(importJob && importJob.progress) || 0)) * 100)
  const importPhaseText =
    importJob && importJob.phase
      ? ({ loading: '准备音频', vad: '分析语音', transcribe: '转写中', saving: '保存逐字稿' }[importJob.phase] ||
        '正在转写')
      : '正在准备转写'
  const importFailureText =
    (importJob && importJob.message && String(importJob.message).trim()) ||
    ({
      'no-speech': '没有识别到清晰的语音内容',
      'import-busy': '已有音频正在导入，请稍后重试',
      'meeting-busy': '这篇记录正在处理其他任务，请稍后再试',
      'model-missing': '本地语音识别模型尚未就绪',
    }[importJob && importJob.error] ||
      '请检查音频内容，或删除这篇记录后重新导入。')
  const importFailureNoticeRef = React.useRef('')

  React.useEffect(() => {
    if (!importFailed || !importJob) return
    const key = `${selectedId || ''}:${importJob.id || importJob.meetingId || ''}`
    if (!key || importFailureNoticeRef.current === key) return
    importFailureNoticeRef.current = key
    pushNotice(`音频转写未完成：${importFailureText}`, 'error')
  }, [importFailed, importJob, importFailureText, selectedId, pushNotice])

  const transcriptEmpty = captions.length === 0
  const canLocate = !live && detail.audioAvailable && !audioFailed

  function locateCaption(target) {
    const audio = audioRef.current
    const status = meetingTools.locate(target.seconds, audio)
    pendingSeek.current = status === 'pending' ? target : null
    if (status === 'outside' || status === 'unavailable') {
      setLocated(null)
      pushNotice(status === 'outside' ? '这段发言超出了已保存的音频时长' : '无法定位，请检查录音是否可用', 'error')
      return
    }
    setLocated({ ...target, status })
    if (status === 'pending' && audio.networkState !== 2) audio.load()
  }

  async function playLocated(target) {
    const audio = audioRef.current
    try {
      await meetingTools.toggleLocated(target, audio)
    } catch (error) {
      if (error?.name !== 'AbortError' && audioRef.current === audio) pushNotice('无法播放，请检查音频或使用上方播放器重试', 'error')
    }
  }

  return h(
    React.Fragment,
    null,
    h(
      'div',
      { className: 'rm-detail' },
      h(
        'div',
        { className: 'rm-detail-top' },
        h(
          'div',
          { className: 'rm-detail-top-row' },
          h(
            'div',
            { className: 'rm-detail-heading' },
            h(
              'button',
              { type: 'button', className: 'rm-back-btn', onClick: onBack, 'aria-label': '返回录音纪要列表' },
              h(Icon, { name: 'arrowLeft', size: 15 }),
              '会议列表',
            ),
            h(
              'div',
              { className: 'rm-title-wrap' },
              h(
                'div',
                { className: 'rm-title-line' },
                h(TitleEditor, {
                  title: meeting.title || detail.title || '未命名录音纪要',
                  id: selectedId,
                  onSaved: onRefreshDetail,
                  pushNotice,
                }),
              ),
              h(
                'div',
                { className: 'rm-detail-meta' },
                live
                  ? h(
                      'span',
                      { className: cx('rm-live-pill', paused ? 'paused' : 'live') },
                      h('span', { className: 'rm-live-dot' }),
                      paused ? '录音已暂停' : captureConnected ? '录音中' : '录音进行中',
                    )
                  : null,
                h('span', null, formatDateTime(meeting.startedAt || detail.startedAt)),
                h('span', { className: 'dot' }),
                h('span', null, `时长 ${formatClock(totalMs)}`),
                !live && detail.audioGapSeconds > 0 ? h('span', { className: 'rm-asr-warning' },
                  `音频比录音计时短 ${formatClock(detail.audioGapSeconds * 1000)}，请核对录音`) : null,
                !live && detail.stopReason && detail.stopReason !== 'manual' ? h('span', {
                  title: recordingMessage(detail.stopReason),
                }, detail.stopReason === 'time-limit' ? '达到录音上限' : recordingMessage(detail.stopReason)) : null,
                h('span', { className: 'dot' }),
                h('span', null, `${Number(detail.captionCount) || captions.length} 段逐字稿`),
                speakers.length > 0
                  ? h('span', { className: 'dot' })
                  : null,
                speakers.length > 0 ? h('span', null, `${speakers.length} 位讲话人`) : null,
              ),
            ),
          ),
          h(
            'div',
            { className: 'rm-detail-actions' },
            !live && !importing
              ? h(MeetingExportMenu, {
                  id: selectedId,
                  detail, jobRunning, hasTranscript: !transcriptEmpty,
                  hasMinutes: () => tab === 'minutes' && editorRef.current ? editorRef.current.hasText() : Boolean(detail.minutes?.trim()),
                  beforeDownload: async format => {
                    if (format === 'zip' || (format === 'minutes' && tab === 'minutes')) editorRef.current?.flush()
                    await edits.wait(format)
                  },
                  pushNotice,
                })
              : null,
            h(
              'button',
              {
                type: 'button',
                className: 'rm-btn ghost small rm-header-refresh',
                onClick: onRefresh,
                'aria-label': '刷新界面',
                title: '重新加载 DSH 界面，以显示最新版本的插件界面',
              },
              h(Icon, { name: 'refresh', size: 14 }),
              '刷新',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'rm-btn ghost small rm-header-settings',
                onClick: onOpenSettings,
                'aria-label': '全局设置',
              },
              h(Icon, { name: 'settings', size: 14 }),
              '设置',
            ),
            h(
              'span',
              { className: 'rm-clock', 'aria-label': `录音时长 ${formatClock(totalMs)}` },
              h(Icon, { name: 'clock', size: 15, style: { display: 'inline-block', verticalAlign: '-2px', marginRight: 5 } }),
              formatClock(totalMs),
            ),
            live
              ? h(
                  React.Fragment,
                  null,
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'rm-btn ghost small',
                      onClick: onPause,
                      disabled: paused || stopping,
                    },
                    h(Icon, { name: 'pause', size: 14 }),
                    '暂停',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'rm-btn ghost small',
                      onClick: onResume,
                      disabled: !paused || stopping,
                    },
                    h(Icon, { name: 'play', size: 14 }),
                    '继续',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'rm-btn danger small',
                      onClick: onStop,
                      disabled: stopping,
                    },
                    h(Icon, { name: 'stop', size: 12 }),
                    stopping ? '正在保存…' : '结束并保存',
                  ),
                )
              : null,
          ),
        ),
        live
          ? h(
              'div',
              { className: 'rm-detail-livebar' },
              h(
                'div',
                { className: 'rm-detail-livebar-label' },
                h('span', { className: cx('rm-live-dot', captureConnected && !paused && 'live-dot-active') }),
                paused ? '已暂停，不计时' : captureConnected ? '正在聆听' : '录音仍在进行',
                h(
                  'span',
                  { className: 'rm-livebar-note' },
                  paused
                    ? '点击“继续”恢复采集与转写'
                    : captureConnected
                      ? '音量与转写实时更新'
                      : '重新开始录音可接入页面音频',
                ),
              ),
              h(Waveform, {
                levelRef,
                active: live && captureConnected,
                paused: paused || !captureConnected,
                bars: 40,
              }),
            )
          : null,
      ),
      otherActiveId
        ? h(
            'div',
            { className: 'rm-info-box', style: { marginTop: 10, marginBottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 } },
            h('span', null, '另一段录音正在进行，结束并保存后可生成它的 AI 纪要。'),
            h(
              'button',
              { type: 'button', className: 'rm-btn ghost small', onClick: () => onOpenMeeting(otherActiveId) },
              '查看当前录音',
              h(Icon, { name: 'arrowRight', size: 14 }),
            ),
          )
        : null,
      importing
        ? h(
            'div',
            { className: 'rm-import-detail-box', role: 'status' },
            h(
              'div',
              { className: 'rm-import-detail-row' },
              h(Icon, { name: 'upload', size: 15 }),
              h('span', { className: 'rm-import-detail-text' }, '正在导入音频并生成逐字稿', h('small', null, `${importPhaseText}${importPct > 0 ? ` · ${importPct}%` : ''}`)),
              h('span', { className: 'rm-import-detail-pct' }, importPct > 0 ? `${importPct}%` : '处理中'),
            ),
            h(
              'div',
              { className: 'rm-import-progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': importPct },
              h('div', {
                className: cx('rm-import-progress-bar', importPct <= 0 && 'indeterminate'),
                style: importPct > 0 ? { width: `${importPct}%` } : undefined,
              }),
            ),
            h(
              'p',
              { className: 'rm-import-detail-note' },
              importJob && importJob.phase === 'transcribe'
                ? '可以离开页面，后台会继续转写。完成后将自动识别讲话人，然后即可修改逐字稿和生成 AI 总结。'
                : '音频处理完成后会自动识别讲话人，然后即可修改逐字稿和生成 AI 总结。',
            ),
          )
        : importFailed
          ? h(
              'div',
              { className: 'rm-import-detail-box error', role: 'alert' },
              h(
                'div',
                { className: 'rm-import-detail-row' },
                h(Icon, { name: 'alert', size: 15 }),
                h(
                  'span',
                  { className: 'rm-import-detail-text' },
                  '音频转写未完成',
                  h('small', null, importFailureText),
                ),
              ),
            )
          : null,
      h(
        'div',
        { className: 'rm-detail-grid' },
        h(
          'section',
          { className: 'rm-pane rm-transcript-pane', 'aria-label': '录音转写' },
          h(
            'div',
            { className: 'rm-pane-head' },
            h(
              'div',
              { className: 'rm-pane-head-row' },
              h(
                'div',
                { className: 'rm-pane-title' },
                '录音转写',
                h('small', null, live ? '随录音更新' : audioFailed ? '原声加载失败' : !canLocate ? '暂无可播放的录音' :
                  transcriptEmpty ? '原始录音已保存' : '点时间定位，再手动播放'),
              ),
              h(
                'span',
                { className: cx('rm-chip', live && !paused ? 'accent' : paused ? 'amber' : '') },
                h(Icon, { name: live && !paused ? 'wave' : paused ? 'pause' : 'file', size: 11 }),
                live ? (paused ? '已暂停' : '正在记录') : '已保存',
              ),
            ),
            speakers.length > 0
              ? h(
                  'div',
                  { className: 'rm-roster', 'aria-label': '讲话人列表，点击可标记姓名' },
                  speakers.map(speaker =>
                    h(
                      'button',
                      {
                        key: speaker.key,
                        type: 'button',
                        className: 'rm-roster-chip',
                        onClick: () => openSpeaker(speaker),
                        disabled: diarizing,
                        title: `点击标记 ${speaker.label} 的姓名`,
                      },
                      h(Icon, { name: 'users', size: 12 }),
                      h('span', null, speaker.label),
                      h('span', { className: 'rm-roster-count' }, speaker.count),
                      h(Icon, { name: 'edit', size: 10, style: { opacity: 0.55 } }),
                    ),
                  ),
                )
              : null,
          ),
          detail.audioAvailable
            ? h(
                'div',
                { className: 'rm-audio-bar' },
                h(
                  'div',
                  { className: 'rm-audio-shell' },
                  audioFailed ? h('button', {
                    type: 'button', className: 'rm-btn small ghost',
                    onClick: () => { setAudioFailed(false); audioRef.current?.load() },
                  }, '重试加载') : h('span', { className: 'rm-audio-label' }, h(Icon, { name: 'speaker', size: 14 }), '原声回放'),
                  h('audio', {
                    ref: audioRef,
                    'aria-label': '原声回放',
                    controls: true,
                    preload: 'metadata',
                    onLoadedMetadata: () => {
                      setAudioFailed(false)
                      if (pendingSeek.current) locateCaption(pendingSeek.current)
                    },
                    onPlay: () => {
                      pendingSeek.current = null
                      setLocated(current => current && { ...current, status: 'playing' })
                    },
                    onPause: () => setLocated(current => current?.status === 'playing' ? { ...current, status: 'paused' } : current),
                    onEnded: () => setLocated(current => current && { ...current, status: 'ready' }),
                    onSeeking: event => {
                      if (located && located.status !== 'pending' && Math.abs(event.currentTarget.currentTime - located.seconds) > 0.15) setLocated(null)
                    },
                    onError: () => {
                      if (pendingSeek.current) pushNotice('原声加载失败，无法定位到这段发言', 'error')
                      setAudioFailed(true)
                      pendingSeek.current = null
                      setLocated(null)
                    },
                    src: `${API}/api/meetings/${encodeURIComponent(selectedId)}/audio?v=${encodeURIComponent(String(meeting.updatedAt || detail.startedAt || ''))}`,
                  }),
                  h(
                    'a',
                    {
                      className: 'rm-audio-download',
                      href: `${API}/api/meetings/${encodeURIComponent(selectedId)}/audio?download=1`,
                      download: `${String(meeting.title || detail.title || '录音纪要').replace(/[\\/:*?"<>|]/g, '_')}.wav`,
                      title: '下载原始音频（WAV）',
                    },
                    h(Icon, { name: 'download', size: 14 }),
                    '下载音频',
                  ),
                ),
              )
            : null,
          transcriptEmpty
            ? h(
                'div',
                { className: 'rm-empty-pane' },
                h(
                  'div',
                  { className: cx('rm-empty-orb', live && !paused && 'recording') },
                  h(Icon, { name: live ? 'mic' : 'wave', size: 25 }),
                ),
                h(
                  'h3',
                  null,
                  live
                    ? paused
                      ? '录音已暂停'
                      : '正在聆听…'
                    : diarizing
                      ? '正在整理逐字稿…'
                      : '这里还没有逐字稿',
                ),
                h(
                  'p',
                  null,
                  live
                    ? paused
                      ? '当前不会采集音频或转写。点击右上角的“继续”，新内容会继续出现在这里。'
                      : '保持自然说话。识别出的片段会带着时间和讲话人标记，一条一条出现在这里。'
                    : importing
                      ? '正在处理这段音频。转写完成后，逐字稿会自动出现在这里。'
                      : importFailed
                        ? `${importFailureText}。可以删除这篇记录后重新导入音频。`
                        : diarizing
                          ? '逐字稿正在区分讲话人，稍后会自动更新。'
                          : detail.source === 'import'
                            ? '这段音频里没有识别出清晰的语音内容。'
                            : '首次录音需要先下载本地语音模型。若这段录音没有捕获到声音，可以返回首页重新开始一段录音。',
                ),
              )
            : h(
                'div',
                {
                  className: 'rm-transcript-scroll',
                  ref: scrollRef,
                  onScroll: event => {
                    const el = event.currentTarget
                    stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 56
                  },
                  role: 'log',
                  'aria-live': live ? 'polite' : 'off',
                  'aria-relevant': 'additions text',
                },
                captions.map((caption, index) => {
                  const speaker = caption.speakerKey ? speakerByKey.get(caption.speakerKey) : null
                  const label = speaker ? speaker.label : caption.speakerLabel || '讲话人'
                  const seconds = meetingTools.startTime(caption)
                  const clock = seconds === null ? '—' : formatClock(seconds * 1000)
                  const key = caption.id !== undefined ? String(caption.id) : `caption-${index}`
                  const selectable = canLocate && seconds !== null && !captionIsPartial(caption)
                  const selected = selectable && located?.key === key && located.seconds === seconds
                  const playLabel = selected && ({ pending: '正在定位…', ready: '从这里播放', playing: '暂停', paused: '继续播放' })[located.status]
                  return h(
                    'article',
                    {
                      key,
                      className: cx('rm-caption', 'rm-saved-caption', selected && 'located', captionIsPartial(caption) && 'partial'),
                    },
                    selectable ? h('button', {
                      className: 'rm-caption-time rm-caption-seek', type: 'button',
                      'aria-label': `定位到 ${clock}，${label}，不自动播放`,
                      'aria-current': selected ? 'time' : undefined,
                      title: `将原声定位到 ${clock}，不自动播放`,
                      onClick: () => locateCaption({ key, seconds }),
                    }, clock) : h('span', { className: 'rm-caption-time' }, clock),
                    h(
                      'div',
                      { className: 'rm-caption-body' },
                      h(
                        'div',
                        { className: 'rm-caption-speaker-row' },
                        selected ? h('button', {
                          type: 'button', className: 'rm-play-located', disabled: located.status === 'pending',
                          'aria-label': `${playLabel}，起点 ${clock}`, onClick: () => playLocated(located),
                        }, h(Icon, { name: located.status === 'playing' ? 'pause' : 'play', size: 14 }), playLabel) : null,
                        h(
                          'button',
                          {
                            type: 'button',
                            className: cx('rm-speaker-btn', !caption.speakerKey && 'unassigned'),
                            disabled: diarizing || captionIsPartial(caption),
                            onClick: () => openSpeakerForCaption(caption),
                            title: captionIsPartial(caption)
                              ? '等这句识别完成后再标记讲话人'
                              : caption.speakerKey
                                ? '点击标记讲话人姓名'
                                : '点击为这段发言指定讲话人',
                          },
                          caption.speakerKey ? h(Icon, { name: 'users', size: 11 }) : null,
                          label,
                          !captionIsPartial(caption)
                            ? h(Icon, { name: 'edit', size: 10, style: { opacity: 0.55 } })
                            : null,
                        ),
                        caption.source ? h('span', { className: 'rm-source-tag' }, sourceLabel(caption.source)) : null,
                        captionWasCorrected(caption)
                          ? h(
                              'span',
                              {
                                className: 'rm-ai-badge',
                                title: `已由 AI 结合上下文校正。原识别：${String(caption.text || '')}`,
                              },
                              h(Icon, { name: 'sparkles', size: 10 }),
                              'AI 已校正',
                            )
                          : null,
                      ),
                      h(EditableCaptionText, {
                        caption, edits,
                        disabled: diarizing,
                        disabledReason: diarizing ? '正在区分讲话人，完成后再编辑文字' : '',
                        onSave: saveCaptionText,
                      }),
                    ),
                  )
                }),
              ),
          diarizing
            ? h(
                'div',
                { className: 'rm-diarize-bar' },
                h(
                  'span',
                  { style: { display: 'inline-flex', alignItems: 'center', gap: 7 } },
                  h(Icon, { name: 'loading', size: 14, className: 'rm-spin' }),
                  '正在区分讲话人，稍后自动更新逐字稿…',
                ),
              )
            : !live && captions.length > 0 && !detail.diarized
              ? h(
                  'div',
                  { className: 'rm-diarize-bar', style: { background: 'rgba(248,244,236,.62)', color: 'var(--rm-muted)' } },
                  h('span', null, diarizingAny ? '另一场录音正在区分讲话人，稍后即可处理本篇' : '这段文字还没有区分讲话人'),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'rm-btn ghost small',
                      disabled: diarizingAny,
                      onClick: handleDiarize,
                    },
                    h(Icon, { name: 'users', size: 13 }),
                    diarizingAny ? '等待后台完成' : '识别讲话人',
                  ),
                )
              : null,
          h(
            'div',
            { className: 'rm-pane-status' },
            h(Icon, { name: live ? 'shield' : 'check', size: 13 }),
            h('span', { className: 'grow' }, live ? '逐字稿会自动保存在本地' : '逐字稿已保存在本机'),
            h('span', null, `${captions.length} 段 · 双击文字可编辑`),
          ),
        ),
        h(
          'section',
          { className: 'rm-pane rm-work-pane', 'aria-label': '会议工作区' },
          h(
            'div',
            { className: 'rm-work-tabs', role: 'tablist', 'aria-label': '纪要工作区标签' },
            tabs.map(item =>
              h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': tab === item.id,
                  className: cx('rm-tab', tab === item.id && 'active'),
                  onClick: () => setTab(item.id),
                },
                h(Icon, { name: item.icon, size: 15 }),
                item.label,
                item.id === 'summary' && jobRunning
                  ? h('span', { className: 'rm-tab-count' }, '生成中')
                  : item.id === 'summary' && detail.hasSummary
                    ? h('span', { className: 'rm-tab-dot' })
                    : item.id === 'minutes' && detail.hasMinutes
                      ? h('span', { className: 'rm-tab-dot' })
                      : item.id === 'notes' && String(detail.notes || '').trim()
                        ? h('span', { className: 'rm-tab-dot' })
                        : null,
              ),
            ),
          ),
          h(
            'div',
            { className: 'rm-work-body' },
            tab === 'summary'
              ? h(SummaryPanel, {
                  detail,
                  id: selectedId,
                  routes,
                  settings,
                  onRefresh: onRefreshDetail,
                  pushNotice,
                })
              : tab === 'minutes'
                ? h(MarkdownEditor, {
                    key: `${selectedId}-minutes`,
                    exportRef: editorRef, edits,
                    initialContent: detail.minutes || '',
                    onSave: content => saveFile('minutes.md', content),
                    placeholder: minutesPlaceholder,
                    emptyPlaceholder: '还没有录音纪要。点击“编辑”即可开始撰写，支持标题、表格、任务清单与 Mermaid 图表。',
                    variant: 'minutes',
                  })
                : h(MarkdownEditor, {
                    key: `${selectedId}-notes`,
                    exportRef: editorRef, edits,
                    noteId: selectedId,
                    initialContent: detail.notes || '',
                    onSave: content => saveFile('notes.md', content),
                    placeholder: notesPlaceholder,
                    emptyPlaceholder: '还没有笔记。切换到“编辑”即可开始记录。',
                    variant: 'notes',
                  }),
          ),
        ),
      ),
    ),
    speakerDialog
      ? h(SpeakerDialog, {
          speaker: speakerDialog,
          speakers: asList(detail.speakers),
          meetingTitle: meeting.title || detail.title || '',
          onClose: () => {
            if (!speakerSaving) setSpeakerDialog(null)
          },
          onSave: saveSpeaker,
          saving: speakerSaving,
          error: speakerError,
        })
      : null,
  )
}

function MeetingExportMenu({ id, detail, jobRunning, hasTranscript, hasMinutes, beforeDownload, pushNotice }) {
  const [open, setOpen] = React.useState(false)
  const [busy, setBusy] = React.useState('')
  const wrapRef = React.useRef(null)
  const triggerRef = React.useRef(null)
  const popRef = React.useRef(null)

  React.useLayoutEffect(() => {
    if (!open) return undefined
    const pop = popRef.current
    const trigger = triggerRef.current
    if (pop.showPopover) {
      pop.setAttribute('popover', 'manual')
      pop.showPopover()
    }
    function place() {
      const rect = trigger.getBoundingClientRect()
      const y = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - pop.offsetHeight - 8))
      const x = Math.max(8, Math.min(rect.right - pop.offsetWidth, window.innerWidth - pop.offsetWidth - 8))
      pop.style.top = `${y}px`
      pop.style.left = `${x}px`
    }
    place()
    const items = () => [...pop.querySelectorAll('button:not(:disabled)')]
    ;(items()[0] || pop).focus({ preventScroll: true })
    function closeOutside(event) {
      if (!wrapRef.current?.contains(event.target)) setOpen(false)
    }
    function onKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        trigger.focus()
      } else if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key) && pop.contains(event.target)) {
        const options = items()
        if (!options.length) return
        event.preventDefault()
        const index = options.indexOf(document.activeElement)
        const step = event.key === 'ArrowDown' ? 1 : -1
        options[event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 :
          (index + step + options.length) % options.length].focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', onKey, true)
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', onKey, true)
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
      if (pop.isConnected && pop.hidePopover) pop.hidePopover()
    }
  }, [open])

  async function download(format) {
    if (busy) return
    triggerRef.current.focus()
    setOpen(false)
    setBusy(format)
    try {
      await beforeDownload(format)
      const route = `/api/meetings/${encodeURIComponent(id)}/export?format=${format}`
      if (format === 'zip') {
        const info = await apiRequest(`${route}&check=1`)
        if (!triggerRef.current) return
        // Let the download manager stream WAV data to disk, not into a Blob.
        const link = document.createElement('a')
        link.href = `${API}${route}`
        link.download = info.filename
        document.body.appendChild(link)
        link.click()
        link.remove()
        const missing = info.missing.length ? `未包含：${info.missing.join('、')}。` : ''
        pushNotice(`已请求下载 ZIP（${formatBytes(info.length)}）。${missing}完整解压后打开 index.html。`, 'info')
        return
      }
      const response = await fetch(`${API}${route}`, {
        credentials: 'same-origin',
      })
      if (!response.ok) {
        let message = `导出失败（${response.status}）`
        try {
          const data = await response.json()
          if (data && typeof data.error === 'string' && data.error) message = data.error
        } catch {}
        throw new Error(message)
      }
      const blob = await response.blob()
      if (!triggerRef.current) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      const name = /filename\*=UTF-8''([^;]+)/i.exec(response.headers.get('content-disposition') || '')
      const fallback = { summary: 'AI总结.html', minutes: '录音纪要.md', docx: '逐字稿.docx', markdown: '逐字稿.md' }
      link.href = url
      link.download = name ? decodeURIComponent(name[1]) : fallback[format]
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      pushNotice(`已请求下载 ${link.download}`, 'success')
    } catch (error) {
      pushNotice(error && error.message ? error.message : '导出失败，请重试', 'error')
    } finally {
      setBusy('')
    }
  }

  function option(format, label, hint, reason) {
    return h('button', {
      type: 'button', className: 'rm-export-option', disabled: Boolean(reason), onClick: () => download(format),
    }, h('strong', null, label), h('small', null, reason || hint))
  }
  const waiting = jobRunning && 'AI 总结生成中，请稍候'
  return h(
    'div',
    { className: 'rm-export-wrap', ref: wrapRef },
    h(
      'button',
      {
        type: 'button',
        ref: triggerRef,
        className: 'rm-btn ghost small rm-export-toggle',
        'aria-expanded': open,
        'aria-disabled': Boolean(busy),
        title: '导出 AI 总结、录音纪要、逐字稿或完整资料',
        onClick: () => { if (!busy) setOpen(value => !value) },
      },
      h(Icon, { name: 'download', size: 14 }),
      busy ? '正在准备…' : '导出会议纪要',
      h(Icon, { name: 'chevronDown', size: 12, style: { opacity: 0.55 } }),
    ),
    open
      ? h(
          'div',
          { className: 'rm-export-pop', ref: popRef, role: 'group', tabIndex: -1, 'aria-label': '选择导出内容' },
          option('summary', '仅导出 AI 总结', '离线 HTML，不含原声和笔记', waiting || (!detail.hasSummary && '请先生成 AI 总结')),
          option('minutes', '仅导出录音纪要', 'Markdown，保留手动编辑的内容', waiting || (!hasMinutes() && '请先撰写或生成录音纪要')),
          option('zip', '全部导出（ZIP）', `打包已有的总结、纪要、笔记和图片、逐字稿${detail.audioAvailable ? '，含原声录音' : '，无原声录音'}`, waiting),
          hasTranscript ? h('div', { className: 'rm-export-transcript' },
            h('span', null, '导出逐字稿'),
            h('button', { type: 'button', onClick: () => download('docx') }, 'Word'),
            h('button', { type: 'button', onClick: () => download('markdown') }, 'Markdown')) : null,
        )
      : null,
  )
}

/* ---------- Live recording workspace: controls on the left, notes on the right ---------- */

function LiveSourceToggle({ kind, checked, pending, disabled, onToggle }) {
  const meta =
    kind === 'mic'
      ? { label: '麦克风', desc: '面对面讨论、我的发言与现场声音', icon: 'mic' }
      : { label: '系统录音', desc: '会议里播放的声音、线上会议', icon: 'speaker' }
  return h(
    'button',
    {
      type: 'button',
      role: 'switch',
      'aria-checked': checked,
      'aria-label': meta.label,
      className: cx('rm-source-switch', checked && 'on', pending && 'pending'),
      disabled,
      onClick: () => onToggle(kind, !checked),
      title: pending
        ? '正在切换，请稍候…'
        : disabled
          ? '页面尚未接入录音，请返回列表继续当前录音'
          : checked
            ? `关闭${meta.label}`
            : `打开${meta.label}`,
    },
    h('span', { className: 'rm-source-switch-icon' }, h(Icon, { name: meta.icon, size: 16 })),
    h(
      'span',
      { className: 'rm-source-switch-copy' },
      h('span', { className: 'rm-source-switch-label' }, meta.label),
      h('span', { className: 'rm-source-switch-desc' }, pending ? '正在切换…' : meta.desc),
    ),
    h('span', { className: cx('rm-switch', checked && 'on'), 'aria-hidden': true }, h('span', null)),
  )
}

function LiveRecordingView({
  detail,
  overview,
  selectedId,
  settings,
  captureConnected,
  levelRef,
  stopping,
  sources,
  sourcePending,
  onToggleSource,
  onToggleOverlay,
  overlayPending,
  onOpenSettings,
  onRefresh,
  onBack,
  onPause,
  onResume,
  onStop,
  onRefreshDetail,
  pushNotice,
}) {
  const meeting = detail.meeting || {}
  const [updates, setUpdates] = React.useState([])
  // Do not rebuild several hours of transcript for every clock tick. Keep the
  // current slice anchored while reading or editing an earlier line.
  const [historyStart, setHistoryStart] = React.useState(null)
  React.useEffect(() => {
    const receive = (caption, dir) => {
      if (!caption || basename(dir || '') !== selectedId) return
      setUpdates(previous => [...previous.filter(item => item.id !== caption.id).slice(-15), caption])
    }
    captureBridge.receive = receive
    return () => { if (captureBridge.receive === receive) captureBridge.receive = null }
  }, [selectedId])
  const captions = React.useMemo(() => {
    const list = asList(detail.captions)
    if (!updates.length) return list
    const merged = new Map(list.map(c => [c.id, c]))
    for (const item of updates) {
      const saved = merged.get(item.id)
      if (saved && (!captionIsPartial(saved) || (captionIsPartial(item) && saved.at >= item.at))) continue
      merged.set(item.id, { ...saved, ...item, partial: captionIsPartial(item) })
    }
    return [...merged.values()].sort((a, b) => a.t0 - b.t0 || a.seq - b.seq)
  }, [detail.captions, updates])
  const speakers = asList(detail.speakers)
  const speakerByKey = new Map(speakers.map(speaker => [speaker.key, speaker]))
  const st = (overview && overview.state) || {}
  const paused = st.paused === true
  const issue = st.captureIssue || captureBridge.controller?.issue
  const [now, setNow] = React.useState(Date.now())
  const [speakerDialog, setSpeakerDialog] = React.useState(null)
  const [speakerSaving, setSpeakerSaving] = React.useState(false)
  const [speakerError, setSpeakerError] = React.useState('')
  const baseRef = React.useRef({ ms: Number(st.activeMs) || 0, at: Date.now() })
  const scrollRef = React.useRef(null)
  const stickRef = React.useRef(true)
  const lastCaption = captions.length > 0 ? captions[captions.length - 1] : null
  const lastCaptionText = lastCaption
    ? `${captionEffectiveText(lastCaption)}${captionIsPartial(lastCaption) ? '…' : ''}`
    : ''

  React.useEffect(() => {
    baseRef.current = { ms: Number(st.activeMs) || 0, at: Date.now() }
    setNow(Date.now())
  }, [st.activeMs, paused])

  React.useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [])

  React.useEffect(() => {
    if (stickRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [captions.length, lastCaptionText])

  const totalMs = baseRef.current.ms + (paused ? 0 : Math.max(0, now - baseRef.current.at))
  const firstRow = historyStart ?? Math.max(0, captions.length - 120)
  const currentSources = sources || { mic: true, systemAudio: false }
  const switchLocked = !captureConnected || stopping || !!sourcePending
  const overlayEnabled = !!(settings && settings.overlayEnabled === true)
  const notesPlaceholder =
    '在这里记录会议中的想法、待办、疑问或关键词。\n\n录音和笔记会自动保存在同一篇纪要中，方便生成 AI 总结时对照。'

  function openSpeaker(speaker) {
    setSpeakerError('')
    setSpeakerDialog(speaker)
  }

  function openSpeakerForCaption(caption) {
    if (captionIsPartial(caption)) return
    if (!caption.speakerKey) {
      openSpeaker({
        key: '',
        source: caption.source || null,
        speaker: null,
        name: '',
        label: caption.speakerLabel || sourceLabel(caption.source) || '未标记讲话人',
        assignCaptionId: caption.id,
      })
      return
    }
    const found = speakerByKey.get(caption.speakerKey)
    openSpeaker(
      found || {
        key: caption.speakerKey,
        source: caption.source || null,
        speaker: caption.speaker,
        name: caption.speakerName || '',
        label: caption.speakerLabel || `发言人 ${caption.speaker}`,
      },
    )
  }

  async function saveSpeaker(name, options = {}) {
    if (!speakerDialog || speakerSaving) return
    const dialog = speakerDialog
    setSpeakerSaving(true)
    setSpeakerError('')
    try {
      const result = await saveSpeakerChange(selectedId, dialog, name, options)
      setSpeakerDialog(null)
      await onRefreshDetail()
      const base = result.assigning
        ? name
          ? `已为这段发言标记“${name}”`
          : '已为这段发言指定讲话人'
        : name
          ? `讲话人已标记为“${name}”`
          : '已恢复自动说话人标记'
      if (result.learnError) {
        pushNotice(`${base}，但声纹暂未记住：${result.learnError.message || '请稍后再试'}`, 'info')
      } else if (options.remember === true && name) {
        pushNotice(`${base}，已记住声纹，下次可自动识别`, 'success')
      } else {
        pushNotice(base, 'success')
      }
    } catch (error) {
      setSpeakerError(error.message || '标记失败')
    } finally {
      setSpeakerSaving(false)
    }
  }

  async function saveCaptionText(captionId, text) {
    const result = await apiRequest(`/api/meetings/${encodeURIComponent(selectedId)}/caption`, {
      method: 'POST',
      body: { captionId, text },
    })
    await onRefreshDetail()
    pushNotice('逐字稿已更新', 'success')
    return result
  }

  function saveNotes(content) {
    return apiRequest(`/api/meetings/${encodeURIComponent(selectedId)}/file`, {
      method: 'PUT',
      body: { name: 'notes.md', content },
    }).then(() => onRefreshDetail())
  }

  const leftPane = h(
    'section',
    { className: 'rm-pane rm-live-pane', 'aria-label': '录音控制与实时转写' },
    h(
      'div',
      { className: 'rm-live-console' },
      h(
        'div',
        { className: 'rm-live-console-top' },
        h(
          'div',
          { className: 'rm-live-console-main' },
          h(
            'div',
            { className: cx('rm-live-state', (paused || issue || !captureConnected) && 'paused') },
            h('span', { className: 'rm-live-dot' }),
            paused ? '录音已暂停' : !captureConnected ? '未连接采集端' : issue ? '采集异常' : '正在录音',
          ),
          h(
            'div',
            { className: 'rm-live-timer', 'aria-label': `录音时长 ${formatClock(totalMs)}` },
            formatClock(totalMs),
          ),
          h(
            'p',
            { className: 'rm-live-hint' },
            !captureConnected ? '请检查原录音页面，未接入时此页不会采集声音。'
              : paused ? '已暂停采集，自动结束时间不变。'
                : `${issue ? recordingMessage(issue) : ''}已收到音频 ${formatClock(st.receivedMs || 0)}。`,
            st.recordingDeadline ? ` ${new Date(st.recordingDeadline).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })} 自动结束并保存。` : '',
          ),
        ),
        h('span', { className: 'rm-live-local' }, h(Icon, { name: 'shield', size: 12 }), '本地处理'),
      ),
      h(
        'div',
        { className: 'rm-live-wave-box' },
        h(Waveform, {
          levelRef,
          active: captureConnected && !paused && !issue,
          paused: paused || !captureConnected || !!issue,
          bars: 72,
          tall: true,
        }),
      ),
      h(
        'div',
        { className: 'rm-live-controls', role: 'group', 'aria-label': '录音控制' },
        h(
          'button',
          {
            type: 'button',
            className: cx('rm-btn rm-live-control', !paused && 'accent'),
            onClick: onPause,
            disabled: paused || stopping,
          },
          h(Icon, { name: 'pause', size: 14 }),
          '暂停',
        ),
        h(
          'button',
          {
            type: 'button',
            className: cx('rm-btn rm-live-control', paused && 'accent'),
            onClick: onResume,
            disabled: !paused || stopping,
          },
          h(Icon, { name: 'play', size: 14 }),
          '继续',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-btn danger rm-live-control rm-live-stop',
            onClick: onStop,
            disabled: stopping,
          },
          h(Icon, { name: stopping ? 'loading' : 'stop', size: 12, className: stopping ? 'rm-spin' : undefined }),
          stopping ? '正在保存…' : '结束并保存',
        ),
      ),
      h(
        'div',
        { className: 'rm-live-sources' },
        h(
          'div',
          { className: 'rm-live-sources-head' },
          h('span', { className: 'rm-live-sources-title' }, '录音来源'),
          h(
            'span',
            { className: 'rm-live-sources-note' },
            captureConnected ? '录音中可随时开关，至少保留一项' : '当前未接入页面音频',
          ),
        ),
        h(
          'div',
          { className: 'rm-live-source-grid' },
          LiveSourceToggle({
            kind: 'systemAudio',
            checked: !!currentSources.systemAudio,
            pending: sourcePending === 'systemAudio',
            disabled: switchLocked,
            onToggle: onToggleSource,
          }),
          LiveSourceToggle({
            kind: 'mic',
            checked: !!currentSources.mic,
            pending: sourcePending === 'mic',
            disabled: switchLocked,
            onToggle: onToggleSource,
          }),
        ),
      ),
    ),
    h(
      'div',
      { className: 'rm-live-transcript-head' },
      h(
        'div',
        { className: 'rm-pane-title' },
        '实时转写',
        h('small', null, paused ? '录音已暂停' : '实时转写 · 自动更新'),
      ),
      h(
        'div',
        { className: 'rm-live-head-chips' },
        settings.aiCorrect === true
          ? h(
              'span',
              {
                className: 'rm-chip rm-ai-chip',
                title: '已开启 AI 实时校正：系统会结合上下文修订已识别的内容',
              },
              h(Icon, { name: 'sparkles', size: 11 }),
              'AI 校订',
            )
          : null,
        h(
          'span',
          { className: cx('rm-chip', paused ? 'amber' : 'accent') },
          h(Icon, { name: paused ? 'pause' : 'wave', size: 11 }),
          paused ? '已暂停' : issue || !captureConnected ? '请检查采集' : '正在记录',
        ),
      ),
    ),
    speakers.length > 0
      ? h(
          'div',
          { className: 'rm-roster rm-live-roster', 'aria-label': '实时讲话人，点击可标记姓名' },
          speakers.map(speaker =>
            h(
              'button',
              {
                key: speaker.key,
                type: 'button',
                className: 'rm-roster-chip',
                onClick: () => openSpeaker(speaker),
                disabled: stopping || speakerSaving,
                title: `点击标记 ${speaker.label} 的姓名`,
              },
              h(Icon, { name: 'users', size: 12 }),
              h('span', null, speaker.label),
              h('span', { className: 'rm-roster-count' }, speaker.count),
              h(Icon, { name: 'edit', size: 10 }),
            ),
          ),
        )
      : null,
    captions.length === 0
      ? h(
          'div',
          { className: 'rm-empty-pane rm-live-empty' },
          h(
            'div',
            { className: cx('rm-empty-orb', !paused && captureConnected && 'recording') },
            h(Icon, { name: paused ? 'pause' : 'mic', size: 25 }),
          ),
          h('h3', null, paused ? '录音已暂停' : issue || !captureConnected ? '请检查采集状态' : '正在聆听…'),
          h(
            'p',
            null,
            paused
              ? '当前不会采集音频或转写。点击“继续”，新内容会继续出现在这里。'
              : issue ? recordingMessage(issue) : '保持自然说话。文字会边识别边出现，稍后自动校正并标记讲话人。',
          ),
        )
      : h(
          'div',
          {
            className: 'rm-transcript-scroll rm-live-transcript-scroll',
            ref: scrollRef,
            onFocus: () => setHistoryStart(firstRow),
            onScroll: event => {
              const el = event.currentTarget
              stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 56
              if (!stickRef.current) setHistoryStart(firstRow)
              else if (!el.contains(document.activeElement)) setHistoryStart(null)
            },
            role: 'log',
            'aria-live': 'polite',
            'aria-relevant': 'additions text',
          },
          firstRow > 0 && h('button', {
            className: 'rm-btn small', type: 'button', onClick: () => {
              stickRef.current = false
              setHistoryStart(Math.max(0, firstRow - 120))
            },
          }, `查看更早的发言（还有 ${firstRow} 段）`),
          captions.slice(firstRow).map((caption, index) => {
            const speaker = caption.speakerKey ? speakerByKey.get(caption.speakerKey) : null
            const label = speaker
              ? speaker.label
              : caption.speakerLabel || (caption.speaker ? `发言人 ${caption.speaker}` : '讲话人')
            const t0 = Number(caption.t0) || Number(caption.start) || 0
            return h(
              'article',
              {
                key: caption.id !== undefined ? String(caption.id) : `caption-${index}`,
                className: cx(
                  'rm-caption',
                  (caption.partial === true || caption.interim === true || caption.final === false) && 'partial',
                ),
              },
              h('span', { className: 'rm-caption-time' }, formatClock(t0 * 1000)),
              h(
                'div',
                { className: 'rm-caption-body' },
                h(
                  'div',
                  { className: 'rm-caption-speaker-row' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: cx(
                        'rm-caption-speaker-label rm-speaker-btn rm-live-speaker-btn',
                        !caption.speakerKey && 'unassigned',
                      ),
                      onClick: () => openSpeakerForCaption(caption),
                      disabled: stopping || speakerSaving || captionIsPartial(caption),
                      title: captionIsPartial(caption)
                        ? '等这句识别完成后再标记讲话人'
                        : caption.speakerKey
                          ? `点击标记 ${label} 的姓名`
                          : '点击为这段发言指定讲话人',
                    },
                    h(Icon, { name: 'users', size: 11 }),
                    label,
                    !captionIsPartial(caption) ? h(Icon, { name: 'edit', size: 10 }) : null,
                  ),
                  caption.source ? h('span', { className: 'rm-source-tag' }, sourceLabel(caption.source)) : null,
                  captionWasCorrected(caption)
                    ? h(
                        'span',
                        {
                          className: 'rm-ai-badge',
                          title: `已由 AI 结合上下文校正。原识别：${String(caption.text || '')}`,
                        },
                        h(Icon, { name: 'sparkles', size: 10 }),
                        'AI 已校正',
                      )
                    : null,
                ),
                h(EditableCaptionText, {
                      caption,
                      disabled: stopping,
                      disabledReason: stopping ? '正在结束并保存录音，请稍候' : '',
                      onSave: saveCaptionText,
                    }),
              ),
            )
          }),
        ),
    h(
      'div',
      { className: 'rm-pane-status' },
      h(Icon, { name: 'shield', size: 13 }),
      h('span', { className: 'grow' }, '逐字稿会自动保存在本地'),
      h('span', null, `${captions.length} 段 · 双击文字可编辑`),
    ),
  )

  const rightPane = h(
    'section',
    { className: 'rm-pane rm-work-pane rm-live-notes', 'aria-label': '会议笔记' },
    h(
      'div',
      { className: 'rm-live-notes-head' },
      h('div', { className: 'rm-pane-title' }, h(Icon, { name: 'note', size: 15 }), '会议笔记'),
      h('span', { className: 'rm-live-notes-sub' }, '可直接粘贴截图'),
    ),
    h(
      'div',
      { className: 'rm-work-body rm-live-notes-body' },
      h(MarkdownEditor, {
        key: `${selectedId}-live-notes`,
        noteId: selectedId,
        initialContent: detail.notes || '',
        onSave: saveNotes,
        placeholder: notesPlaceholder,
        emptyPlaceholder: '还没有笔记。在右侧记录会议中的想法、待办、疑问或关键词。',
        variant: 'notes',
      }),
    ),
  )

  return h(
    React.Fragment,
    null,
    h(
      'div',
      { className: 'rm-detail rm-live-view' },
    h(
      'div',
      { className: 'rm-detail-top' },
      h(
        'div',
        { className: 'rm-detail-top-row' },
        h(
          'div',
          { className: 'rm-detail-heading' },
          h(
            'button',
            { type: 'button', className: 'rm-back-btn', onClick: onBack, 'aria-label': '返回录音纪要列表' },
            h(Icon, { name: 'arrowLeft', size: 15 }),
            '会议列表',
          ),
          h(
            'div',
            { className: 'rm-title-wrap' },
            h(
              'div',
              { className: 'rm-title-line' },
              h(TitleEditor, {
                title: meeting.title || detail.title || '未命名录音纪要',
                id: selectedId,
                onSaved: onRefreshDetail,
                pushNotice,
              }),
            ),
            h(
              'div',
              { className: 'rm-detail-meta' },
              h(
                'span',
                { className: cx('rm-live-pill', paused ? 'paused' : 'live') },
                h('span', { className: 'rm-live-dot' }),
                paused ? '录音已暂停' : '录音中',
              ),
              h('span', null, formatDateTime(meeting.startedAt || detail.startedAt)),
              h('span', { className: 'dot' }),
              h('span', null, `${captions.length} 段逐字稿`),
              speakers.length > 0 ? h('span', { className: 'dot' }) : null,
              speakers.length > 0 ? h('span', null, `${speakers.length} 位讲话人`) : null,
            ),
          ),
        ),
        h(
          'div',
          { className: 'rm-detail-actions rm-live-savehint' },
          h('span', { className: 'rm-live-save-note' }, h(Icon, { name: 'shield', size: 13 }), '录音与笔记实时保存在本机'),
          h(
            'button',
            {
              type: 'button',
              className: 'rm-btn ghost small rm-header-refresh',
              onClick: onRefresh,
              'aria-label': '刷新界面',
              title: '重新加载 DSH 界面，以显示最新版本的插件界面',
            },
            h(Icon, { name: 'refresh', size: 14 }),
            '刷新',
          ),
          h(
            'button',
            {
              type: 'button',
              className: cx('rm-btn ghost small rm-overlay-toggle', overlayEnabled && 'is-on'),
              onClick: onToggleOverlay,
              disabled: !!overlayPending || stopping,
              'aria-pressed': overlayEnabled,
              'aria-label': overlayEnabled ? '关闭字幕浮窗' : '开启字幕浮窗',
              title: overlayEnabled ? '当前录音会显示桌面字幕浮窗，点击隐藏' : '当前不显示桌面字幕浮窗，点击开启',
            },
            h(Icon, { name: overlayEnabled ? 'note' : 'note', size: 14 }),
            overlayEnabled ? '字幕浮窗：开' : '字幕浮窗：关',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'rm-btn ghost small rm-header-settings',
              onClick: onOpenSettings,
              'aria-label': '全局设置',
            },
            h(Icon, { name: 'settings', size: 14 }),
            '设置',
          ),
        ),
      ),
    ),
      h('div', { className: 'rm-live-grid' }, leftPane, rightPane),
    ),
    speakerDialog
      ? h(SpeakerDialog, {
          speaker: speakerDialog,
          speakers: asList(detail.speakers),
          meetingTitle: meeting.title || detail.title || '',
          onClose: () => {
            if (!speakerSaving) setSpeakerDialog(null)
          },
          onSave: saveSpeaker,
          saving: speakerSaving,
          error: speakerError,
        })
      : null,
  )
}

/* ---------- Global settings ---------- */

const SETTINGS_SECTIONS = [
  { id: 'models', index: '01', label: '本地模型', hint: '识别、断句与说话人', icon: 'wave' },
  { id: 'audio', index: '02', label: '音频与远场', hint: '输入设备与拾音增强', icon: 'mic' },
  { id: 'correct', index: '03', label: 'AI 纠错', hint: '实时字幕的上下文校订', icon: 'sparkles' },
  { id: 'minutes', index: '04', label: 'AI 纪要', hint: '图文总结的模型与提示词', icon: 'file' },
  { id: 'speakers', index: '05', label: '说话人', hint: '人数、声纹与命名', icon: 'users' },
  { id: 'overlay', index: '06', label: '浮窗', hint: '录音控制与字幕显示', icon: 'note' },
]

function SettingsToggle({ id, checked, onChange, label, hint, disabled }) {
  return h(
    'label',
    { className: cx('rm-settings-check', disabled && 'disabled'), htmlFor: id },
    h('input', {
      id,
      type: 'checkbox',
      checked: !!checked,
      disabled: !!disabled,
      onChange: event => onChange(event.target.checked),
    }),
    h(
      'span',
      { className: 'rm-settings-check-copy' },
      h('strong', null, label),
      hint ? h('small', null, hint) : null,
    ),
  )
}

function SettingsField({ id, label, hint, children, wide }) {
  return h(
    'div',
    { className: cx('rm-settings-field', wide && 'wide') },
    h(
      'div',
      { className: 'rm-settings-label-row' },
      h('label', { htmlFor: id }, label),
      hint ? h('span', null, hint) : null,
    ),
    children,
  )
}

function NotificationSetting() {
  const [permission, setPermission] = React.useState(() => window.Notification?.permission || 'unsupported')
  const hint = {
    default: '允许后，断流和到时结束也会尝试发送系统通知。',
    granted: '系统通知权限已开启。应用内提醒仍会保留，直到手动确认。',
    denied: '系统通知被拒绝，仅在应用内提醒。如需开启，请在系统或浏览器中允许通知。',
    unsupported: '当前环境无法发送系统通知，异常时会在应用内持续提醒。',
  }[permission]
  return h('div', { className: 'rm-settings-tip', role: 'status' },
    h(Icon, { name: 'alert', size: 14 }), h('span', null, `录音提醒：${hint}`),
    permission === 'default' && h('button', {
      className: 'rm-btn small', type: 'button',
      onClick: async () => {
        try { setPermission(await window.Notification.requestPermission()) }
        catch { setPermission('unsupported') }
      },
    }, '允许系统通知'),
  )
}

function AsrSetupSection({
  models,
  benchmarks,
  statuses,
  selectedLive,
  streamPreview,
  download,
  downloading,
  locked,
  onSelect,
  onDownload,
  onRemove,
}) {
  const catalogModels = Array.isArray(models) && models.length ? models : ASR_CATALOG.models || []
  const liveModels = catalogModels
    .filter(model => Array.isArray(model.roles) && (model.roles.includes('live') || model.roles.includes('legacy-live')))
    .slice()
    .sort((a, b) => Number(!!a.builtin) - Number(!!b.builtin) || (Number(a.chunkMs) || 0) - (Number(b.chunkMs) || 0))
  if (!liveModels.length) return null

  const bench = benchmarks || { columns: [], results: {}, note: '' }
  const resultOf = model => (model && model.benchmarkId ? (bench.results || {})[model.benchmarkId] : null)
  const cellText = value => (typeof value === 'number' && Number.isFinite(value) ? `${value.toFixed(2)}%` : '—')
  const labelFor = model => (model.roles.includes('legacy-live') ? `${model.shortName} 旧预览` : model.shortName)
  const displayName = model => (model.roles.includes('legacy-live') ? 'SenseVoice 整句预览（内置）' : model.name)
  const selectedInstalled = liveModels.some(model => model.id === selectedLive && (statuses[model.id]?.installed === true || model.builtin))
  const previewOn = streamPreview !== false
  const recommendedId =
    (ASR_CATALOG.defaults && ASR_CATALOG.defaults.live) ||
    (liveModels.find(model => model.recommended && !model.builtin) || {}).id ||
    ''
  const recommendedModel = liveModels.find(model => model.id === recommendedId)
  const downloadFailed = !!(download && download.failed)

  function fact(text) {
    return h('span', { className: 'rm-asr-fact' }, text)
  }

  function points(title, items) {
    if (!Array.isArray(items) || !items.length) return null
    return h(
      'div',
      { className: 'rm-asr-points' },
      h('strong', null, title),
      h('ul', null, items.map((item, index) => h('li', { key: index }, item))),
    )
  }

  function modelCard(model) {
    const status = statuses[model.id] || {}
    const installed = model.builtin === true || status.installed === true
    const selected = selectedLive === model.id
    const thisDownload = downloading && download && String(download.label || '').includes(model.shortName)
    return h(
      'article',
      { key: model.id, className: cx('rm-asr-card', selected && 'selected') },
      h(
        'div',
        { className: 'rm-asr-card-head' },
        h(
          'div',
          { className: 'rm-asr-card-title-wrap' },
          h(
            'div',
            { className: 'rm-asr-card-title' },
            h('span', null, displayName(model)),
            model.recommended && !model.builtin
              ? h('span', { className: 'rm-asr-badge accent' }, '默认推荐')
              : null,
            selected ? h('span', { className: 'rm-asr-badge' }, '当前选用') : null,
          ),
          h('p', { className: 'rm-asr-card-desc' }, model.description),
        ),
        h(
          'span',
          { className: cx('rm-asr-status', installed ? 'ok' : 'warn') },
          h('span', { className: 'rm-asr-status-dot' }),
          installed ? '已安装' : thisDownload ? '下载中…' : '未安装',
        ),
      ),
      h(
        'div',
        { className: 'rm-asr-facts' },
        fact(model.languages ? `语言：${model.languages}` : ''),
        model.speedLabel ? fact(model.speedLabel) : null,
        !model.builtin ? fact(`模型 ${formatBytes(model.installedBytes)} · 下载包 ${formatBytes(model.downloadBytes)}`) : null,
      ),
      h(
        'div',
        { className: 'rm-asr-detail' },
        points('适合', model.advantages),
        points('取舍', model.limits),
      ),
      model.bestFor || model.speedDetail
        ? h(
            'p',
            { className: 'rm-asr-bestfor' },
            h('strong', null, '怎么选：'),
            model.bestFor || '',
            model.speedDetail ? h('span', { className: 'rm-asr-speed-detail' }, model.speedDetail) : null,
          )
        : null,
      h(
        'div',
        { className: 'rm-asr-card-foot' },
        h(
          'button',
          {
            type: 'button',
            className: cx('rm-btn small', selected ? 'accent' : 'ghost', 'rm-asr-select'),
            'aria-pressed': selected,
            disabled: locked === true,
            title: locked === true ? '录音进行中，结束并保存录音后再切换模型' : undefined,
            onClick: () => onSelect(model.id),
          },
          h('span', { className: 'rm-asr-radio' }),
          selected ? '已设为实时草稿' : '设为实时草稿',
        ),
        h(
          'div',
          { className: 'rm-asr-card-actions' },
          !installed
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'rm-btn small accent',
                  disabled: downloading || locked === true,
                  onClick: () => onDownload(model.id),
                },
                h(Icon, { name: 'download', size: 13 }),
                thisDownload ? '下载中…' : `下载 · ${formatBytes(model.downloadBytes)}`,
              )
            : null,
          installed && !model.builtin && !selected
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'rm-btn small ghost',
                  disabled: downloading || locked === true,
                  onClick: () => onRemove(model.id),
                },
                h(Icon, { name: 'trash', size: 13 }),
                '移除',
              )
            : null,
        ),
      ),
      selected && !installed
        ? h(
            'p',
            { className: 'rm-asr-warning' },
            previewOn
              ? '尚未安装：当前会回退到 SenseVoice 旧整句预览；下载完成后即可使用真流式草稿。'
              : '尚未安装，且“实时浮现字幕”已关闭：录音时不会显示草稿；下载模型并开启实时字幕后才会显示。',
          )
        : null,
      selected && installed && !previewOn
        ? h('p', { className: 'rm-asr-warning' }, '已选择实时草稿模型，但“实时浮现字幕”当前关闭；开启后才会显示草稿。')
        : null,
    )
  }

  const bestByColumn = {}
  for (const column of bench.columns || []) {
    const values = liveModels
      .map(model => resultOf(model)?.[column.key])
      .filter(value => typeof value === 'number' && Number.isFinite(value))
    bestByColumn[column.key] = values.length ? Math.min(...values) : null
  }

  return h(
    React.Fragment,
    null,
    h(
      'div',
      { className: 'rm-asr-head' },
      h('div', { className: 'rm-settings-title-block rm-asr-title' },
        h('div', { className: 'rm-kicker' }, '可选调优模型'),
        h('h3', null, '识别模型与实时字幕'),
        h('p', null, '实时模型只决定“说话过程中”的草稿；停顿后的最终逐字稿始终由内置 SenseVoice 整句重识别并覆盖草稿。'),
      ),
    ),
    h(
      'div',
      { className: cx('rm-asr-final', previewOn ? 'on' : 'off') },
      h('span', { className: 'rm-asr-final-label' }, '最终识别'),
      h(
        'div',
        null,
        h('strong', null, 'SenseVoice int8（内置，无需下载）'),
        h('small', null, 'VAD 断句后在句末输出整句终稿；切换实时草稿模型不会改变最终识别的准确率与语言范围。'),
      ),
      h('span', { className: 'rm-asr-final-state' }, previewOn ? '实时字幕已开启' : '实时字幕已关闭'),
    ),
    h(
      'div',
      { className: 'rm-asr-intro' },
      h('span', null, '当前实时草稿：'),
      h('strong', null, labelFor(liveModels.find(model => model.id === selectedLive) || liveModels[0])),
      !selectedInstalled ? h('span', { className: 'rm-asr-intro-warn' }, '（未安装所选模型，将回退或不出草稿）') : null,
      locked === true ? h('span', { className: 'rm-asr-intro-warn' }, '（录音进行中，模型选择已锁定）') : null,
      recommendedModel && selectedLive !== recommendedId && locked !== true
        ? h(
            'button',
            {
              type: 'button',
              className: 'rm-btn small ghost rm-asr-reset',
              onClick: () => onSelect(recommendedId),
            },
            '恢复推荐 480ms',
          )
        : null,
    ),
    downloadFailed
      ? h('p', { className: 'rm-asr-warning' }, `上次下载失败：${download.label || '请检查网络后重试'}。可以再次点击对应模型的下载按钮重试。`)
      : null,
    h('div', { className: 'rm-asr-cards' }, liveModels.map(modelCard)),
    h(
      'div',
      { className: 'rm-asr-bench' },
      h(
        'div',
        { className: 'rm-asr-bench-head' },
        h('strong', null, '模型对比参考'),
        h('small', null, '公开基准 · 越低越好；流式行与离线 SenseVoice 行不可直接当作同一排名'),
      ),
      h(
        'div',
        { className: 'rm-asr-table-wrap' },
        h(
          'table',
          { className: 'rm-asr-table' },
          h(
            'thead',
            null,
            h(
              'tr',
              null,
              h('th', null, '模型'),
              (bench.columns || []).map(column =>
                h('th', { key: column.key, title: column.title }, column.label),
              ),
            ),
          ),
          h(
            'tbody',
            null,
            liveModels.map(model => {
              const row = resultOf(model) || {}
              return h(
                'tr',
                { key: model.id, className: selectedLive === model.id ? 'selected' : undefined },
                h('th', { scope: 'row' }, labelFor(model)),
                (bench.columns || []).map(column =>
                  h(
                    'td',
                    {
                      key: column.key,
                      title: `${column.title || column.label}：${cellText(row[column.key])}`,
                      className: row[column.key] === bestByColumn[column.key] ? 'best' : undefined,
                    },
                    cellText(row[column.key]),
                  ),
                ),
              )
            }),
          ),
        ),
      ),
      h(
        'p',
        { className: 'rm-asr-bench-note' },
        bench.source || '',
        bench.note ? ` ${bench.note}` : '',
        bench.sourceUrl
          ? h(
              'a',
              { href: bench.sourceUrl, target: '_blank', rel: 'noreferrer' },
              '查看来源',
              h(Icon, { name: 'external', size: 11 }),
            )
          : null,
      ),
      h(
        'p',
        { className: 'rm-asr-bench-note' },
        '数值来自上游模型卡，未做本机实测；实际表现会受口音、远场、背景声和麦克风影响。',
      ),
    ),
  )
}

function SettingsView({
  overview,
  settings: initialSettings,
  onClose,
  onSaved,
  pushNotice,
  onDownloadModels,
  onDownloadAsrModel,
  onRemoveAsrModel,
  onRefresh,
  onOpenBootstrap,
}) {
  const st = (overview && overview.state) || {}
  const locked = st.status === 'recording'
  const [tab, setTab] = React.useState('models')
  const [saved, setSaved] = React.useState(initialSettings || null)
  const [draft, setDraft] = React.useState(initialSettings || null)
  const [loading, setLoading] = React.useState(!initialSettings)
  const [loadError, setLoadError] = React.useState('')
  const [saving, setSaving] = React.useState(false)
  const [devices, setDevices] = React.useState([])
  const [justSaved, setJustSaved] = React.useState(false)
  const [pendingAsr, setPendingAsr] = React.useState(null)
  const [pendingSwitch, setPendingSwitch] = React.useState(null)

  async function loadSettings() {
    setLoading(true)
    setLoadError('')
    try {
      const data = await apiRequest('/api/settings')
      const next = data && data.settings ? data.settings : {}
      setSaved(next)
      setDraft(next)
    } catch (error) {
      setLoadError(error.message || '无法读取本地设置')
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    if (!initialSettings) void loadSettings()
    // Enumerate inputs once the page opens. Labels become available after the
    // browser has microphone permission; fall back to numbered names until then.
    const media = navigator.mediaDevices
    if (!media || typeof media.enumerateDevices !== 'function') return undefined
    let alive = true
    const refresh = () => {
      media
        .enumerateDevices()
        .then(list => {
          if (alive) setDevices(asList(list).filter(item => item && item.kind === 'audioinput' && item.deviceId))
        })
        .catch(() => {})
    }
    refresh()
    if (media.addEventListener) media.addEventListener('devicechange', refresh)
    return () => {
      alive = false
      if (media.removeEventListener) media.removeEventListener('devicechange', refresh)
    }
  }, [])

  React.useEffect(() => {
    if (!pendingSwitch) return
    const status = st && st.asrModels ? st.asrModels[pendingSwitch] : null
    if (status && status.installed === true) {
      const target = asList(ASR_CATALOG.models).find(model => model.id === pendingSwitch)
      setDraft(prev => (prev ? { ...prev, asrLiveModel: pendingSwitch } : prev))
      setPendingSwitch(null)
      pushNotice(`已下载${target ? ` ${target.shortName}` : '模型'}并选中，点击保存设置后从下一场录音生效`, 'success')
      return
    }
    if (st && st.download && st.download.failed) {
      setPendingSwitch(null)
      pushNotice('模型下载失败，原设置未改变；请重试', 'error')
    }
  }, [pendingSwitch, st && st.asrModels, st && st.download && st.download.failed])

  const update = (key, value) => {
    setJustSaved(false)
    setDraft(prev => (prev ? { ...prev, [key]: value } : prev ? { ...prev } : prev))
  }

  const dirty = !!(draft && saved && JSON.stringify(draft) !== JSON.stringify(saved))

  async function handleSave() {
    if (!draft || saving) return
    if (
      locked &&
      saved &&
      ((draft.asrLiveModel || '') !== (saved.asrLiveModel || '') ||
        (draft.asrFinalModel || '') !== (saved.asrFinalModel || ''))
    ) {
      pushNotice('录音进行中不能切换识别模型，请先结束录音后再保存选择', 'info')
      return
    }
    setSaving(true)
    try {
      const data = await apiRequest('/api/settings', { method: 'POST', body: draft })
      const next = data && data.settings ? data.settings : draft
      setSaved(next)
      setDraft(next)
      setJustSaved(true)
      if (onSaved) onSaved(next)
      pushNotice('设置已保存，新的音频配置会在下次开始录音时生效', 'success')
    } catch (error) {
      pushNotice(error.message || '保存设置失败，请重试', 'error')
    } finally {
      setSaving(false)
    }
  }

  function handleBack() {
    if (dirty) {
      const leave = typeof window !== 'undefined' && typeof window.confirm === 'function'
        ? window.confirm('还有未保存的设置，确定要返回吗？')
        : true
      if (!leave) return
    }
    onClose()
  }

  const models = (st && st.models) || {}
  const download = (st && st.download) || null
  const downloading = !!(download && download.active)
  const progressPct =
    download && Number(download.total) > 0
      ? Math.max(0, Math.min(100, Math.round((Number(download.received) / Number(download.total)) * 100)))
      : 0
  const coreReady = models.core === true
  const diarizationReady = models.diarization === true
  const support = (st && st.support) || {}
  const routes = asList(overview && overview.llmRoutes).filter(route => route && route.provider && route.model)
  const selectedMicId = draft && draft.micDeviceId ? String(draft.micDeviceId) : ''
  const selectedMicKnown = !selectedMicId || devices.some(item => item.deviceId === selectedMicId)
  const languageOptions = [
    ['auto', '自动识别'],
    ['zh', '中文'],
    ['en', 'English'],
    ['ja', '日本語'],
  ]
  const asrStatuses = (st && st.asrModels) || {}
  const selectedLiveModel =
    (draft && draft.asrLiveModel) ||
    (ASR_CATALOG.defaults && ASR_CATALOG.defaults.live) ||
    ''
  const asrCatalogue = asList(ASR_CATALOG.models)
  const currentLiveModel = asrCatalogue.find(model => model.id === selectedLiveModel) || null
  const pendingAsrModel = asrCatalogue.find(model => model.id === pendingAsr) || null
  const pendingSwitchModel = asrCatalogue.find(model => model.id === pendingSwitch) || null

  function renderAsrSwitchConfirm() {
    if (!pendingAsrModel) return null
    const target = pendingAsrModel
    const targetStatus = asrStatuses[target.id] || {}
    const targetInstalled = target.builtin === true || targetStatus.installed === true
    const isLegacy = Array.isArray(target.roles) && target.roles.includes('legacy-live')
    const fromLabel = currentLiveModel
      ? currentLiveModel.builtin
        ? 'SenseVoice 旧预览（非增量）'
        : currentLiveModel.shortName
      : '未选择'
    const toLabel = target.builtin ? 'SenseVoice 旧预览（非增量）' : target.shortName
    const switchLine = isLegacy
      ? '改用 SenseVoice 整句重解预览（约每 1.2 秒更新）；终稿仍为 SenseVoice。'
      : currentLiveModel && currentLiveModel.builtin
        ? '启用真正的增量实时草稿；终稿仍为 SenseVoice，不改变纪要流程。'
        : '继续使用增量实时草稿；终稿仍为 SenseVoice。'
    const sizeLine = targetInstalled
      ? `目标已安装，占用约 ${formatBytes(target.installedBytes)}，无需新增下载。`
      : `需下载约 ${formatBytes(target.downloadBytes)}，安装后占用约 ${formatBytes(target.installedBytes)}；SenseVoice 终稿保留，现有模型不会被自动删除。`
    const rows = [
      ['角色', switchLine],
      ['磁盘', sizeLine],
      ['速度', `${target.speedLabel || '—'}。${target.speedDetail || '本机尚未实测，请以实测为准。'}`],
      ['适用', target.bestFor || '—'],
      ['限制', Array.isArray(target.limits) ? target.limits.join('；') : '—'],
      ['生效', '点击保存设置后，从下一场录音开始生效；录音进行中不可切换。'],
    ]
    return h(
      'div',
      { className: 'rm-asr-confirm', role: 'dialog', 'aria-label': '切换实时字幕引擎确认' },
      h(
        'div',
        { className: 'rm-asr-confirm-head' },
        h('strong', null, '切换实时字幕引擎？'),
        h('span', null, '先确认差异，再保存选择'),
      ),
      h(
        'div',
        { className: 'rm-asr-confirm-flow' },
        h('span', null, fromLabel),
        h('b', null, '→'),
        h('span', null, toLabel),
      ),
      h(
        'dl',
        { className: 'rm-asr-confirm-list' },
        ...rows.flatMap(([label, value]) => [
          h('dt', { key: `dt-${label}` }, label),
          h('dd', { key: `dd-${label}` }, value),
        ]),
      ),
      h(
        'div',
        { className: 'rm-asr-confirm-actions' },
        h('button', { type: 'button', className: 'rm-btn small ghost', onClick: () => setPendingAsr(null) }, '取消'),
        targetInstalled
          ? h(
              'button',
              {
                type: 'button',
                className: 'rm-btn small accent',
                disabled: locked === true,
                onClick: () => {
                  update('asrLiveModel', target.id)
                  setPendingAsr(null)
                  pushNotice(`已选择 ${toLabel}，点击保存设置后从下一场录音生效`, 'info')
                },
              },
              '确认切换',
            )
          : h(
              'button',
              {
                type: 'button',
                className: 'rm-btn small accent',
                disabled: downloading || locked === true,
                onClick: () => {
                  setPendingSwitch(target.id)
                  setPendingAsr(null)
                  if (onDownloadAsrModel) onDownloadAsrModel(target.id)
                },
              },
              downloading ? '下载完成后切换' : '下载并切换',
            ),
      ),
    )
  }

  const modelCard = ({ key, title, desc, ready, action, label }) =>
    h(
      'div',
      { className: cx('rm-settings-model', ready && 'ready'), key },
      h(
        'div',
        { className: 'rm-settings-model-copy' },
        h('div', { className: 'rm-settings-model-title' }, title),
        h('p', null, desc),
      ),
      h(
        'div',
        { className: 'rm-settings-model-action' },
        h(
          'span',
          { className: cx('rm-settings-state', ready ? 'ok' : 'warn') },
          h('span', { className: 'rm-settings-state-dot' }),
          ready ? '已就绪' : downloading ? '下载中…' : '未安装',
        ),
        ready
          ? null
          : h(
              'button',
              {
                type: 'button',
                className: 'rm-btn small accent',
                disabled: downloading,
                onClick: action,
              },
              h(Icon, { name: 'download', size: 13 }),
              downloading ? '下载中…' : label,
            ),
      ),
    )

  let panel = null
  if (loading) {
    panel = h(
      'div',
      { className: 'rm-settings-loading' },
      h(Icon, { name: 'loading', size: 20, className: 'rm-spin' }),
      '正在读取本地设置…',
    )
  } else if (loadError || !draft) {
    panel = h(
      'div',
      { className: 'rm-settings-loading error' },
      h(Icon, { name: 'alert', size: 20 }),
      h('span', null, loadError || '设置暂时不可用'),
      h('button', { type: 'button', className: 'rm-btn small', onClick: () => void loadSettings() }, '重试'),
    )
  } else if (tab === 'models') {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '模型与转写'),
        h('h2', null, '本地模型'),
        h('p', null, '语音识别、断句和说话人分离都在本机完成。模型下载后可离线使用。'),
      ),
      downloading
        ? h(
            'div',
            { className: 'rm-settings-download' },
            h(
              'div',
              { className: 'rm-settings-download-head' },
              h('span', null, `正在下载${download.label ? ` · ${download.label}` : ''}`),
              h('strong', null, Number(download.total) > 0 ? `${progressPct}%` : '准备中'),
            ),
            h(
              'div',
              { className: 'rm-progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': progressPct },
              h('div', { className: 'rm-progress-bar', style: { width: `${progressPct}%` } }),
            ),
            Number(download.total) > 0
              ? h('small', null, `${formatBytes(download.received)} / ${formatBytes(download.total)}`)
              : null,
            download.failed ? h('small', { className: 'rm-settings-download-error' }, `下载失败：${download.label || '请检查网络后重试'}`) : null,
          )
        : null,
      h(
        'div',
        { className: 'rm-settings-model-list' },
        modelCard({
          key: 'core',
          title: '语音识别与语音活动检测',
          desc: 'SenseVoice + Silero VAD，用于实时转写、时间戳与断句。',
          ready: coreReady,
          action: () => onDownloadModels(false),
          label: '下载语音模型',
        }),
        modelCard({
          key: 'diarization',
          title: '说话人分离与声纹',
          desc: 'WeSpeaker 声纹嵌入与聚类，用于实时区分讲话人和匹配已保存声纹。',
          ready: diarizationReady,
          action: () => onDownloadModels(true),
          label: '下载说话人模型',
        }),
      ),
      ASR_CATALOG.models && ASR_CATALOG.models.length
        ? h(AsrSetupSection, {
            models: ASR_CATALOG.models,
            benchmarks: ASR_CATALOG.benchmarks,
            statuses: asrStatuses,
            selectedLive: selectedLiveModel,
            streamPreview: draft.streamPreview,
            download,
            downloading,
            locked,
            onSelect: id => {
              if (id === selectedLiveModel || locked) return
              setPendingAsr(id)
            },
            onDownload: id => onDownloadAsrModel && onDownloadAsrModel(id),
            onRemove: id => onRemoveAsrModel && onRemoveAsrModel(id),
          })
        : null,
      pendingSwitchModel
        ? h(
            'p',
            { className: 'rm-asr-warning' },
            `正在下载 ${pendingSwitchModel.shortName}；完成后会自动选中，点击保存设置后从下一场录音生效。`,
          )
        : null,
      renderAsrSwitchConfirm(),
      h('div', { className: 'rm-settings-divider' }),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-meeting-language', label: '录音识别语言', hint: '锁定为会议主要语言' },
          h(
            'select',
            {
              id: 'rm-settings-meeting-language',
              className: 'rm-select',
              value: draft.meetingLanguage || 'auto',
              onChange: event => update('meetingLanguage', event.target.value),
            },
            languageOptions.map(([value, label]) => h('option', { key: value, value }, label === '自动识别' ? '自动识别（多语言）' : label)),
          ),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-threads', label: '精修线程数', hint: '只影响长录音精修，默认 4 线程' },
          h('input', {
            id: 'rm-settings-threads',
            className: 'rm-select rm-settings-number',
            type: 'number',
            min: 1,
            max: 32,
            step: 1,
            value: Number(draft.threads) || 4,
            onChange: event => update('threads', Math.max(1, Math.min(32, Math.trunc(Number(event.target.value) || 4)))),
          }),
        ),
      ),
      h(SettingsToggle, {
        id: 'rm-settings-stream-preview',
        checked: draft.streamPreview !== false,
        onChange: value => update('streamPreview', value),
        label: '实时浮现字幕',
        hint: '显示说话过程中的实时草稿。X-ASR 为真流式；SenseVoice 旧预览约每 1.2 秒重解当前整句。关闭后只在停顿句末显示终稿，更省 CPU。',
      }),
      h('p', { className: 'rm-settings-note' }, '下载与模型参数只保存在本机；模型类设置在下一场录音生效。'),
    )
  } else if (tab === 'audio') {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '输入与采集'),
        h('h2', null, '音频与远场'),
        h('p', null, '选择麦克风处理方式，以及系统声音是否单独成轨。音频设置会在下次开始录音时生效。'),
      ),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-mic-device', label: '麦克风输入设备', hint: '优先选择靠近发言人的设备' },
          h(
            'select',
            {
              id: 'rm-settings-mic-device',
              className: 'rm-select',
              value: selectedMicId,
              onChange: event => update('micDeviceId', event.target.value),
            },
            h('option', { value: '' }, '系统默认'),
            devices.map((item, index) =>
              h('option', { key: item.deviceId, value: item.deviceId }, item.label || `麦克风 ${index + 1}`),
            ),
            !selectedMicKnown ? h('option', { value: selectedMicId }, '已保存的设备（当前不可用）') : null,
          ),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-mic-processing', label: '麦克风处理', hint: '降噪、回声消除与自动增益' },
          h(
            'select',
            {
              id: 'rm-settings-mic-processing',
              className: 'rm-select',
              value: draft.micProcessing || 'clean',
              onChange: event => update('micProcessing', event.target.value),
            },
            h('option', { value: 'clean' }, '清晰（关闭降噪）'),
            h('option', { value: 'raw' }, '原始（不做处理）'),
            h('option', { value: 'call' }, '通话（全部开启）'),
          ),
        ),
      ),
      h(SettingsField, {
        id: 'rm-settings-max-hours', label: '单次录音上限',
        hint: '从开始录音起计时，包含暂停。到时自动结束并保存，下次录音生效。',
      }, h('select', {
        id: 'rm-settings-max-hours', className: 'rm-select', value: draft.maxRecordingHours || 6,
        onChange: event => update('maxRecordingHours', Number(event.target.value)),
      }, Array.from({ length: 12 }, (_, i) => h('option', { key: i, value: i + 1 }, `${i + 1} 小时${i === 5 ? '（默认）' : ''}`)))),
      h(NotificationSetting),
      h(SettingsToggle, {
        id: 'rm-settings-far-field',
        checked: draft.farField !== false,
        onChange: value => update('farField', value),
        label: '远场拾音增强',
        hint: '降低轻声与远处发言的捕获门限，并自适应放大麦克风人声，适合会议室与多人围坐；麦克风处理选择“原始”时不放大音量。',
      }),
      h('div', { className: 'rm-settings-divider' }),
      h(SettingsToggle, {
        id: 'rm-settings-remote-meeting',
        checked: draft.remoteMeeting === true,
        disabled: support.systemAudio === false,
        onChange: value => update('remoteMeeting', value),
        label: '系统声音单独成轨',
        hint: support.systemAudio === false
          ? '当前设备暂不支持系统声音录制。'
          : '开启后电脑播放的声音会单独记为远程轨，与麦克风分别识别、分别区分讲话人；建议戴耳机。',
      }),
      h('div', { className: 'rm-settings-tip' },
        h(Icon, { name: 'shield', size: 14 }),
        h('span', null, '音频只保存在这台电脑。开始录音后，也可以在左侧面板随时开关麦克风和系统声音。'),
      ),
    )
  } else if (tab === 'correct') {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '实时转写 · 上下文校订'),
        h('h2', null, 'AI 纠错'),
        h('p', null, '每说完一句，就让模型结合上下文检查错字、专名和同音词。确认后的文字会直接替换当前字幕；原始识别仍保留在本机。'),
      ),
      h(SettingsToggle, {
        id: 'rm-settings-ai-correct',
        checked: draft.aiCorrect === true,
        onChange: value => update('aiCorrect', value),
        label: '开启实时 AI 纠错',
        hint: '只在录音进行时生效；关闭不会回改已有记录，已校正的字幕保持当前内容。',
      }),
      h('div', { className: 'rm-settings-divider' }),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-ai-model', label: '纠错模型', hint: '来自 DSH 已配置的模型' },
          h(
            'select',
            {
              id: 'rm-settings-ai-model',
              className: 'rm-select',
              value: draft.aiCorrectModel || 'auto',
              onChange: event => update('aiCorrectModel', event.target.value),
            },
            h('option', { value: 'auto' }, '自动选择可用模型'),
            routes.map(route => {
              const value = `${route.provider}|${route.model}`
              return h('option', { key: value, value }, `${route.name || route.model} · ${route.provider}`)
            }),
          ),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-ai-effort', label: '响应速度', hint: '推理越多，通常越慢' },
          h(
            'select',
            {
              id: 'rm-settings-ai-effort',
              className: 'rm-select',
              value: draft.aiCorrectEffort || 'off',
              onChange: event => update('aiCorrectEffort', event.target.value),
            },
            h('option', { value: 'auto' }, '自动（推荐）'),
            h('option', { value: 'off' }, '快速（不推理）'),
            h('option', { value: 'low' }, '轻量推理'),
            h('option', { value: 'high' }, '深度推理'),
            h('option', { value: 'max' }, '最大推理'),
          ),
        ),
      ),
      h(
        SettingsField,
        { id: 'rm-settings-ai-prompt', label: '纠错提示词', hint: '补充专名、术语和易混词', wide: true },
        h('textarea', {
          id: 'rm-settings-ai-prompt',
          className: 'rm-textarea rm-settings-prompt',
          value: draft.aiCorrectPrompt || '',
          maxLength: 8000,
          onChange: event => update('aiCorrectPrompt', event.target.value),
          placeholder: '例如：与会人员是李雷、韩梅梅；产品名为“录音纪要”；不要把“语义”改成“语意”。只校订识别错误，保留原意。',
        }),
        h('div', { className: 'rm-settings-counter' }, `${String(draft.aiCorrectPrompt || '').length} / 8000`),
      ),
      h('div', { className: 'rm-settings-tip' },
        h(Icon, { name: 'sparkles', size: 14 }),
        h('span', null, 'AI 只改错字、标点与专名，不替你改写观点或补造事实。模型超时或没有可靠结果时，会保留原始识别。'),
      ),
    )
  } else if (tab === 'minutes') {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, 'AI 图文纪要'),
        h('h2', null, 'AI 纪要'),
        h('p', null, '这里的模型、语言与提示词会作为每次生成 AI 图文纪要的默认选项，在纪要页仍可临时调整。'),
      ),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-minutes-model', label: '默认生成模型', hint: '来自 DSH 已配置的模型' },
          h(
            'select',
            {
              id: 'rm-settings-minutes-model',
              className: 'rm-select',
              value: draft.minutesModel || 'auto',
              onChange: event => update('minutesModel', event.target.value),
            },
            h('option', { value: 'auto' }, '自动选择可用模型'),
            routes.map(route => {
              const value = `${route.provider}|${route.model}`
              return h('option', { key: value, value }, `${route.name || route.model} · ${route.provider}`)
            }),
          ),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-minutes-effort', label: '整理强度', hint: '对输出深度的影响' },
          h(
            'select',
            {
              id: 'rm-settings-minutes-effort',
              className: 'rm-select',
              value: draft.minutesEffort || 'auto',
              onChange: event => update('minutesEffort', event.target.value),
            },
            h('option', { value: 'auto' }, '自动（推荐）'),
            h('option', { value: 'off' }, '快速（不推理）'),
            h('option', { value: 'low' }, '轻量推理'),
            h('option', { value: 'high' }, '深度推理'),
            h('option', { value: 'max' }, '最大推理'),
          ),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-minutes-language', label: '纪要语言' },
          h(
            'select',
            {
              id: 'rm-settings-minutes-language',
              className: 'rm-select',
              value: draft.minutesLanguage || 'auto',
              onChange: event => update('minutesLanguage', event.target.value),
            },
            languageOptions.map(([value, label]) => h('option', { key: value, value }, value === 'auto' ? '自动（会议主导语言）' : label)),
          ),
        ),
      ),
      h(
        SettingsField,
        { id: 'rm-settings-minutes-prompt', label: 'AI 纪要提示词', hint: '会附加到生成纪要的系统提示词后', wide: true },
        h('textarea', {
          id: 'rm-settings-minutes-prompt',
          className: 'rm-textarea rm-settings-prompt',
          value: draft.minutesPrompt || '',
          maxLength: 8000,
          onChange: event => update('minutesPrompt', event.target.value),
          placeholder: '例如：本次是产品评审，与会人员为张三、李四。请统一人名与产品名，把“录音纪要插件”写为“录音纪要”，保留待确认事项，不要改变数字和原意。',
        }),
        h('div', { className: 'rm-settings-counter' }, `${String(draft.minutesPrompt || '').length} / 8000`),
      ),
      h('div', { className: 'rm-settings-tip' },
        h(Icon, { name: 'sparkles', size: 14 }),
        h('span', null, '提示词适合写参会人员、术语表和纠偏要求。不确定的内容请保留原文，避免让模型补造事实。'),
      ),
    )
  } else if (tab === 'speakers') {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '说话人识别'),
        h('h2', null, '说话人'),
        h('p', null, '录音过程中会实时区分讲话人；点击逐字稿里的讲话人标签，就能直接改名。'),
      ),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-mic-speakers', label: '麦克风预计人数', hint: '0 为自动估计' },
          h('input', {
            id: 'rm-settings-mic-speakers',
            className: 'rm-select rm-settings-number',
            type: 'number',
            min: 0,
            max: 20,
            step: 1,
            value: Number(draft.micExpectedSpeakers) || 0,
            onChange: event => update('micExpectedSpeakers', Math.max(0, Math.min(20, Math.trunc(Number(event.target.value) || 0)))),
          }),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-remote-speakers', label: '系统声音预计人数', hint: '仅单独成轨时有效' },
          h('input', {
            id: 'rm-settings-remote-speakers',
            className: 'rm-select rm-settings-number',
            type: 'number',
            min: 0,
            max: 20,
            step: 1,
            value: Number(draft.remoteExpectedSpeakers) || 0,
            onChange: event => update('remoteExpectedSpeakers', Math.max(0, Math.min(20, Math.trunc(Number(event.target.value) || 0)))),
          }),
        ),
      ),
      h('div', { className: 'rm-settings-divider' }),
      h(SettingsToggle, {
        id: 'rm-settings-voiceprint-matching',
        checked: draft.voiceprintMatching === true,
        onChange: value => update('voiceprintMatching', value),
        label: '会中自动匹配已保存的声纹',
        hint: '用之前记住的声音名称临时标记新字幕；仍然可以在录音期间随时改名。没有保存声纹时不会产生影响。',
      }),
      h('div', { className: 'rm-settings-tip' },
        h(Icon, { name: 'users', size: 14 }),
        h('span', null, '预计人数填 0 时按声纹特征自动聚类；如果预先知道参会人数，先填写人数通常会更稳定。'),
      ),
    )
  } else {
    panel = h(
      React.Fragment,
      null,
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '录音悬浮控制条'),
        h('h2', null, '录音悬浮控制条'),
        h('p', null, '录音时离开当前录音页，或在用其他应用，屏幕上会出现一条置顶的紧凑控制条。按住空白处可以拖动它，甚至拖到 DSH 窗口外；点击它就能回到当前录音。'),
      ),
      h(SettingsToggle, {
        id: 'rm-settings-floating-control',
        checked: draft.floatingControlEnabled !== false,
        onChange: value => update('floatingControlEnabled', value),
        label: '离开录音页时显示悬浮控制条',
        hint: '默认开启。macOS 上会显示为置顶桌面小窗，可按住拖动；只提供暂停、继续和结束并保存。回到录音页后自动收起，关闭后不再显示。',
      }),
      h('div', { className: 'rm-settings-divider' }),
      h('div', { className: 'rm-settings-title-block' },
        h('div', { className: 'rm-kicker' }, '桌面字幕浮窗'),
        h('h2', null, '桌面字幕浮窗'),
        h('p', null, '另外，可以把最新转写作为桌面字幕条放在屏幕上方。如果只想在 DSH 页面内查看，把它关闭即可。'),
      ),
      h(SettingsToggle, {
        id: 'rm-settings-overlay-enabled',
        checked: draft.overlayEnabled === true,
        onChange: value => update('overlayEnabled', value),
        label: '录音时显示桌面字幕浮窗',
        hint: '关闭后不再出现屏幕中央的黑色字幕条；录音、转写和笔记完全不受影响。',
      }),
      h('div', { className: 'rm-settings-divider' }),
      h(
        'div',
        { className: 'rm-settings-grid' },
        h(
          SettingsField,
          { id: 'rm-settings-overlay-scale', label: '浮窗大小', hint: `${Number(draft.overlayScale || 1).toFixed(2)}×` },
          h('input', {
            id: 'rm-settings-overlay-scale',
            className: 'rm-settings-range',
            type: 'range',
            min: 0.6,
            max: 1.5,
            step: 0.05,
            value: Number(draft.overlayScale) || 1,
            onChange: event => update('overlayScale', Number(event.target.value) || 1),
          }),
        ),
        h(
          SettingsField,
          { id: 'rm-settings-overlay-lines', label: '浮窗最多行数', hint: '2–5 行' },
          h('input', {
            id: 'rm-settings-overlay-lines',
            className: 'rm-select rm-settings-number',
            type: 'number',
            min: 2,
            max: 5,
            step: 1,
            value: Number(draft.overlayLines) || 3,
            onChange: event => update('overlayLines', Math.max(2, Math.min(5, Math.trunc(Number(event.target.value) || 3)))),
          }),
        ),
      ),
      h(SettingsToggle, {
        id: 'rm-settings-overlay-drag',
        checked: draft.overlayDrag === true,
        onChange: value => update('overlayDrag', value),
        label: '允许拖动浮窗',
        hint: '拖动时抓住浮窗顶部的小横条，可以把字幕条放到不遮挡会议内容的位置。',
      }),
      h('div', { className: 'rm-settings-tip' },
        h(Icon, { name: 'note', size: 14 }),
        h('span', null, '修改浮窗设置后浮窗会立即重启；录音过程中也可以点击页面右上角的“字幕浮窗”快速开关。'),
      ),
    )
  }

  const activeSection = SETTINGS_SECTIONS.find(section => section.id === tab) || SETTINGS_SECTIONS[0]
  const modelReady = coreReady && diarizationReady
  const modelStatusText = modelReady
    ? '本地模型已就绪'
    : downloading
      ? `本地模型准备中 ${progressPct}%`
      : '本地模型尚未准备好'

  return h(
    'div',
    { className: 'rm-settings-page' },
    h(
      'div',
      { className: 'rm-settings-head' },
      h(
        'div',
        { className: 'rm-settings-head-copy' },
        h(
          'div',
          { className: 'rm-settings-eyebrow' },
          h('span', { className: 'rm-settings-brandmark' }, '纪'),
          h('span', { className: 'rm-settings-brandmark-name' }, '录音纪要'),
          h(Icon, { name: 'chevronRight', size: 11 }),
          h('span', null, '偏好设置'),
        ),
        h(
          'div',
          { className: 'rm-settings-title-row' },
          h('h1', null, '设置'),
          h(
            'span',
            { className: 'rm-settings-local-badge' },
            h(Icon, { name: 'shield', size: 11 }),
            '仅本机保存',
          ),
        ),
        h('p', null, '定下录音、转写与纪要的工作方式。修改会保存在本机，并在下一次录音或生成纪要时生效。'),
      ),
      h(
        'div',
        { className: 'rm-settings-head-actions' },
        dirty
          ? h('span', { className: 'rm-settings-dirty-hint' }, h('span', { className: 'rm-settings-save-dot' }), '有未保存的更改')
          : null,
        h(
          'button',
          {
            type: 'button',
            className: 'rm-btn',
            onClick: onOpenBootstrap,
            'aria-label': '初始化检查',
            title: '检查模型、Python 运行环境和下载源',
          },
          h(Icon, { name: 'shield', size: 14 }),
          '初始化检查',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-btn',
            onClick: onRefresh,
            'aria-label': '刷新界面',
            title: '重新加载 DSH 界面，以显示最新版本的插件界面',
          },
          h(Icon, { name: 'refresh', size: 14 }),
          '刷新界面',
        ),
        h(
          'button',
          { type: 'button', className: 'rm-btn', onClick: handleBack, 'aria-label': '返回录音纪要' },
          h(Icon, { name: 'arrowLeft', size: 14 }),
          '返回录音纪要',
        ),
      ),
    ),
    h(
      'div',
      { className: 'rm-settings-layout' },
      h(
        'nav',
        { className: 'rm-settings-nav', 'aria-label': '设置分类' },
        SETTINGS_SECTIONS.map(section =>
          h(
            'button',
            {
              key: section.id,
              type: 'button',
              className: cx('rm-settings-nav-item', tab === section.id && 'active'),
              'aria-current': tab === section.id ? 'page' : undefined,
              onClick: () => setTab(section.id),
            },
            h('span', { className: 'rm-settings-nav-index' }, section.index),
            h(
              'span',
              { className: 'rm-settings-nav-copy' },
              h('strong', null, section.label),
              h('small', null, section.hint),
            ),
            h('span', { className: 'rm-settings-nav-chev' }, h(Icon, { name: 'chevronRight', size: 13 })),
          ),
        ),
        h(
          'div',
          { className: 'rm-settings-nav-status' },
          h('span', { className: 'rm-settings-nav-status-icon' }, h(Icon, { name: 'wave', size: 14 })),
          h(
            'span',
            { className: 'rm-settings-nav-status-copy' },
            h('strong', null, modelStatusText),
            h('small', null, modelReady ? '识别与写纪要都在本机运行' : '可在“本地模型”中准备所需文件'),
          ),
          h('span', { className: cx('rm-settings-nav-status-dot', modelReady ? 'is-ready' : downloading ? 'is-busy' : 'is-off') }),
        ),
      ),
      h(
        'section',
        { className: 'rm-settings-panel', 'aria-label': '设置内容' },
        h(
          'div',
          { className: 'rm-settings-panel-meta' },
          h('span', null, '录音纪要偏好'),
          h('span', { className: 'rm-settings-panel-meta-current' }, `${activeSection.index} / ${activeSection.label}`),
        ),
        h('div', { className: 'rm-settings-panel-body' }, panel),
        h(
          'div',
          { className: 'rm-settings-foot' },
          h(
            'span',
            { className: cx('rm-settings-save-state', dirty && 'dirty') },
            h('span', { className: 'rm-settings-save-dot' }),
            saving ? '正在保存…' : dirty ? '有未保存的更改' : justSaved ? '已保存' : '所有更改已保存',
          ),
          h(
            'div',
            { className: 'rm-settings-foot-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'rm-btn',
                disabled: !dirty || saving,
                onClick: () => {
                  setDraft(saved)
                  setJustSaved(false)
                },
              },
              '还原',
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'rm-btn accent',
                disabled: !dirty || saving,
                onClick: () => void handleSave(),
              },
              h(Icon, { name: saving ? 'loading' : 'check', size: 14, className: saving ? 'rm-spin' : undefined }),
              saving ? '正在保存…' : '保存设置',
            ),
          ),
        ),
      ),
    ),
  )
}

/* ---------- Workspace shell: polling, capture lifecycle, notices ---------- */

const captureBridge = { controller: null, handlers: null, returnToId: null }
const clientServices = { layout: null }

function recordingMessage(reason) {
  const messages = {
    'time-limit': '已到单次录音上限，录音已自动结束。可在会议列表查看记录。',
    'disconnected': '录音连接已断开。请检查已录内容，如需继续，请重新开始录音。',
    'shutdown': '录音服务已退出，上次录音已中断。请检查已录内容。',
    'input-ended': '最后一个音频来源已断开。请检查设备后重新开始录音。',
    'mic-ended': '麦克风已断开，仅剩系统声音。请重新连接并打开麦克风。',
    'remote-ended': '系统声音已断开，仅剩麦克风。请重新开启系统声音。',
    'no-frames': '录音引擎一段时间未收到音频。请检查设备和已收到的音频时长。',
    'audio-lag': '音频进度已落后 5 秒以上。请检查采集状态，录音可能有缺口。',
    'mic-stalled': '麦克风一度没有送出音频。请检查麦克风是否静音或断开。',
    'remote-stalled': '系统声音一度没有送出音频。请确认播放设备与录制权限。',
    'backpressure': '有音频未确认写入，录音可能不完整。请检查录音和本地服务。',
    'setup-failed': '录音未能启动，请检查输入设备和权限后重试。',
    'write-error': '录音或逐字稿写入失败。请检查磁盘空间和文件权限。',
    'asr-error': '本地转写发生异常，请核对录音和逐字稿，检查识别模型。',
    'cleanup-error': '未能确认录音设备已释放，请检查系统麦克风和录音状态。',
  }
  return messages[reason] || '录音出现异常，请检查录制状态。'
}

function showRecordingAlert(event) {
  if (!event?.reason || !event.at || event.at <= (captureBridge.alertAt || 0)) return
  try { if (event.at <= Number(localStorage.getItem('rm-capture-alert-read'))) return } catch {}
  captureBridge.alertAt = event.at
  const previous = captureBridge.alert
  captureBridge.alert = event
  captureBridge.updateAlert?.(event)
  if (previous?.reason === event.reason && event.at - previous.at < 3000) return
  try {
    if (window.Notification?.permission === 'granted') {
      new window.Notification(event.ended ? '录音已结束' : '请检查录音', {
        body: recordingMessage(event.reason), tag: 'rm-capture-alert',
      })
    }
  } catch { /* A persistent in-app alert always remains available. */ }
}

function RecordingOverlay() {
  ensureStyles()
  const [event, setEvent] = React.useState(captureBridge.alert)
  const [imageWarning, setImageWarning] = React.useState(false)
  React.useEffect(() => {
    captureBridge.warnUpload = () => setImageWarning(true)
    captureBridge.updateAlert = setEvent
    setEvent(captureBridge.alert)
    return () => {
      if (captureBridge.updateAlert === setEvent) {
        captureBridge.updateAlert = null
        captureBridge.warnUpload = null
      }
    }
  }, [])
  function dismiss() {
    try { localStorage.setItem('rm-capture-alert-read', String(event.at)) } catch {}
    captureBridge.alert = null
    setEvent(null)
  }
  return h(React.Fragment, null,
    h(FloatingRecordingControl),
    imageWarning && !event && h('div', { role: 'alert', className: 'rm-capture-alert' },
      h('span', null, '切换页面时图片尚未插入，请回到会议笔记重新粘贴。'),
      h('button', { type: 'button', onClick: () => setImageWarning(false) }, '知道了')),
    event && h('div', { role: 'alert', className: 'rm-capture-alert' },
      h(Icon, { name: event.reason === 'time-limit' ? 'clock' : 'alert', size: 18 }),
      h('div', null, h('strong', null, `${new Date(event.at).toLocaleTimeString('zh-CN', { hour12: false })} · ${event.ended ? '录音已结束' : '请检查录音'}`),
        h('div', null, recordingMessage(event.reason))),
      h('button', { type: 'button', onClick: dismiss }, '知道了'),
    ),
  )
}

const FLOAT_BARS = Array.from({ length: 36 }, (_, index) => 22 + ((index * 37 + (index % 5) * 13) % 66))

/**
 * Lives in DSH's frame-wide overlay slot. It polls the same overview/settings
 * as the recording page, so it remains independent when the main page unmounts.
 * Clicking the card returns to the meeting; its only actions are pause,
 * continue and save-and-finish.
 */
function FloatingRecordingControl() {
  const readPanelId = () => {
    try {
      const info = clientServices.layout && clientServices.layout.panelInfo
      return info && typeof info.getSnapshot === 'function' ? info.getSnapshot()?.activePanelId ?? null : null
    } catch {
      return null
    }
  }
  const [panelId, setPanelId] = React.useState(readPanelId)
  const [overview, setOverview] = React.useState(null)
  const [settings, setSettings] = React.useState(null)
  const [pending, setPending] = React.useState('')
  const [error, setError] = React.useState('')
  const [menuOpen, setMenuOpen] = React.useState(false)
  const hideMenuRef = React.useRef(null)
  const [appFocused, setAppFocused] = React.useState(() => {
    try {
      return typeof document === 'undefined' ? true : document.hasFocus()
    } catch {
      return true
    }
  })

  React.useEffect(() => {
    const onFocus = () => setAppFocused(true)
    const onBlur = () => setAppFocused(false)
    const onVisibility = () => setAppFocused(document.visibilityState === 'hidden' ? false : document.hasFocus())
    window.addEventListener('focus', onFocus)
    window.addEventListener('blur', onBlur)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('blur', onBlur)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  React.useEffect(() => {
    const sync = () => setPanelId(readPanelId())
    sync()
    const timer = setInterval(sync, 320)
    return () => clearInterval(timer)
  }, [])

  const refreshOverview = React.useCallback(async () => {
    try {
      const next = await apiRequest('/api/overview')
      if (next) setOverview(next)
    } catch {}
  }, [])

  React.useEffect(() => {
    let alive = true
    let inFlight = false
    async function tick() {
      if (inFlight) return
      inFlight = true
      try {
        const [nextOverview, nextSettings] = await Promise.all([
          apiRequest('/api/overview'),
          apiRequest('/api/settings'),
        ])
        if (!alive) return
        if (nextOverview) {
          setOverview(nextOverview)
          const incoming = nextOverview.state
          const controller = captureBridge.controller
          if (incoming?.recordingEvent) showRecordingAlert(incoming.recordingEvent)
          if (controller?.state.active && incoming?.status === 'idle' && incoming.startedAt === controller.state.startedAt) {
            controller.endedByEngine()
          }
        }
        if (nextSettings && nextSettings.settings) setSettings(nextSettings.settings)
      } catch {
        /* DSH may briefly replace the API while reloading the plugin. */
      } finally {
        inFlight = false
      }
    }
    void tick()
    const timer = setInterval(tick, 1200)
    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [])

  const state = (overview && overview.state) || {}
  const activeId = overview && overview.activeId
  const recording = !!(activeId && state.status === 'recording')
  const nativeControl = !!(state.support && state.support.recordingControl === true)
  const hiddenForMeeting = state.controlHiddenForMeeting === true
  const eligible =
    recording && settings !== null && settings.floatingControlEnabled !== false && !hiddenForMeeting
  // The native window covers BOTH reasons to float: another DSH panel, and DSH
  // itself losing focus to another app. The DOM fallback can only cover the
  // first one because it is still painted inside the DSH page.
  const shouldFloat = eligible && (panelId !== 'recording-minutes' || !appFocused)
  const visible = shouldFloat && !nativeControl
  const paused = state.paused === true
  const issue = state.captureIssue || captureBridge.controller?.issue
  const focusSeq = Number(state.focusRequest) || 0
  const focusSeqSeen = React.useRef(null)

  React.useEffect(() => {
    if (!nativeControl) {
      focusSeqSeen.current = focusSeq
      return
    }
    const previous = focusSeqSeen.current
    focusSeqSeen.current = focusSeq
    if (previous !== null && focusSeq > previous && activeId) returnToRecording()
  }, [nativeControl, focusSeq, activeId])

  React.useEffect(() => {
    if (!nativeControl) return
    let stopped = false
    let retry = null
    const send = async () => {
      try {
        await apiRequest('/api/control-visibility', { method: 'POST', body: { visible: shouldFloat } })
      } catch {
        if (!stopped) retry = window.setTimeout(send, 1500)
      }
    }
    void send()
    return () => {
      stopped = true
      if (retry) window.clearTimeout(retry)
    }
  }, [nativeControl, shouldFloat])

  React.useEffect(() => {
    if (!visible) setMenuOpen(false)
  }, [visible])

  React.useEffect(() => {
    if (!menuOpen) return
    const closeOnOutsidePress = event => {
      if (hideMenuRef.current && event.target && hideMenuRef.current.contains(event.target)) return
      setMenuOpen(false)
    }
    const closeOnEscape = event => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  if (!visible) return null

  const captions = asList(state.captions)
  let latest = null
  for (let index = captions.length - 1; index >= 0; index -= 1) {
    if (String(captionEffectiveText(captions[index]) || '').trim()) {
      latest = captions[index]
      break
    }
  }
  const latestText = latest ? captionEffectiveText(latest).replace(/\s+/g, ' ').trim() : ''
  const activeMs = Number(state.activeMs) || 0
  const meeting = asList(overview && overview.meetings).find(item => item && item.id === activeId)
  const title = meeting && meeting.title ? meeting.title : '正在进行的录音'

  function returnToRecording() {
    // The main slot is unmounted while another panel is active, so its React
    // state is gone. Remember which live meeting to reopen before returning.
    captureBridge.returnToId = activeId || null
    try {
      if (clientServices.layout && typeof clientServices.layout.selectPanel === 'function') {
        clientServices.layout.selectPanel('recording-minutes')
      }
    } catch {}
    setPanelId('recording-minutes')
  }

  async function togglePause() {
    if (pending) return
    const shouldResume = paused
    setPending(shouldResume ? 'resume' : 'pause')
    setError('')
    try {
      const controller = captureBridge.controller
      const result = !shouldResume && controller?.state.active ? await controller.requestPause()
        : await apiRequest(shouldResume ? '/api/resume' : '/api/pause', { method: 'POST' })
      if (controller) {
        if (shouldResume) controller.resume()
        else controller.pause()
      }
      if (result && result.state) {
        setOverview(previous => (previous ? { ...previous, state: result.state } : previous))
      }
      await refreshOverview()
    } catch (failure) {
      setError((failure && failure.message) || '操作失败，请稍后重试')
      await refreshOverview()
    } finally {
      setPending('')
    }
  }

  async function finishRecording() {
    if (pending) return
    setPending('stop')
    setError('')
    try {
      const controller = captureBridge.controller
      if (controller) await controller.stop()
      else await apiRequest('/api/stop', { method: 'POST' })
      setOverview(previous =>
        previous ? { ...previous, activeId: null, state: { ...previous.state, status: 'idle', paused: false } } : previous,
      )
      await refreshOverview()
    } catch (failure) {
      setError((failure && failure.message) || '结束录音失败，请稍后重试')
      await refreshOverview()
    } finally {
      setPending('')
    }
  }

  async function hideControl(scope) {
    if (pending) return
    setMenuOpen(false)
    setPending('hide')
    setError('')
    setOverview(previous =>
      previous
        ? {
            ...previous,
            state: {
              ...previous.state,
              controlVisible: false,
              controlHiddenForMeeting: scope === 'meeting',
            },
          }
        : previous,
    )
    if (scope === 'always') {
      setSettings(previous => (previous ? { ...previous, floatingControlEnabled: false } : previous))
    }
    try {
      await apiRequest('/api/control-hide', { method: 'POST', body: { scope } })
      await refreshOverview()
      if (scope === 'always') {
        try {
          const next = await apiRequest('/api/settings')
          if (next && next.settings) setSettings(next.settings)
        } catch {}
      }
    } catch (failure) {
      setError((failure && failure.message) || '隐藏悬浮框失败，请稍后重试')
      await refreshOverview()
      if (scope === 'always') {
        try {
          const next = await apiRequest('/api/settings')
          if (next && next.settings) setSettings(next.settings)
        } catch {}
      }
    } finally {
      setPending('')
    }
  }

  return h(
    'aside',
    {
      className: cx('rm-float-control', (paused || issue) && 'is-paused'),
      role: 'region',
      'aria-label': '录音悬浮控制条',
      title: '点击卡片空白处回到当前录音',
      onClick: event => {
        if (event.target && event.target.closest && event.target.closest('button, input, textarea, select, a')) return
        if (menuOpen) {
          setMenuOpen(false)
          return
        }
        returnToRecording()
      },
    },
    h(
      'div',
      { className: 'rm-float-head' },
      h(
        'div',
        { className: 'rm-float-heading' },
        h('span', { className: 'rm-float-dot', 'aria-hidden': 'true' }),
        h(
          'span',
          { className: 'rm-float-status' },
          h('strong', null, paused ? '录音已暂停' : issue ? '采集异常' : '正在录音'),
          h('span', { className: 'rm-float-title' }, title),
        ),
      ),
      h(
        'div',
        { className: 'rm-float-head-actions' },
        h(
          'div',
          { className: 'rm-float-hide-wrap', ref: hideMenuRef },
          h(
            'button',
            {
              type: 'button',
              className: cx('rm-float-hide', menuOpen && 'is-open'),
              title: '隐藏悬浮框',
              'aria-label': '隐藏悬浮框',
              'aria-haspopup': 'menu',
              'aria-expanded': menuOpen ? 'true' : 'false',
              disabled: !!pending,
              onClick: event => {
                event.stopPropagation()
                setMenuOpen(open => !open)
              },
            },
            h(Icon, { name: 'eyeOff', size: 16 }),
          ),
          menuOpen
            ? h(
                'div',
                { className: 'rm-float-hide-menu', role: 'menu', 'aria-label': '隐藏悬浮框选项' },
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'menuitem',
                    className: 'rm-float-hide-option',
                    disabled: !!pending,
                    onClick: () => hideControl('meeting'),
                  },
                  h('strong', null, '本次会议隐藏'),
                  h('small', null, '本场录音期间不再显示悬浮框'),
                ),
                h('span', { className: 'rm-float-hide-divider', 'aria-hidden': 'true' }),
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'menuitem',
                    className: 'rm-float-hide-option',
                    disabled: !!pending,
                    onClick: () => hideControl('always'),
                  },
                  h('strong', null, '关闭悬浮框'),
                  h('small', null, '停用悬浮控制条，可在设置中重新开启'),
                ),
              )
            : null,
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-float-return',
            title: '回到当前录音会议',
            'aria-label': '回到当前录音会议',
            onClick: returnToRecording,
          },
          '回到录音',
          h(Icon, { name: 'arrowRight', size: 14 }),
        ),
      ),
    ),
    h(
      'p',
      { className: 'rm-float-text' },
      issue ? recordingMessage(issue) : latestText || (paused ? '已暂停，点击继续恢复采集与转写。' : '正在聆听，等待第一句转写…'),
    ),
    h(
      'div',
      { className: 'rm-float-wave', 'aria-hidden': 'true' },
      FLOAT_BARS.map((height, index) =>
        h('span', {
          key: index,
          style: {
            height: `${height}%`,
            animationDelay: `${-((index % 9) * 0.11)}s`,
            animationDuration: `${0.9 + (index % 5) * 0.15}s`,
          },
        }),
      ),
    ),
    h(
      'div',
      { className: 'rm-float-foot' },
      h('span', { className: 'rm-float-time' }, h(Icon, { name: 'clock', size: 14 }), formatClock(activeMs)),
      h(
        'div',
        { className: 'rm-float-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'rm-float-action primary',
            disabled: !!pending,
            'aria-busy': pending === 'pause' || pending === 'resume' ? 'true' : undefined,
            onClick: togglePause,
          },
          h(Icon, { name: paused ? 'play' : 'pause', size: 15 }),
          h('span', null, paused ? '继续' : '暂停'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rm-float-action stop',
            disabled: !!pending,
            'aria-busy': pending === 'stop' ? 'true' : undefined,
            onClick: finishRecording,
          },
          h(Icon, { name: 'stop', size: 13 }),
          h('span', null, pending === 'stop' ? '正在保存…' : '结束并保存'),
        ),
      ),
    ),
    error ? h('div', { className: 'rm-float-error', role: 'alert' }, error) : null,
  )
}

function App() {
  ensureStyles()
  const [overview, setOverview] = React.useState(null)
  const [loadError, setLoadError] = React.useState('')
  const [selectedId, setSelectedId] = React.useState(null)
  const [detail, setDetail] = React.useState(null)
  const [detailLoading, setDetailLoading] = React.useState(false)
  const [detailError, setDetailError] = React.useState('')
  const [consent, setConsent] = React.useState({ mic: true, systemAudio: false })
  const [sources, setSources] = React.useState({ mic: true, systemAudio: false })
  const [sourcePending, setSourcePending] = React.useState('')
  const [starting, setStarting] = React.useState(false)
  const [stopping, setStopping] = React.useState(false)
  const [notice, setNotice] = React.useState(null)
  const [now, setNow] = React.useState(Date.now())
  const [settings, setSettings] = React.useState(null)
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [overlayPending, setOverlayPending] = React.useState(false)
  const [deleteRequest, setDeleteRequest] = React.useState(null)
  const [deleteBusy, setDeleteBusy] = React.useState(false)
  const [deleteError, setDeleteError] = React.useState('')
  const [importUpload, setImportUpload] = React.useState(null)
  const [bootstrapOpen, setBootstrapOpen] = React.useState(false)

  const ctrlRef = React.useRef(captureBridge.controller)
  const levelRef = React.useRef(0)
  const selectedRef = React.useRef(null)
  const overviewRef = React.useRef(null)
  const settingsRef = React.useRef(null)
  const overlayPendingRef = React.useRef(false)
  const detailSeqRef = React.useRef(0)
  const startingRef = React.useRef(false)
  const stoppingRef = React.useRef(false)
  const sourcePendingRef = React.useRef('')
  const deleteBusyRef = React.useRef(false)
  const importUploadRef = React.useRef(null)
  const aliveRef = React.useRef(true)
  const noticeTimerRef = React.useRef(null)
  const bootstrapDismissedRef = React.useRef(false)
  const bootstrapState = overview && overview.state ? overview.state.bootstrap || null : null
  const bootstrapReady = !!(bootstrapState && bootstrapState.ready === true)

  React.useEffect(() => {
    if (bootstrapState && bootstrapState.ready === false && !bootstrapDismissedRef.current) {
      setBootstrapOpen(true)
    }
  }, [bootstrapState !== null, bootstrapReady])

  const closeBootstrap = React.useCallback(() => {
    bootstrapDismissedRef.current = true
    setBootstrapOpen(false)
  }, [])

  const pushNotice = React.useCallback((text, type = 'info', action = null) => {
    if (!text) return
    const id = Date.now() + Math.random()
    setNotice({ id, text: String(text), type: type || 'info', action: action || null })
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
    noticeTimerRef.current = setTimeout(
      () => {
        setNotice(current => (current && current.id === id ? null : current))
        noticeTimerRef.current = null
      },
      type === 'error' ? 9000 : type === 'success' ? 4500 : 6000,
    )
  }, [])

  const refreshOverview = React.useCallback(async () => {
    try {
      const data = await apiRequest('/api/overview')
      overviewRef.current = data
      if (aliveRef.current) {
        setOverview(data)
        setLoadError('')
      }
      return data
    } catch (error) {
      if (aliveRef.current) setLoadError(error.message || '无法连接本地录音服务')
      return null
    }
  }, [])

  const refreshSettings = React.useCallback(async () => {
    try {
      const data = await apiRequest('/api/settings')
      const next = data && data.settings ? data.settings : {}
      settingsRef.current = next
      if (aliveRef.current) setSettings(next)
      return next
    } catch {
      return settingsRef.current
    }
  }, [])

  const handleRefreshInterface = React.useCallback(() => {
    const liveOverview = overviewRef.current || {}
    const overviewState = liveOverview.state || {}
    const controller = captureBridge.controller || ctrlRef.current
    const captureActive = !!(controller && controller.state && controller.state.active)
    if (
      liveOverview.activeId ||
      overviewState.status === 'recording' ||
      captureActive ||
      startingRef.current ||
      stoppingRef.current
    ) {
      pushNotice('录音进行中，请先结束并保存录音，再刷新界面', 'info')
      return
    }
    window.location.reload()
  }, [pushNotice])

  React.useEffect(() => {
    const onRefreshKey = event => {
      if (event.altKey || event.shiftKey) return
      if (!(event.metaKey || event.ctrlKey)) return
      if (String(event.key || '').toLowerCase() !== 'r' || event.repeat) return
      event.preventDefault()
      handleRefreshInterface()
    }
    window.addEventListener('keydown', onRefreshKey, true)
    return () => window.removeEventListener('keydown', onRefreshKey, true)
  }, [handleRefreshInterface])

  const refreshDetail = React.useCallback(
    async (id = selectedRef.current, options = {}) => {
      if (!id) return null
      const seq = ++detailSeqRef.current
      try {
        const data = await apiRequest(`/api/meetings/${encodeURIComponent(id)}`)
        if (seq !== detailSeqRef.current) return data
        if (aliveRef.current) {
          setDetail(data)
          setDetailError('')
          setDetailLoading(false)
        }
        return data
      } catch (error) {
        if (seq !== detailSeqRef.current) return null
        if (error.status === 404) {
          if (aliveRef.current && selectedRef.current === id) {
            selectedRef.current = null
            setSelectedId(null)
            setDetail(null)
            setDetailLoading(false)
            setDetailError('')
            pushNotice('这篇录音纪要已不存在，可能已被移走或删除', 'error')
          }
          return null
        }
        if (aliveRef.current) {
          setDetailError(error.message || '无法读取这篇录音纪要')
          setDetailLoading(false)
          if (!options.silent) pushNotice(error.message || '无法读取这篇录音纪要', 'error')
        }
        return null
      }
    },
    [pushNotice],
  )

  const openMeeting = React.useCallback(id => {
    if (!id) return
    selectedRef.current = id
    setSelectedId(id)
    setDetail(null)
    setDetailError('')
    setDetailLoading(true)
  }, [])

  React.useEffect(() => {
    const requestedId = captureBridge.returnToId
    if (!requestedId || !overview) return
    const recording = !!(overview.activeId === requestedId && overview.state && overview.state.status === 'recording')
    if (!recording) {
      captureBridge.returnToId = null
      return
    }
    if (selectedId === requestedId) {
      captureBridge.returnToId = null
      return
    }
    captureBridge.returnToId = null
    openMeeting(requestedId)
  }, [overview, selectedId, openMeeting])

  async function handleImportAudio(file) {
    if (!file) return
    const liveOverview = overviewRef.current || {}
    const state = liveOverview.state || {}
    const currentImport = importUploadRef.current
    if ((currentImport && currentImport.active) || (state.importJob && state.importJob.active)) {
      pushNotice('已有一段音频正在导入，请稍候', 'info')
      return
    }
    if (state.status === 'recording') {
      pushNotice('录音进行中，请先结束并保存录音，再导入音频', 'info')
      return
    }
    if (file.size > 1024 * 1024 * 1024) {
      pushNotice('音频文件过大，最大支持 1 GB', 'error')
      return
    }
    const token = Date.now() + Math.random()
    const initial = { active: true, token, name: file.name || 'audio', size: file.size, progress: 0 }
    importUploadRef.current = initial
    if (aliveRef.current) setImportUpload(initial)
    try {
      const result = await uploadAudioFile(file, progress => {
        const current = importUploadRef.current
        if (!current || current.token !== token) return
        const updated = { ...current, progress }
        importUploadRef.current = updated
        if (aliveRef.current) setImportUpload(updated)
      })
      if (!result || !result.meetingId) throw new Error('音频导入未创建会议记录')
      importUploadRef.current = null
      if (aliveRef.current) setImportUpload(null)
      pushNotice('音频已接收，正在转写并识别讲话人', 'info')
      await refreshOverview()
      if (aliveRef.current) openMeeting(result.meetingId)
    } catch (error) {
      const failed = {
        active: false,
        failed: true,
        token,
        name: file.name || 'audio',
        size: file.size,
        error: error.message || '音频上传失败',
      }
      importUploadRef.current = failed
      if (aliveRef.current) setImportUpload(failed)
      pushNotice(failed.error, 'error')
      await refreshOverview()
    }
  }

  const backToList = React.useCallback(() => {
    selectedRef.current = null
    detailSeqRef.current += 1
    setSelectedId(null)
    setDetail(null)
    setDetailError('')
    setDetailLoading(false)
    refreshOverview().catch(() => {})
  }, [refreshOverview])

  React.useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
    }
  }, [])

  React.useEffect(() => {
    let cancelled = false
    let timer = null
    const tick = async () => {
      await refreshOverview()
      if (!cancelled) timer = setTimeout(tick, 1200)
    }
    tick()
    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
    }
  }, [refreshOverview])

  React.useEffect(() => {
    void refreshSettings()
  }, [refreshSettings])

  React.useEffect(() => {
    const tick = () => setNow(Date.now())
    const nowTimer = setInterval(tick, 500)
    const levelTimer = setInterval(() => {
      const controller = captureBridge.controller || ctrlRef.current
      levelRef.current = controller ? controller.level : 0
    }, 80)
    return () => {
      clearInterval(nowTimer)
      clearInterval(levelTimer)
    }
  }, [])

  React.useEffect(() => {
    selectedRef.current = selectedId
    if (!selectedId) {
      detailSeqRef.current += 1
      setDetail(null)
      setDetailError('')
      setDetailLoading(false)
      return
    }
    setDetail(null)
    setDetailError('')
    setDetailLoading(true)
  }, [selectedId])

  React.useEffect(() => {
    if (!selectedId) return undefined
    let cancelled = false
    let timer = null
    const tick = async () => {
      const data = await refreshDetail(selectedId, { silent: true })
      if (cancelled) return
      const live = !!(data && data.isRecording)
      const busy = !!(
        data &&
        ((data.job && data.job.status === 'running') ||
          (data.engine && data.engine.diarizing) ||
          data.isImporting === true ||
          (data.importJob && data.importJob.active === true))
      )
      // Ingest pushes draft/final text immediately. Keep a slower reconciliation
      // for speaker labels, edits and corrections, or poll normally for viewers.
      timer = setTimeout(tick, live ? (captureBridge.controller?.state.active ? 2200 : 650) : busy ? 1000 : 2200)
    }
    tick()
    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
    }
  }, [selectedId, refreshDetail])

  React.useEffect(() => {
    const handlers = {
      onEnded: async () => {
        ctrlRef.current = null
        await refreshOverview()
        if (selectedRef.current) await refreshDetail(selectedRef.current, { silent: true })
      },
      onSourcesChange: setSources,
      onFatal: async message => {
        pushNotice(message || '录音意外中断，请检查已录内容', 'error')
        const controller = ctrlRef.current || captureBridge.controller
        if (controller) {
          if (ctrlRef.current === controller) ctrlRef.current = null
          if (captureBridge.controller === controller) captureBridge.controller = null
          try {
            await controller.stop()
          } catch {}
        }
        await refreshOverview()
        const id = selectedRef.current
        if (id) await refreshDetail(id, { silent: true })
      },
      onNotice: message => pushNotice(message, 'info'),
    }
    captureBridge.handlers = handlers
    if (captureBridge.controller?.state.active) setSources(captureBridge.controller.sources)
    return () => {
      if (captureBridge.handlers === handlers) captureBridge.handlers = null
    }
  }, [pushNotice, refreshOverview, refreshDetail])

  async function handleStart() {
    if (startingRef.current || stoppingRef.current) return
    if (captureBridge.controller && captureBridge.controller.state.active) {
      const liveId = (overviewRef.current && overviewRef.current.activeId) || null
      if (liveId) openMeeting(liveId)
      return
    }
    if (!consent.mic && !consent.systemAudio) {
      pushNotice('请至少打开“系统声音”或“麦克风”中的一项', 'error')
      return
    }
    startingRef.current = true
    setStarting(true)
    let controller = null
    try {
      let fresh = null
      try {
        fresh = await refreshOverview()
      } catch {}
      const current = fresh || overviewRef.current
      const st = current && current.state ? current.state : null
      if (!st) throw new Error('本地录音服务尚未就绪，请稍后重试')
      if (st.status === 'recording') {
        if (current.activeId) openMeeting(current.activeId)
        throw new Error('当前已有一段录音正在进行')
      }
      if (st.bootstrap && (st.bootstrap.models?.core !== true || st.bootstrap.python?.ready !== true)) {
        setBootstrapOpen(true)
        throw new Error('请先完成运行环境初始化：语音模型、Python 运行环境与 Markdown 组件')
      }
      if (!st.models || st.models.core !== true) {
        throw new Error('首次使用前，请先下载本地语音识别模型')
      }
      if (consent.systemAudio && (!st.support || st.support.systemAudio !== true)) {
        throw new Error('当前设备暂不支持系统声音录制，请关闭“系统声音”后重试')
      }
      try {
        await refreshSettings()
      } catch {}
      controller = createCaptureController({
        onCaption: (caption, dir) => captureBridge.receive?.(caption, dir),
        onEnded: () => {
          if (captureBridge.controller !== controller) return
          captureBridge.controller = null
          captureBridge.handlers?.onEnded()
        },
        onFatal: message => {
          if (captureBridge.handlers) {
            captureBridge.handlers.onFatal(message)
          } else {
            const done = async () => {
              try {
                await controller.stop()
              } catch {}
              if (captureBridge.controller === controller) captureBridge.controller = null
            }
            done()
          }
        },
        onNotice: message => {
          if (captureBridge.handlers) captureBridge.handlers.onNotice(message)
        },
        onSourcesChange: next => captureBridge.handlers?.onSourcesChange(next),
        getSettings: () => settingsRef.current || {},
      })
      ctrlRef.current = controller
      captureBridge.controller = controller
      const result = await controller.start(
        { mic: !!consent.mic, systemAudio: !!consent.systemAudio },
        st,
      )
      const after = await refreshOverview()
      const startedId =
        (after && after.activeId) ||
        (result && result.state && result.state.dir ? basename(result.state.dir) : '') ||
        ''
      pushNotice(
        consent.systemAudio ? '录音已开始，正在采集系统声音并实时转写' : '录音已开始，正在实时转写',
        'success',
      )
      if (startedId) openMeeting(startedId)
      if (controller && controller.sources) setSources(controller.sources)
    } catch (error) {
      if (ctrlRef.current === controller) ctrlRef.current = null
      if (captureBridge.controller === controller) captureBridge.controller = null
      if (controller) {
        try {
          await controller.stop()
        } catch {}
      }
      await refreshOverview()
      pushNotice(error.message || '无法开始录音，请重试', 'error')
    } finally {
      startingRef.current = false
      setStarting(false)
      levelRef.current = 0
    }
  }

  async function handlePause() {
    try {
      const controller = captureBridge.controller || ctrlRef.current
      if (controller?.state.active) await controller.requestPause()
      else await apiRequest('/api/pause', { method: 'POST' })
      levelRef.current = 0
      await refreshOverview()
      if (selectedRef.current) await refreshDetail(selectedRef.current, { silent: true })
      pushNotice('录音已暂停，继续后将从原来的位置接着记录', 'info')
    } catch (error) {
      pushNotice(error.message || '暂停失败，请稍后重试', 'error')
      await refreshOverview()
    }
  }

  async function handleResume() {
    try {
      await apiRequest('/api/resume', { method: 'POST' })
      const controller = captureBridge.controller || ctrlRef.current
      if (controller) controller.resume()
      await refreshOverview()
      if (selectedRef.current) await refreshDetail(selectedRef.current, { silent: true })
      pushNotice('录音已继续，正在实时转写', 'info')
    } catch (error) {
      pushNotice(error.message || '继续录音失败，请稍后重试', 'error')
      await refreshOverview()
    }
  }

  async function handleStop() {
    if (stoppingRef.current) return
    stoppingRef.current = true
    setStopping(true)
    const controller = captureBridge.controller || ctrlRef.current
    const targetId =
      selectedRef.current || (overviewRef.current && overviewRef.current.activeId) || null
    try {
      const result = controller ? await controller.stop() : await apiRequest('/api/stop', { method: 'POST' })
      if (ctrlRef.current === controller) ctrlRef.current = null
      if (captureBridge.controller === controller) captureBridge.controller = null
      levelRef.current = 0
      await refreshOverview()
      if (targetId) await refreshDetail(targetId, { silent: true })
      if (!controller?.state.failure && !result?.state?.recordingEvent) {
        pushNotice('录音已结束并保存，可继续编辑纪要、笔记或生成 AI 总结', 'success')
      }
    } catch (error) {
      pushNotice(error.message || '结束录音失败，请稍后重试', 'error')
      await refreshOverview()
      if (targetId && selectedRef.current === targetId) {
        await refreshDetail(targetId, { silent: true })
      }
    } finally {
      stoppingRef.current = false
      setStopping(false)
      levelRef.current = 0
    }
  }

  async function handleToggleSource(kind, enabled) {
    const controller = captureBridge.controller || ctrlRef.current
    if (!controller || !controller.state.active) {
      pushNotice('页面尚未接入本次录音，请返回列表继续当前录音', 'error')
      return
    }
    if (sourcePendingRef.current || stoppingRef.current) return
    sourcePendingRef.current = kind
    setSourcePending(kind)
    const isMic = kind === 'mic'
    try {
      if (isMic) await controller.setMic(!!enabled)
      else await controller.setSystemAudio(!!enabled)
      if (controller.sources) setSources(controller.sources)
      await refreshOverview()
      if (selectedRef.current) await refreshDetail(selectedRef.current, { silent: true })
      pushNotice(
        isMic
          ? enabled
            ? '已打开麦克风，继续采集现场声音'
            : '已关闭麦克风，继续采集系统声音'
          : enabled
            ? '系统声音已打开，继续采集会议声音'
            : '已关闭系统声音，继续采集麦克风',
        'success',
      )
    } catch (error) {
      if (controller.sources) setSources(controller.sources)
      pushNotice(error.message || '切换录音来源失败，请重试', 'error')
      await refreshOverview()
    } finally {
      sourcePendingRef.current = ''
      setSourcePending('')
    }
  }

  async function handleStopOrphan() {
    if (stoppingRef.current) return
    stoppingRef.current = true
    setStopping(true)
    const targetId = (overviewRef.current && overviewRef.current.activeId) || selectedRef.current
    try {
      const result = await apiRequest('/api/stop', { method: 'POST' })
      await refreshOverview()
      if (targetId) {
        if (selectedRef.current === targetId) await refreshDetail(targetId, { silent: true })
        else if (!selectedRef.current) openMeeting(targetId)
        else {
          /* the user is looking at another meeting; leave the view untouched */
        }
      }
      if (!result?.state?.recordingEvent) pushNotice('录音已结束并保存', 'success')
    } catch (error) {
      pushNotice(error.message || '结束录音失败，请稍后重试', 'error')
      await refreshOverview()
    } finally {
      stoppingRef.current = false
      setStopping(false)
      levelRef.current = 0
    }
  }

  async function handleDownloadModels(onlyDiarization) {
    const download = overviewRef.current && overviewRef.current.state && overviewRef.current.state.download
    if (download && download.active) {
      pushNotice('本地模型正在下载中，请稍候', 'info')
      return
    }
    try {
      await apiRequest('/api/models/download', {
        method: 'POST',
        body: { core: !onlyDiarization, diarization: true },
      })
      pushNotice(
        onlyDiarization ? '开始下载说话人识别模型，完成后会自动可用于当前纪要' : '开始下载本地语音模型，请保持网络连接',
        'info',
      )
      await refreshOverview()
    } catch (error) {
      pushNotice(error.message || '无法开始下载模型', 'error')
      await refreshOverview()
    }
  }

  async function handleDownloadAsrModel(id) {
    const download = overviewRef.current && overviewRef.current.state && overviewRef.current.state.download
    if (download && download.active) {
      pushNotice('本地模型正在下载中，请稍候', 'info')
      return
    }
    const model = (ASR_CATALOG.models || []).find(item => item.id === id)
    try {
      await apiRequest('/api/models/asr/download', { method: 'POST', body: { id } })
      pushNotice(`开始下载${model ? ` ${model.shortName}` : '可选识别模型'}，请保持网络连接`, 'info')
      await refreshOverview()
    } catch (error) {
      pushNotice(error.message || '无法开始下载识别模型', 'error')
      await refreshOverview()
    }
  }

  async function handleRemoveAsrModel(id) {
    const model = (ASR_CATALOG.models || []).find(item => item.id === id)
    const name = model ? model.shortName : '该模型'
    const leave =
      typeof window === 'undefined' || typeof window.confirm !== 'function'
        ? true
        : window.confirm(`确定移除 ${name} 吗？下次使用前需要重新下载；已保存的设置和录音不会受影响。`)
    if (!leave) return
    try {
      await apiRequest('/api/models/asr/remove', { method: 'POST', body: { id } })
      pushNotice(`已移除 ${name}`, 'success')
      await refreshOverview()
    } catch (error) {
      pushNotice(error.message || '无法移除识别模型', 'error')
      await refreshOverview()
    }
  }

  async function handleToggleOverlay() {
    if (overlayPendingRef.current) return
    const current = settingsRef.current || {}
    const next = !(current.overlayEnabled === true)
    overlayPendingRef.current = true
    setOverlayPending(true)
    try {
      const data = await apiRequest('/api/settings', { method: 'POST', body: { overlayEnabled: next } })
      const saved = (data && data.settings) || { ...current, overlayEnabled: next }
      settingsRef.current = saved
      setSettings(saved)
      await refreshOverview()
      pushNotice(next ? '字幕浮窗已开启，录音时会显示最新转写' : '字幕浮窗已隐藏，录音与转写不受影响', 'success')
    } catch (error) {
      pushNotice(error.message || '无法切换字幕浮窗', 'error')
      await refreshSettings()
    } finally {
      overlayPendingRef.current = false
      setOverlayPending(false)
    }
  }

  const requestDeleteMeeting = React.useCallback(
    meeting => {
      if (!meeting || !meeting.id || deleteBusyRef.current) return
      const current = overviewRef.current || {}
      const state = current.state || {}
      if (current.activeId || state.status === 'recording' || startingRef.current || stoppingRef.current) {
        pushNotice('录音进行中，请先结束并保存录音，再删除纪要', 'info')
        return
      }
      setDeleteError('')
      setDeleteRequest({ id: meeting.id, title: meeting.title || '未命名录音纪要' })
    },
    [pushNotice],
  )

  const cancelDeleteMeeting = React.useCallback(() => {
    if (deleteBusyRef.current) return
    setDeleteRequest(null)
    setDeleteError('')
  }, [])

  const confirmDeleteMeeting = React.useCallback(async () => {
    if (!deleteRequest || deleteBusyRef.current) return
    const target = deleteRequest
    deleteBusyRef.current = true
    setDeleteBusy(true)
    setDeleteError('')
    try {
      const result = await apiRequest('/api/meetings/delete', { method: 'POST', body: { ids: [target.id] } })
      const deleted = Array.isArray(result && result.deleted) ? result.deleted : []
      if (!deleted.includes(target.id)) throw new Error('删除失败，请刷新列表后重试')
      if (selectedRef.current === target.id) backToList()
      setDeleteRequest(null)
      await refreshOverview()
      pushNotice('录音纪要已删除', 'success')
    } catch (error) {
      setDeleteError(error.message || '删除失败，请稍后重试')
      await refreshOverview()
    } finally {
      deleteBusyRef.current = false
      setDeleteBusy(false)
    }
  }, [deleteRequest, backToList, refreshOverview, pushNotice])

  const captureConnected = !!(
    ctrlRef.current &&
    ctrlRef.current.state.active &&
    !ctrlRef.current.state.stopping
  )

  let content = null
  if (settingsOpen) {
    content = h(SettingsView, {
      overview,
      settings,
      onClose: () => setSettingsOpen(false),
      onSaved: next => {
        settingsRef.current = next
        setSettings(next)
        refreshOverview().catch(() => {})
      },
      pushNotice,
      onDownloadModels: handleDownloadModels,
      onDownloadAsrModel: handleDownloadAsrModel,
      onRemoveAsrModel: handleRemoveAsrModel,
      onRefresh: handleRefreshInterface,
      onOpenBootstrap: () => setBootstrapOpen(true),
    })
  } else if (selectedId && !detail) {
    const loadingTitle = detailError
      ? '未能打开这篇录音纪要'
      : detailLoading
        ? '正在打开录音纪要…'
        : '正在准备…'
    const loadingText = detailError
      ? detailError
      : '正在读取本机的逐字稿、笔记与纪要文件。'
    content = h(
      'div',
      { className: 'rm-home-scroll' },
      h(
        'div',
        { className: 'rm-home-inner', style: { paddingTop: 112 } },
        h(
          'div',
          { className: 'rm-empty-history' },
          h(
            'div',
            { className: 'rm-empty-art' },
            detailError
              ? h(Icon, { name: 'alert', size: 28 })
              : h(Icon, { name: 'loading', size: 28, className: 'rm-spin' }),
          ),
          h(
            'div',
            null,
            h('h3', { className: 'rm-empty-title' }, loadingTitle),
            h('p', { className: 'rm-empty-text' }, loadingText),
            detailError
              ? h(
                  'div',
                  { style: { marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' } },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'rm-btn accent small',
                      onClick: async () => {
                        setDetailError('')
                        setDetailLoading(true)
                        await refreshDetail(selectedId, { silent: true })
                      },
                    },
                    h(Icon, { name: 'refresh', size: 14 }),
                    '重试',
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'rm-btn ghost small', onClick: backToList },
                    h(Icon, { name: 'arrowLeft', size: 14 }),
                    '返回会议列表',
                  ),
                )
              : null,
          ),
        ),
      ),
    )
  } else if (selectedId && detail) {
    const live = detail.isRecording === true
    content = live
      ? h(LiveRecordingView, {
          key: `${selectedId}:live`,
          detail,
          overview,
          selectedId,
          settings,
          captureConnected,
          levelRef,
          stopping,
          sources,
          sourcePending,
          onToggleSource: handleToggleSource,
          onToggleOverlay: handleToggleOverlay,
          overlayPending,
          onOpenSettings: () => setSettingsOpen(true),
          onRefresh: handleRefreshInterface,
          onBack: backToList,
          onPause: handlePause,
          onResume: handleResume,
          onStop: handleStop,
          onRefreshDetail: refreshDetail,
          pushNotice,
        })
      : h(DetailView, {
          key: `${selectedId}:detail`,
          detail,
          overview,
          selectedId,
          captureConnected,
          levelRef,
          stopping,
          settings,
          onBack: backToList,
          onPause: handlePause,
          onResume: handleResume,
          onStop: handleStop,
          onDownloadModels: handleDownloadModels,
          onRefreshDetail: refreshDetail,
          pushNotice,
          onOpenMeeting: openMeeting,
          onOpenSettings: () => setSettingsOpen(true),
          onRefresh: handleRefreshInterface,
        })
  } else {
    content = h(HomeView, {
      overview,
      loadError,
      consent,
      onConsentChange: next => setConsent(next),
      onStart: handleStart,
      starting,
      stopping,
      captureConnected,
      onStopOrphan: handleStopOrphan,
      onOpenMeeting: openMeeting,
      onOpenSettings: () => setSettingsOpen(true),
      onOpenBootstrap: () => {
        bootstrapDismissedRef.current = false
        setBootstrapOpen(true)
      },
      onRefresh: handleRefreshInterface,
      onDownloadModels: handleDownloadModels,
      onImportAudio: handleImportAudio,
      importUpload,
      onRequestDelete: requestDeleteMeeting,
      deletingId: deleteBusy && deleteRequest ? deleteRequest.id : '',
      onRetry: () => refreshOverview(),
      now,
    })
  }

  return h(
    'div',
    { className: 'rm-root' },
    content,
    bootstrapOpen && bootstrapState
      ? h(BootstrapDialog, {
          bootstrap: bootstrapState,
          download: overview && overview.state ? overview.state.download || null : null,
          onClose: closeBootstrap,
          onRefresh: refreshOverview,
          pushNotice,
        })
      : null,
    deleteRequest
      ? h(DeleteMeetingDialog, {
          meeting: deleteRequest,
          deleting: deleteBusy,
          error: deleteError,
          onCancel: cancelDeleteMeeting,
          onConfirm: confirmDeleteMeeting,
        })
      : null,
    notice
      ? h(
          'div',
          {
            className: cx('rm-toast', notice.type === 'error' && 'error', notice.type === 'success' && 'success'),
            role: notice.type === 'error' ? 'alert' : 'status',
          },
          h('span', null, notice.text),
          notice.action
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'rm-toast-action',
                  onClick: () => {
                    const action = notice.action
                    setNotice(null)
                    try {
                      Promise.resolve(action.onClick()).catch(() => {})
                    } catch {}
                  },
                },
                notice.action.label,
              )
            : null,
          h(
            'button',
            {
              type: 'button',
              className: 'rm-toast-close',
              onClick: () => setNotice(null),
              'aria-label': '关闭提示',
            },
            h(Icon, { name: 'close', size: 14 }),
          ),
        )
      : null,
  )
}

function SidebarEntryIcon() {
  return h(Icon, { name: 'wave', size: 18 })
}

return {
  inject: ['slots', 'locale', 'layout'],
  apply(ctx) {
    ensureStyles()
    clientServices.layout = ctx.layout || null
    ctx.effect(() => ctx.locale.register(NS, DICT), 'recording-minutes: dictionary')
    ctx.effect(
      () =>
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: 'recording-minutes',
              order: 21,
              locale: NS,
              // DSH 0.3 resolves the sidebar label verbatim; use the Chinese
              // product name directly so it never falls back to a locale key.
              label: () => '录音纪要',
            },
            SidebarEntryIcon,
          ),
        ),
      'recording-minutes: sidebar entry',
    )
    ctx.effect(
      () =>
        ctx.slots.inject('main', () =>
          ctx.slots.register(
            {
              name: 'main',
              key: 'recording-minutes',
              locale: NS,
            },
            App,
          ),
        ),
      'recording-minutes: page',
    )
    ctx.effect(
      () =>
        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'recording-minutes.control',
              order: 40,
              locale: NS,
            },
            RecordingOverlay,
          ),
        ),
      'recording-minutes: floating control',
    )
  },
}
}


window.__ModuleLoader__.load({
  id: 'dsh-recording-minutes',
  factory(require) {
    const React = require('react')
    return createRecordingClient(React, React.createElement)
  },
})

})();
