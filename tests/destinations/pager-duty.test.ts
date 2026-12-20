import { describe, it, expect, vi } from 'vitest'

import { ACTION_ICON, ACTION_SHORT_SUMMARY, ACTION_URL } from '../../src/constants'
import { Alert } from '../../src/entities'
import { sendAlertsToPagerDuty } from '../../src/destinations/pager-duty'

const mockEvent = vi.hoisted(() => vi.fn().mockResolvedValue({ ok: true, status: 202, data: { status: 'success' } }))

vi.mock('@pagerduty/pdjs', () => ({
  event: mockEvent,
}))

const mockAlert: Alert = {
  repository: { name: 'my-repo', owner: 'my-org' },
  packageName: 'lodash',
  advisory: {
    cvssScore: 9.8,
    severity: 'CRITICAL',
    summary: 'Prototype Pollution',
    description: 'Affected versions of lodash are vulnerable',
    url: 'https://github.com/advisories/GHSA-xyz',
    publishedAt: '2021-01-01T00:00:00Z',
    updatedAt: '2021-01-02T00:00:00Z',
  },
  vulnerability: {
    firstPatchedVersion: '4.17.21',
    vulnerableVersionRange: '< 4.17.21',
  },
  createdAt: '2021-01-01T00:00:00Z',
}

describe('sendAlertsToPagerDuty', () => {
  it('calls event() with the integration key as routing_key', async () => {
    await sendAlertsToPagerDuty('my-integration-key', [mockAlert])
    const { data } = mockEvent.mock.calls[0][0]
    expect(data.routing_key).toBe('my-integration-key')
  })

  it('sets event_action to trigger', async () => {
    await sendAlertsToPagerDuty('key', [mockAlert])
    const { data } = mockEvent.mock.calls[0][0]
    expect(data.event_action).toBe('trigger')
  })

  it('includes the alert count in the payload summary', async () => {
    await sendAlertsToPagerDuty('key', [mockAlert, mockAlert])
    const { data } = mockEvent.mock.calls[0][0]
    expect(data.payload.summary).toContain('2')
  })

  it('includes every alert without its long description', async () => {
    const alerts = [mockAlert, { ...mockAlert, packageName: 'axios', advisory: undefined }]
    await sendAlertsToPagerDuty('key', alerts)
    const { data } = mockEvent.mock.calls[0][0]
    expect(data.payload.custom_details).toEqual({
      0: { ...mockAlert, advisory: { ...mockAlert.advisory, description: '' } },
      1: alerts[1],
    })
    expect(mockAlert.advisory?.description).not.toBe('')
  })

  it('stays under the 512 KB event limit with 500 alerts and long descriptions', async () => {
    const alert = { ...mockAlert, advisory: mockAlert.advisory && { ...mockAlert.advisory, description: 'x'.repeat(6000) } }
    await sendAlertsToPagerDuty('key', Array<Alert>(500).fill(alert))
    const { data } = mockEvent.mock.calls[0][0]
    expect(Buffer.byteLength(JSON.stringify(data))).toBeLessThan(512 * 1024)
  })

  it('includes the action icon image', async () => {
    await sendAlertsToPagerDuty('key', [mockAlert])
    const { data } = mockEvent.mock.calls[0][0]
    expect(data.images[0]).toEqual({
      src: ACTION_ICON,
      alt: ACTION_SHORT_SUMMARY,
      href: ACTION_URL,
    })
  })

  it('rejects when PagerDuty responds with an error status', async () => {
    mockEvent.mockResolvedValueOnce({
      ok: false,
      status: 400,
      data: { status: 'invalid event', errors: ["'routing_key' is invalid"] },
    })
    await expect(sendAlertsToPagerDuty('bad-key', [mockAlert])).rejects.toThrow(
      /HTTP 400.*'routing_key' is invalid/,
    )
  })
})
