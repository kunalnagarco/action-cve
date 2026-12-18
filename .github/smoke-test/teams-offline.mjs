// @ts-check
/**
 * Offline check for the Microsoft Teams destination, used by the smoke test.
 * It needs no Microsoft account: the action posts to receiver.mjs instead of
 * a real Teams webhook, and this script checks what was recorded.
 *
 *   node teams-offline.mjs <log-file>
 *
 * Checks that every message is under the Teams size limit and shaped as
 * Workflows expects, the parts are numbered in order, and together they
 * hold every alert the heading announces. Exits 1, with an ::error:: line
 * per problem, if anything is wrong.
 *
 * It cannot tell whether Microsoft would accept the card. It catches
 * regressions in what the action sends.
 */
import { isObject, readRecords, report } from './records.mjs'

/** @typedef {import('./records.mjs').RecordedRequest} RecordedRequest */

/** Teams rejects messages over 28 KB. */
const MAX_MESSAGE_BYTES = 28 * 1024

const HEADING =
  /^You have (\d+) vulnerabilities in (\S+?)(?: \(part (\d+) of (\d+)\))?$/

/**
 * Checks one recorded request and returns what the rest of the check needs.
 *
 * @param {RecordedRequest} record
 * @param {number} index
 * @param {string[]} errors problems found are pushed here
 * @returns {{ total: number, repo: string, part: number | null, of: number | null, alerts: number } | null}
 */
const checkMessage = (record, index, errors) => {
  const label = `Message ${index + 1}`
  if (record.method !== 'POST')
    errors.push(`${label}: method ${record.method}, expected POST`)
  if (!record.contentType?.startsWith('application/json')) {
    errors.push(
      `${label}: content type ${record.contentType}, expected application/json`,
    )
  }
  if (record.bytes > MAX_MESSAGE_BYTES) {
    errors.push(
      `${label}: ${record.bytes} bytes, over the ${MAX_MESSAGE_BYTES}-byte Teams limit`,
    )
  }

  /** @type {unknown} */
  let message
  try {
    message = JSON.parse(record.body)
  } catch {
    errors.push(`${label}: body is not JSON`)
    return null
  }
  if (!isObject(message) || message.type !== 'message') {
    errors.push(`${label}: type is not "message"`)
    return null
  }
  const { attachments } = message
  if (!Array.isArray(attachments) || attachments.length !== 1) {
    errors.push(`${label}: expected exactly one attachment`)
    return null
  }
  const [attachment] = attachments
  if (
    !isObject(attachment) ||
    attachment.contentType !== 'application/vnd.microsoft.card.adaptive'
  ) {
    errors.push(`${label}: attachment is not an adaptive card`)
    return null
  }
  const card = attachment.content
  if (
    !isObject(card) ||
    card.type !== 'AdaptiveCard' ||
    typeof card.version !== 'string' ||
    !Array.isArray(card.body)
  ) {
    errors.push(`${label}: card needs type AdaptiveCard, a version and a body`)
    return null
  }

  /** @type {unknown[]} */
  const body = card.body
  const headings = body
    .filter((item) => isObject(item) && item.type === 'TextBlock')
    .map((item) => (isObject(item) ? String(item.text) : ''))
    .map((text) => HEADING.exec(text))
    .filter((match) => match !== null)
  if (headings.length !== 1) {
    errors.push(
      `${label}: expected one "You have N vulnerabilities in ..." heading, found ${headings.length}`,
    )
    return null
  }
  const [, total, repo, part, of] = headings[0]
  const alerts = body.filter(
    (item) => isObject(item) && item.type === 'Container',
  ).length
  if (alerts === 0) errors.push(`${label}: holds no alerts`)

  return {
    total: Number(total),
    repo,
    part: part === undefined ? null : Number(part),
    of: of === undefined ? null : Number(of),
    alerts,
  }
}

/**
 * @param {string} logFile
 * @returns {boolean} true if every check passed
 */
const check = (logFile) => {
  /** @type {RecordedRequest[]} */
  const records = readRecords(logFile)
  if (records.length === 0) {
    console.log('::error::Teams (offline): the action sent no messages')
    return false
  }

  /** @type {string[]} */
  const errors = []
  const messages = records.map((record, index) =>
    checkMessage(record, index, errors),
  )

  const valid = messages.filter((message) => message !== null)
  if (valid.length === messages.length) {
    const [first] = valid
    const count = valid.length
    if (valid.some((m) => m.total !== first.total || m.repo !== first.repo)) {
      errors.push('Headings disagree on the total or the repository')
    }
    if (count === 1 && first.part !== null) {
      errors.push('A single message should have no "part x of y" text')
    }
    if (count > 1) {
      valid.forEach((m, i) => {
        if (m.part !== i + 1 || m.of !== count) {
          errors.push(
            `Message ${i + 1} is labelled part ${m.part} of ${m.of}, expected part ${i + 1} of ${count}`,
          )
        }
      })
    }
    const sent = valid.reduce((sum, m) => sum + m.alerts, 0)
    if (sent !== first.total) {
      errors.push(
        `The heading announces ${first.total} alerts but ${sent} were sent`,
      )
    }
  }

  records.forEach((record, i) => {
    const alerts = messages[i]?.alerts ?? '?'
    console.log(`Message ${i + 1}: ${record.bytes} bytes, ${alerts} alerts`)
  })
  return report('Teams (offline)', errors)
}

const [logFile] = process.argv.slice(2)
if (logFile) {
  process.exitCode = check(logFile) ? 0 : 1
} else {
  console.error('Usage: teams-offline.mjs <log-file>')
  process.exitCode = 2
}
