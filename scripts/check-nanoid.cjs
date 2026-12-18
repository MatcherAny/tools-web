// 验证 Nano ID 的字符表筛选、排除字符、长度与无偏随机采样。
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')
const { webcrypto } = require('node:crypto')

function loadNanoId(random = webcrypto) {
  const source = fs.readFileSync(path.join(__dirname, '..', 'src/utils/nanoid.ts'), 'utf8')
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText
  const exports = {}
  vm.runInNewContext(code, { exports, crypto: random })
  return exports
}

const { buildNanoIdAlphabet: build, generateNanoId: generate } = loadNanoId()
const options = {
  digits: true,
  lowercase: true,
  uppercase: false,
  symbols: false,
  excludeEnabled: false,
  excludedChars: '',
}
const digitsAndLower = '0123456789abcdefghijklmnopqrstuvwxyz'

assert.equal(build({ ...options, digits: false, lowercase: false }), '')
assert.equal(build(options), digitsAndLower)
assert.equal(build({ ...options, digits: false }), options.lowercase ? 'abcdefghijklmnopqrstuvwxyz' : '')
assert.equal(build({ ...options, digits: false, lowercase: false, uppercase: true }), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
assert.equal(build({ ...options, digits: false, lowercase: false, symbols: true }), '_-')
assert.equal(build({ ...options, digits: true, lowercase: true, uppercase: true, symbols: true }).length, 64)

const excluded = '0oO1iIlLq9g'
const excludedAlphabet = build({ ...options, excludeEnabled: true, excludedChars: excluded })
assert.equal(excludedAlphabet.length, 28)
for (const char of excluded) assert.ok(!excludedAlphabet.includes(char))
assert.equal(build({ ...options, excludeEnabled: false, excludedChars: excluded }), digitsAndLower)
assert.equal(
  build({ ...options, digits: false, lowercase: false, uppercase: false, symbols: false, excludeEnabled: true, excludedChars: 'x' }),
  ''
)
assert.equal(
  build({ ...options, digits: false, lowercase: false, uppercase: false, symbols: true, excludeEnabled: true, excludedChars: '_-' }),
  ''
)

for (let i = 0; i < 200; i++) {
  const id = generate(digitsAndLower, 8)
  assert.equal(id.length, 8)
  assert.ok([...id].every((char) => digitsAndLower.includes(char)))
  const filtered = generate(excludedAlphabet, 16)
  assert.equal(filtered.length, 16)
  assert.ok([...filtered].every((char) => excludedAlphabet.includes(char)))
  assert.ok([...filtered].every((char) => !excluded.includes(char)))
}

assert.equal(generate('Q', 256), 'Q'.repeat(256))
assert.throws(() => generate('', 8), /alphabet/)
assert.throws(() => generate('abc', 0), /length/)
assert.throws(() => generate('abc', 1.5), /length/)

// 字符表长度为 3 时，随机字节 255 应被拒绝（256 不能被 3 整除）。
const queued = [[255, 0, 1], [2, 0, 0]]
const fakeCrypto = {
  getRandomValues(target) {
    const next = queued.shift()
    if (!next) throw new Error('Unexpected random call')
    target.set(next)
    return target
  },
}
const { generateNanoId: generateWithStub } = loadNanoId(fakeCrypto)
assert.equal(generateWithStub('abc', 3), 'abc')
assert.equal(queued.length, 0)

console.log('Nano ID checks passed: alphabet selection, exclusions, length limits and unbiased sampling.')
