// @ts-check
/**
 * Offline check for the Zenduty destination, used by the smoke test. It
 * needs no Zenduty account: redirect-zenduty.mjs sends the action's Zenduty
 * requests to receiver.mjs, and this script checks what was recorded.
 *
 *   node zenduty-offline.mjs <log-file>
 *
 * Expects one request from each Zenduty mode, sent with the fake
 * credentials the smoke test gave the action, read from:
 *   EXPECTED_INTEGRATION_KEY     integration key mode
 *   EXPECTED_API_KEY, EXPECTED_SERVICE_ID, EXPECTED_ESCALATION_POLICY_ID
 *                                deprecated API mode
 *
 * For each it checks the address and credentials, the fields Zenduty
 * requires, and that the summary lists every alert it announces. Exits 1,
 * with an ::error:: line per problem, if anything is wrong.
 *
 * It cannot tell whether Zenduty would accept the request, for example
 * whether a field is too long. It catches regressions in what the action
 * sends.
 */
import { isObject, readRecords, report } from './records.mjs'

/** @typedef {import('./records.mjs').RecordedRequest} RecordedRequest */

/** Zenduty's alert types for the events API. */
const ALERT_TYPES = [
  'critical',
  'acknowledged',
  'resolved',
  'error',
  'warning',
  'info',
]

const SUMMARY_HEADING = /You have (\d+) vulnerabilities in (\S+)/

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
 * Checks the method and content type, and parses the JSON body.
 *
 * @param {RecordedRequest} record
 * @param {string} label
 * @param {string[]} errors problems found are pushed here
 * @returns {Record<string, unknown> | null} the body, or null if unusable
 */
const parseRequest = (record, label, errors) => {
  if (record.method !== 'POST') {
    errors.push(`${label}: method ${record.method}, expected POST`)
  }
  if (!record.contentType?.startsWith('application/json')) {
    errors.push(
      `${label}: content type ${record.contentType}, expected application/json`,
    )
  }
  /** @type {unknown} */
  let body
  try {
    body = JSON.parse(record.body)
  } catch {
    errors.push(`${label}: body is not JSON`)
    return null
  }
  if (!isObject(body)) {
    errors.push(`${label}: body is not a JSON object`)
    return null
  }
  return body
}

/**
 * Checks that the summary announces N alerts and lists N packages.
 *
 * @param {unknown} summary
 * @param {string} label
 * @param {string[]} errors problems found are pushed here
 * @returns {number | null} the number of alerts announced
 */
const checkSummary = (summary, label, errors) => {
  if (typeof summary !== 'string') {
    errors.push(`${label}: summary is missing`)
    return null
  }
  const heading = SUMMARY_HEADING.exec(summary)
  if (!heading) {
    errors.push(`${label}: summary has no "You have N vulnerabilities" line`)
    return null
  }
  const total = Number(heading[1])
  const listed = summary.match(/^\s*Package: /gm)?.length ?? 0
  if (total === 0) errors.push(`${label}: summary announces no alerts`)
  if (listed !== total) {
    errors.push(
      `${label}: summary announces ${total} alerts but lists ${listed}`,
    )
  }
  return total
}

/**
 * @param {string} value
 * @returns {boolean}
 */
const isNonEmpty = (value) => value.trim().length > 0

/**
 * Integration key mode: POST https://events.zenduty.com/api/events/KEY/
 *
 * @param {RecordedRequest} record
 * @param {string} integrationKey
 * @param {string[]} errors problems found are pushed here
 */
const checkIntegration = (record, integrationKey, errors) => {
  const label = 'Integration key'
  const expectedPath = `/events.zenduty.com/api/events/${integrationKey}/`
  if (record.path !== expectedPath) {
    errors.push(`${label}: sent to ${record.path}, expected ${expectedPath}`)
  }
  const body = parseRequest(record, label, errors)
  if (!body) return
  if (typeof body.message !== 'string' || !isNonEmpty(body.message)) {
    errors.push(`${label}: message is missing`)
  }
  if (
    typeof body.alert_type !== 'string' ||
    !ALERT_TYPES.includes(body.alert_type)
  ) {
    errors.push(
      `${label}: alert_type ${JSON.stringify(body.alert_type)} is not one of ${ALERT_TYPES.join(', ')}`,
    )
  }
  const total = checkSummary(body.summary, label, errors)
  // payload is optional for Zenduty; if sent, it should hold every alert
  if (body.payload !== undefined) {
    const alerts = isObject(body.payload) ? body.payload.alerts : undefined
    if (!Array.isArray(alerts)) {
      errors.push(`${label}: payload.alerts is not a list`)
    } else if (total !== null && alerts.length !== total) {
      errors.push(
        `${label}: summary announces ${total} alerts but payload.alerts has ${alerts.length}`,
      )
    }
  }
}

/**
 * Deprecated API mode: POST https://www.zenduty.com/api/incidents/
 *
 * @param {RecordedRequest} record
 * @param {{ apiKey: string, serviceId: string, escalationPolicyId: string }} expected
 * @param {string[]} errors problems found are pushed here
 */
const checkIncident = (record, expected, errors) => {
  const label = 'Deprecated API'
  if (record.authorization !== `Token ${expected.apiKey}`) {
    errors.push(`${label}: Authorization header is not "Token <api key>"`)
  }
  const body = parseRequest(record, label, errors)
  if (!body) return
  if (body.service !== expected.serviceId) {
    errors.push(`${label}: service is not the service ID given`)
  }
  if (body.escalation_policy !== expected.escalationPolicyId) {
    errors.push(
      `${label}: escalation_policy is not the escalation policy ID given`,
    )
  }
  if (typeof body.title !== 'string' || !isNonEmpty(body.title)) {
    errors.push(`${label}: title is missing`)
  }
  if (body.urgency !== 0 && body.urgency !== 1) {
    errors.push(
      `${label}: urgency ${JSON.stringify(body.urgency)}, expected 0 (low) or 1 (high)`,
    )
  }
  checkSummary(body.summary, label, errors)
}

/**
 * @param {string} logFile
 * @returns {boolean} true if every check passed
 */
const check = (logFile) => {
  const integrationKey = requireEnv('EXPECTED_INTEGRATION_KEY')
  const expected = {
    apiKey: requireEnv('EXPECTED_API_KEY'),
    serviceId: requireEnv('EXPECTED_SERVICE_ID'),
    escalationPolicyId: requireEnv('EXPECTED_ESCALATION_POLICY_ID'),
  }

  /** @type {RecordedRequest[]} */
  const records = readRecords(logFile)
  /** @type {string[]} */
  const errors = []
  const integration = records.filter((r) =>
    r.path?.startsWith('/events.zenduty.com/'),
  )
  const incidents = records.filter(
    (r) => r.path === '/www.zenduty.com/api/incidents/',
  )
  const other = records.filter(
    (r) => !integration.includes(r) && !incidents.includes(r),
  )

  records.forEach((record, i) => {
    console.log(`Request ${i + 1}: ${record.path}, ${record.bytes} bytes`)
  })
  other.forEach((r) => errors.push(`unexpected request to ${r.path}`))

  if (integration.length !== 1) {
    errors.push(
      `expected one integration key request, received ${integration.length}`,
    )
  } else {
    checkIntegration(integration[0], integrationKey, errors)
  }
  if (incidents.length !== 1) {
    errors.push(
      `expected one deprecated API request, received ${incidents.length}`,
    )
  } else {
    checkIncident(incidents[0], expected, errors)
  }

  return report('Zenduty (offline)', errors)
}

const [logFile] = process.argv.slice(2)
if (logFile) {
  process.exitCode = check(logFile) ? 0 : 1
} else {
  console.error('Usage: zenduty-offline.mjs <log-file>')
  process.exitCode = 2
}
