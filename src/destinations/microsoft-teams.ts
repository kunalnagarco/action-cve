import {
  Container,
  Row,
  createAdaptiveCard,
  createColumn,
  createContainer,
  createLinkButton,
  createRow,
  createTextBlock,
  request,
} from '../utils'
import { ACTION_SHORT_SUMMARY } from '../constants'
import { Alert, getFullRepositoryNameFromAlert } from '../entities'

const createTableRow = (key: string, value: string): Row => {
  const row = createRow()
  const keyColumn = createColumn()
  keyColumn.addItem(createTextBlock(key, true))
  row.addColumn(keyColumn)
  const valueColumn = createColumn()
  valueColumn.addItem(createTextBlock(value))
  row.addColumn(valueColumn)
  return row
}

const createTableButtonRow = (url: string): Row => {
  const row = createRow()
  const keyColumn = createColumn()
  keyColumn.addItem(createTextBlock('Advisory URL', true))
  row.addColumn(keyColumn)
  const urlColumn = createColumn()
  urlColumn.addItem(createLinkButton('View Advisory', url))
  row.addColumn(urlColumn)
  return row
}

/**
 * Teams rejects messages over 28 KB. The lower limit leaves room for the
 * "part x of y" text, which is added after the alerts are split.
 */
export const MAX_MESSAGE_BYTES_TEAMS = 27 * 1024

const createAlertContainer = (alert: Alert): Container => {
  const container = createContainer(true, true)
  container.addItem(createTableRow('Package', alert.packageName))
  container.addItem(
    createTableRow('Repository', getFullRepositoryNameFromAlert(alert)),
  )
  container.addItem(
    createTableRow(
      'Vulnerability Version Range',
      alert.vulnerability?.vulnerableVersionRange || '',
    ),
  )
  container.addItem(
    createTableRow(
      'Patched Version',
      alert.vulnerability?.firstPatchedVersion || '',
    ),
  )
  container.addItem(createTableRow('Severity', alert.advisory?.severity || ''))
  container.addItem(createTableRow('Summary', alert.advisory?.summary || ''))
  container.addItem(createTableButtonRow(alert.advisory?.url || ''))
  return container
}

const createMessage = (heading: string, alerts: Alert[]): string => {
  const adaptiveCard = createAdaptiveCard()
  adaptiveCard.addItem(createTextBlock(ACTION_SHORT_SUMMARY))
  adaptiveCard.addItem(createTextBlock(heading))
  alerts.forEach((alert) => adaptiveCard.addItem(createAlertContainer(alert)))
  return JSON.stringify({
    type: 'message',
    attachments: [
      {
        contentType: 'application/vnd.microsoft.card.adaptive',
        contentUrl: null,
        content: adaptiveCard.toJSON(),
      },
    ],
  })
}

const splitAlertsBySize = (heading: string, alerts: Alert[]): Alert[][] => {
  const parts: Alert[][] = []
  let current: Alert[] = []
  alerts.forEach((alert) => {
    const size = Buffer.byteLength(createMessage(heading, [...current, alert]))
    if (current.length > 0 && size > MAX_MESSAGE_BYTES_TEAMS) {
      parts.push(current)
      current = []
    }
    current.push(alert)
  })
  parts.push(current)
  return parts
}

export const sendAlertsToMicrosoftTeams = async (
  webhookUrl: string,
  alerts: Alert[],
): Promise<void> => {
  if (alerts.length === 0) return
  const heading = `You have ${alerts.length} vulnerabilities in ${getFullRepositoryNameFromAlert(alerts[0])}`
  const parts = splitAlertsBySize(heading, alerts)

  // Sent one at a time so the parts arrive in order
  for (let i = 0; i < parts.length; i += 1) {
    const partHeading =
      parts.length > 1
        ? `${heading} (part ${i + 1} of ${parts.length})`
        : heading
    await request(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: createMessage(partHeading, parts[i]),
    })
  }
}
