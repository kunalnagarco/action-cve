import { event } from '@pagerduty/pdjs'

import { ACTION_ICON, ACTION_SHORT_SUMMARY, ACTION_URL } from '../constants'
import { Alert } from '../entities'

/**
 * PagerDuty limits an event to 512 KB. The full advisory descriptions make up
 * most of the size and would exceed it at about 85 alerts. The summary and the
 * advisory URL are kept.
 */
const withoutDescription = (alert: Alert): Alert => ({
  ...alert,
  advisory: alert.advisory && { ...alert.advisory, description: '' },
})

export const sendAlertsToPagerDuty = async (
  integrationKey: string,
  alerts: Alert[],
): Promise<void> => {
  const response = await event({
    data: {
      routing_key: integrationKey,
      event_action: 'trigger',
      payload: {
        summary: `You have ${alerts.length} vulnerabilities`,
        source: 'GitHub Dependabot Alerts',
        severity: 'info',
        custom_details: { ...alerts.map(withoutDescription) },
      },
      images: [
        {
          src: ACTION_ICON,
          alt: ACTION_SHORT_SUMMARY,
          href: ACTION_URL,
        },
      ],
    },
  })
  // The client resolves on HTTP errors instead of rejecting
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${JSON.stringify(response.data)}`)
  }
}
