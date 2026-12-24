/**
 * Regression tests for the generator's Python discovery and validator output
 * parsing. Windows commonly exposes `python` / `py -3` instead of `python3`;
 * picking the wrong command used to leave stdout empty and be reported as an
 * AI-content validation failure.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import {
  findPython,
  parseValidation,
  pythonCandidates,
} from '../host/recording-generator.js'

test('Windows candidates include python and the py -3 launcher', () => {
  const candidates = pythonCandidates({ ProgramFiles: 'C:\\Program Files' }, 'win32', 'C:\\Users\\demo')
  const commands = candidates.map(item => `${item.command}${item.args.length ? ' ' + item.args.join(' ') : ''}`)
  assert.ok(commands.includes('python'))
  assert.ok(commands.includes('python3'))
  assert.ok(commands.includes('py -3'))
  assert.ok(commands.indexOf('python') < commands.indexOf('python3'))
  assert.ok(!candidates.some(item => item.command === '/usr/bin/python3'))
})

test('an explicit Python path wins on every platform', () => {
  const env = { DSH_RECORDING_MINUTES_PYTHON: 'C:\\Tools\\Python311\\python.exe' }
  const candidates = pythonCandidates(env, 'win32', 'C:\\Users\\demo')
  assert.deepEqual(candidates[0], { command: env.DSH_RECORDING_MINUTES_PYTHON, args: [] })
})

test('findPython returns the concrete interpreter reported by a launcher and skips failures', () => {
  const seen = []
  const found = findPython({
    env: {},
    osPlatform: 'win32',
    home: 'C:\\Users\\demo',
    probe: candidate => {
      seen.push(candidate.command)
      if (candidate.command === 'python') return null
      if (candidate.command === 'python3') return 'C:\\Python311\\python.exe'
      return null
    },
  })
  assert.equal(found, 'C:\\Python311\\python.exe')
  assert.deepEqual(seen.slice(0, 2), ['python', 'python3'])
})

test('findPython returns null instead of silently falling back to python3', () => {
  const found = findPython({
    env: {},
    osPlatform: 'win32',
    home: 'C:\\Users\\demo',
    probe: () => null,
  })
  assert.equal(found, null)
})

test('parseValidation tolerates BOM, launcher hints and trailing output', () => {
  const payload = JSON.stringify({ valid: false, errors: ['缺少标题'], warnings: [], stats: { chapters: 1 } })
  const stdout = `\uFEFF注意：{不是 JSON} 请使用 --json\n${payload}\n结束\n`
  assert.deepEqual(parseValidation(stdout), JSON.parse(payload))
  assert.deepEqual(parseValidation(JSON.stringify({ valid: true, errors: [] })), { valid: true, errors: [] })
})

test('parseValidation returns null for empty or non-JSON output', () => {
  assert.equal(parseValidation(''), null)
  assert.equal(parseValidation('   \r\n'), null)
  assert.equal(parseValidation('FAIL: cannot read JSON'), null)
  assert.equal(parseValidation('{}'), null)
})
