// This factory is also inlined into the browser bundle. Keep the transforms
// independent of React so selection, keyboard and Markdown behavior can be tested.
export function createNoteTools() {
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
