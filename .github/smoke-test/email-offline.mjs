// @ts-check
/**
 * Offline check for the email destination, used by the smoke test. It needs
 * no mail account: SMTP goes to smtp-receiver.mjs, and SES goes to
 * receiver.mjs through the AWS SDK's AWS_ENDPOINT_URL_SESV2 override. This
 * script checks what both recorded.
 *
 *   node email-offline.mjs <smtp-log> <ses-log>
 *
 * Expects one message through each transport, sent with the fake settings
 * the smoke test gave the action, read from:
 *   EXPECTED_FROM, EXPECTED_RECIPIENTS (comma-separated), EXPECTED_SUBJECT
 *   EXPECTED_ALERTS                 alerts the action should have sent
 *   EXPECTED_SMTP_USER, EXPECTED_SMTP_PASSWORD
 *   EXPECTED_SES_REGION, EXPECTED_SES_ACCESS_KEY_ID
 *
 * For each message it checks the sender, the recipients (in the envelope
 * only, so they stay hidden from each other), the subject, and that the HTML
 * table holds one complete row per alert. For SMTP it checks the login; for
 * SES, the request's address and signing key. Exits 1, with an ::error::
 * line per problem, if anything is wrong.
 *
 * It cannot tell whether a real mail server would accept or deliver the
 * message. It catches regressions in what the action sends.
 */
import { isObject, readRecords, report } from './records.mjs'

/** @typedef {import('./records.mjs').RecordedRequest} RecordedRequest */
/** @typedef {import('./records.mjs').SmtpRecord} SmtpRecord */

/**
 * @typedef {object} Expected
 * @property {string} from
 * @property {string[]} recipients
 * @property {string} subject
 * @property {number} alerts
 */

/**
 * @param {string} name
 * @returns {string}
 */
const requireEnv = (name) => {
  const value = process.env[name]
  if (!value) {
    console.error(`${name} is not set`)
    process.exit(2)
  }
  return value
}

/**
 * Decodes a quoted-printable body to UTF-8 text.
 *
 * @param {string} text
 * @returns {string}
 */
const decodeQuotedPrintable = (text) => {
  const joined = text.replace(/=\r?\n/g, '')
  /** @type {number[]} */
  const bytes = []
  for (let i = 0; i < joined.length; i += 1) {
    const hex = joined.slice(i + 1, i + 3)
    if (joined[i] === '=' && /^[0-9A-F]{2}$/i.test(hex)) {
      bytes.push(parseInt(hex, 16))
      i += 2
    } else {
      bytes.push(...Buffer.from(joined[i], 'utf8'))
    }
  }
  return Buffer.from(bytes).toString('utf8')
}

/**
 * Decodes RFC 2047 encoded words, as in "=?UTF-8?Q?...?=" subjects.
 *
 * @param {string} value
 * @returns {string}
 */
const decodeHeader = (value) =>
  value.replace(
    /=\?([^?]+)\?([BQ])\?([^?]*)\?=/gi,
    (_, _charset, encoding, text) =>
      encoding.toUpperCase() === 'B'
        ? Buffer.from(text, 'base64').toString('utf8')
        : decodeQuotedPrintable(text.replace(/_/g, ' ')),
  )

/**
 * Splits a MIME message into lower-cased, unfolded headers and its body.
 *
 * @param {string} message
 * @returns {{ headers: Map<string, string>, body: string }}
 */
const parseMessage = (message) => {
  const normalized = message.replace(/\r\n/g, '\n')
  const split = normalized.indexOf('\n\n')
  const head = split === -1 ? normalized : normalized.slice(0, split)
  const body = split === -1 ? '' : normalized.slice(split + 2)
  /** @type {Map<string, string>} */
  const headers = new Map()
  head
    .replace(/\n[ \t]+/g, ' ')
    .split('\n')
    .forEach((line) => {
      const colon = line.indexOf(':')
      if (colon > 0) {
        headers.set(
          line.slice(0, colon).trim().toLowerCase(),
          line.slice(colon + 1).trim(),
        )
      }
    })
  return { headers, body }
}

/**
 * Finds the HTML part of a message, decoded. Handles a single-part message
 * and one level of multipart.
 *
 * @param {string} message
 * @returns {string | null}
 */
const findHtml = (message) => {
  const { headers, body } = parseMessage(message)
  const contentType = headers.get('content-type') ?? ''
  const boundary = /boundary="?([^";]+)"?/i.exec(contentType)
  if (contentType.toLowerCase().startsWith('multipart/') && boundary) {
    const parts = body.split(`--${boundary[1]}`).slice(1, -1)
    for (const part of parts) {
      const html = findHtml(part.replace(/^\n/, ''))
      if (html !== null) return html
    }
    return null
  }
  if (!contentType.toLowerCase().startsWith('text/html')) return null
  const encoding = (
    headers.get('content-transfer-encoding') ?? '7bit'
  ).toLowerCase()
  if (encoding === 'quoted-printable') return decodeQuotedPrintable(body)
  if (encoding === 'base64') {
    return Buffer.from(body.replace(/\s/g, ''), 'base64').toString('utf8')
  }
  return body
}

/**
 * @param {string[]} actual
 * @param {string[]} expected
 * @returns {boolean} true if both hold the same addresses, in any order
 */
const sameAddresses = (actual, expected) => {
  const normalize = (/** @type {string[]} */ list) =>
    list.map((address) => address.trim().toLowerCase()).sort()
  return (
    JSON.stringify(normalize(actual)) === JSON.stringify(normalize(expected))
  )
}

/**
 * Checks a message's headers and HTML, whichever transport sent it.
 *
 * @param {string} message
 * @param {string} label
 * @param {Expected} expected
 * @param {string[]} errors problems found are pushed here
 */
const checkMessage = (message, label, expected, errors) => {
  const { headers } = parseMessage(message)
  const from = headers.get('from') ?? ''
  if (!from.toLowerCase().includes(expected.from.toLowerCase())) {
    errors.push(`${label}: From is "${from}", expected ${expected.from}`)
  }
  const subject = decodeHeader(headers.get('subject') ?? '')
  if (subject !== expected.subject) {
    errors.push(
      `${label}: subject is "${subject}", expected "${expected.subject}"`,
    )
  }
  // The list is sent as BCC: no recipient may appear in a header
  ;['to', 'cc', 'bcc'].forEach((name) => {
    const value = (headers.get(name) ?? '').toLowerCase()
    expected.recipients.forEach((recipient) => {
      if (value.includes(recipient.toLowerCase())) {
        errors.push(
          `${label}: ${recipient} is visible in the ${name} header, so recipients can see each other`,
        )
      }
    })
  })

  const html = findHtml(message)
  if (html === null) {
    errors.push(`${label}: no text/html content`)
    return
  }
  const tbody = /<tbody>([\s\S]*)<\/tbody>/i.exec(html)
  if (!tbody) {
    errors.push(`${label}: the HTML has no alert table`)
    return
  }
  const rows = tbody[1].match(/<tr>[\s\S]*?<\/tr>/gi) ?? []
  if (rows.length !== expected.alerts) {
    errors.push(
      `${label}: the table has ${rows.length} alert rows, expected ${expected.alerts}`,
    )
  }
  rows.forEach((row, i) => {
    const cells = row.match(/<td>/gi)?.length ?? 0
    if (cells !== 7) {
      errors.push(`${label}: alert row ${i + 1} has ${cells} cells, expected 7`)
    }
  })
}

/**
 * @param {SmtpRecord} record
 * @param {Expected} expected
 * @param {{ user: string, pass: string }} login
 * @param {string[]} errors problems found are pushed here
 */
const checkSmtp = (record, expected, login, errors) => {
  const label = 'SMTP'
  if (record.auth?.user !== login.user || record.auth?.pass !== login.pass) {
    errors.push(
      `${label}: did not log in with the SMTP user and password given`,
    )
  }
  if (record.mailFrom?.toLowerCase() !== expected.from.toLowerCase()) {
    errors.push(
      `${label}: envelope sender is ${record.mailFrom}, expected ${expected.from}`,
    )
  }
  if (!sameAddresses(record.rcptTo, expected.recipients)) {
    errors.push(
      `${label}: sent to ${record.rcptTo.join(', ')}, expected ${expected.recipients.join(', ')}`,
    )
  }
  checkMessage(record.message, label, expected, errors)
}

/**
 * @param {RecordedRequest} record
 * @param {Expected} expected
 * @param {{ region: string, accessKeyId: string }} aws
 * @param {string[]} errors problems found are pushed here
 */
const checkSes = (record, expected, aws, errors) => {
  const label = 'SES'
  if (record.method !== 'POST' || record.path !== '/v2/email/outbound-emails') {
    errors.push(
      `${label}: request was ${record.method} ${record.path}, expected POST /v2/email/outbound-emails`,
    )
  }
  const scope = `Credential=${aws.accessKeyId}/`
  const region = `/${aws.region}/ses/aws4_request`
  const authorization = record.authorization ?? ''
  if (
    !authorization.startsWith('AWS4-HMAC-SHA256 ') ||
    !authorization.includes(scope) ||
    !authorization.includes(region)
  ) {
    errors.push(
      `${label}: request is not signed for SES in ${aws.region} with the access key given`,
    )
  }

  /** @type {unknown} */
  let body
  try {
    body = JSON.parse(record.body)
  } catch {
    errors.push(`${label}: body is not JSON`)
    return
  }
  if (!isObject(body)) {
    errors.push(`${label}: body is not a JSON object`)
    return
  }
  if (
    typeof body.FromEmailAddress !== 'string' ||
    body.FromEmailAddress.toLowerCase() !== expected.from.toLowerCase()
  ) {
    errors.push(
      `${label}: FromEmailAddress is ${JSON.stringify(body.FromEmailAddress)}, expected ${expected.from}`,
    )
  }
  const destination = isObject(body.Destination) ? body.Destination : {}
  /** @type {string[]} */
  const recipients = ['ToAddresses', 'CcAddresses', 'BccAddresses'].flatMap(
    (key) => {
      const list = destination[key]
      return Array.isArray(list) ? list.map(String) : []
    },
  )
  if (!sameAddresses(recipients, expected.recipients)) {
    errors.push(
      `${label}: sent to ${recipients.join(', ')}, expected ${expected.recipients.join(', ')}`,
    )
  }
  const content = isObject(body.Content) ? body.Content : {}
  const raw = isObject(content.Raw) ? content.Raw.Data : undefined
  if (typeof raw !== 'string') {
    errors.push(`${label}: Content.Raw.Data is missing`)
    return
  }
  checkMessage(
    Buffer.from(raw, 'base64').toString('utf8'),
    label,
    expected,
    errors,
  )
}

/**
 * @param {string} smtpLog
 * @param {string} sesLog
 * @returns {boolean} true if every check passed
 */
const check = (smtpLog, sesLog) => {
  /** @type {Expected} */
  const expected = {
    from: requireEnv('EXPECTED_FROM'),
    recipients: requireEnv('EXPECTED_RECIPIENTS')
      .split(',')
      .map((address) => address.trim())
      .filter((address) => address.length > 0),
    subject: requireEnv('EXPECTED_SUBJECT'),
    alerts: Number(requireEnv('EXPECTED_ALERTS')),
  }
  const login = {
    user: requireEnv('EXPECTED_SMTP_USER'),
    pass: requireEnv('EXPECTED_SMTP_PASSWORD'),
  }
  const aws = {
    region: requireEnv('EXPECTED_SES_REGION'),
    accessKeyId: requireEnv('EXPECTED_SES_ACCESS_KEY_ID'),
  }
  /** @type {string[]} */
  const errors = []
  if (!Number.isInteger(expected.alerts) || expected.alerts < 1) {
    errors.push(`EXPECTED_ALERTS must be a positive number`)
  }

  /** @type {SmtpRecord[]} */
  const smtp = readRecords(smtpLog)
  /** @type {RecordedRequest[]} */
  const ses = readRecords(sesLog)
  smtp.forEach((record, i) =>
    console.log(
      `SMTP message ${i + 1}: ${Buffer.byteLength(record.message)} bytes`,
    ),
  )
  ses.forEach((record, i) =>
    console.log(`SES request ${i + 1}: ${record.path}, ${record.bytes} bytes`),
  )

  if (smtp.length !== 1) {
    errors.push(`expected one SMTP message, received ${smtp.length}`)
  } else {
    checkSmtp(smtp[0], expected, login, errors)
  }
  if (ses.length !== 1) {
    errors.push(`expected one SES request, received ${ses.length}`)
  } else {
    checkSes(ses[0], expected, aws, errors)
  }
  return report('Email (offline)', errors)
}

const [smtpLog, sesLog] = process.argv.slice(2)
if (smtpLog && sesLog) {
  process.exitCode = check(smtpLog, sesLog) ? 0 : 1
} else {
  console.error('Usage: email-offline.mjs <smtp-log> <ses-log>')
  process.exitCode = 2
}
