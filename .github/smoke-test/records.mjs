// @ts-check
/**
 * Helpers shared by the offline check scripts: reading what receiver.mjs
 * recorded, and reporting problems as GitHub Actions errors.
 */
import { readFileSync } from 'node:fs'

/**
 * One request as receiver.mjs recorded it.
 *
 * @typedef {object} RecordedRequest
 * @property {string | undefined} method
 * @property {string | undefined} path URL path and query
 * @property {string | undefined} contentType
 * @property {string | undefined} authorization
 * @property {number} bytes body size in bytes
 * @property {string} body
 */

/**
 * One message as smtp-receiver.mjs recorded it.
 *
 * @typedef {object} SmtpRecord
 * @property {{ user: string, pass: string } | null} auth credentials given, if any
 * @property {string | null} mailFrom envelope sender (MAIL FROM)
 * @property {string[]} rcptTo envelope recipients (RCPT TO)
 * @property {string} message the message as sent, headers and body
 */

/**
 * Reads a receiver log. A missing or empty log gives an empty list.
 *
 * @template {RecordedRequest | SmtpRecord} T
 * @param {string} logFile
 * @returns {T[]} records of the type the caller's receiver writes
 */
export const readRecords = (logFile) => {
  let text
  try {
    text = readFileSync(logFile, 'utf8')
  } catch {
    return []
  }
  return text
    .split('\n')
    .filter((line) => line.length > 0)
    .map((line) => JSON.parse(line))
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
export const isObject = (value) =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * Prints each error as a GitHub Actions error annotation, or a success line.
 *
 * @param {string} label destination name, prefixed to each error
 * @param {string[]} errors
 * @returns {boolean} true if there were no errors
 */
export const report = (label, errors) => {
  errors.forEach((error) => console.log(`::error::${label}: ${error}`))
  if (errors.length === 0) console.log('All checks passed')
  return errors.length === 0
}
