/**
 * Nano ID 字符表配置。
 */
export interface NanoIdOptions {
  digits: boolean
  lowercase: boolean
  uppercase: boolean
  symbols: boolean
  excludeEnabled: boolean
  excludedChars: string
}

export const NANO_ID_CHAR_GROUPS = {
  digits: '0123456789',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  symbols: '_-',
} as const

/**
 * 根据勾选的项目生成可用字符表。
 * 关闭排除时不读取排除字符；启用时排除输入中出现的任意字符。
 */
export function buildNanoIdAlphabet(options: NanoIdOptions): string {
  let alphabet = ''
  if (options.digits) alphabet += NANO_ID_CHAR_GROUPS.digits
  if (options.lowercase) alphabet += NANO_ID_CHAR_GROUPS.lowercase
  if (options.uppercase) alphabet += NANO_ID_CHAR_GROUPS.uppercase
  if (options.symbols) alphabet += NANO_ID_CHAR_GROUPS.symbols

  if (options.excludeEnabled) {
    const excluded = new Set(options.excludedChars)
    alphabet = Array.from(alphabet).filter((char) => !excluded.has(char)).join('')
  }

  return alphabet
}

/**
 * 使用 Web Crypto 生成 Nano ID。
 * 通过拒绝采样避免取模偏差；调用方需保证字符表非空。
 */
export function generateNanoId(alphabet: string, length: number): string {
  const chars = Array.from(alphabet)
  if (chars.length === 0) {
    throw new Error('Nano ID alphabet must not be empty')
  }
  if (!Number.isInteger(length) || length < 1) {
    throw new Error('Nano ID length must be a positive integer')
  }

  // 只接受落在 [0, limit) 的随机字节，使每个字符等概率出现。
  const limit = Math.floor(256 / chars.length) * chars.length
  const bytes = new Uint8Array(length)
  const result: string[] = []
  while (result.length < length) {
    globalThis.crypto.getRandomValues(bytes)
    for (const byte of bytes) {
      if (byte < limit) {
        result.push(chars[byte % chars.length])
        if (result.length === length) break
      }
    }
  }
  return result.join('')
}
