import { KnownBlock } from '@slack/types'

import { ACTION_ICON, ACTION_SHORT_SUMMARY } from '../constants'
import { Alert, getFullRepositoryNameFromAlert } from '../entities'
import { request, splitIntoParts } from '../utils'

/** Slack allows 50 blocks per message. The heading and divider use two. */
export const MAX_ALERTS_PER_MESSAGE_SLACK = 48

/**
 * Slack also rejects messages whose blocks hold too much text in total
 * (`msg_blocks_too_long`). The limit is undocumented but has been measured at
 * about 13,200 characters: https://github.com/slackapi/bolt-js/issues/2509.
 * The lower value leaves room for the heading, the button labels and the
 * escaping of characters such as `<`.
 */
export const MAX_ALERT_TEXT_PER_MESSAGE_SLACK = 10_000

const createSummaryBlock = (heading: string): KnownBlock => ({
  type: 'section',
  text: {
    type: 'mrkdwn',
    text: heading,
  },
})

const createDividerBlock = (): KnownBlock => ({
  type: 'divider',
})

const createAlertText = (alert: Alert): string => `
*Package:* ${alert.packageName}
*Repository:* ${getFullRepositoryNameFromAlert(alert)}
*Vulnerability Version Range:* ${alert.vulnerability?.vulnerableVersionRange}
*Patched Version:* ${alert.vulnerability?.firstPatchedVersion}
*Severity:* ${alert.advisory?.severity}
*Summary:* ${alert.advisory?.summary}
            `

const createAlertBlock = (alert: Alert): KnownBlock => ({
  type: 'section',
  text: {
    type: 'mrkdwn',
    text: createAlertText(alert),
  },
  accessory: {
    type: 'button',
    text: {
      type: 'plain_text',
      text: 'View Advisory',
      emoji: true,
    },
    style: 'danger',
    url: alert.advisory?.url,
  },
})

export const validateSlackWebhookUrl = (url: string): boolean => {
  const regexPattern =
    /^https:\/\/hooks\.slack\.com\/services\/T[a-zA-Z0-9_]{8,10}\/B[a-zA-Z0-9_]{10}\/[a-zA-Z0-9_]{24}/
  return regexPattern.test(url)
}

const fitsInOneMessage = (alerts: Alert[]): boolean =>
  alerts.length <= MAX_ALERTS_PER_MESSAGE_SLACK &&
  alerts.reduce((total, alert) => total + createAlertText(alert).length, 0) <=
    MAX_ALERT_TEXT_PER_MESSAGE_SLACK

export const sendAlertsToSlack = async (
  webhookUrl: string,
  alerts: Alert[],
): Promise<void> => {
  if (alerts.length === 0) return
  const heading = `You have ${alerts.length} vulnerabilities in *${getFullRepositoryNameFromAlert(alerts[0])}*`
  const parts = splitIntoParts(alerts, fitsInOneMessage)

  // Sent one at a time so the parts arrive in order
  for (let i = 0; i < parts.length; i += 1) {
    const partHeading =
      parts.length > 1
        ? `${heading} (part ${i + 1} of ${parts.length})`
        : heading
    // Slack explains a rejection in the response body, such as
    // `invalid_blocks`, and request() adds it to the error
    await request(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        blocks: [
          createSummaryBlock(partHeading),
          createDividerBlock(),
          ...parts[i].map(createAlertBlock),
        ],
        icon_url: ACTION_ICON,
        username: ACTION_SHORT_SUMMARY,
      }),
    })
  }
}
