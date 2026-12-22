import { describe, it, expect, vi, beforeEach } from 'vitest'

import { Alert } from '../../src/entities'
import { sendAlertsToSlack, validateSlackWebhookUrl } from '../../src/destinations/slack'

// Split to avoid triggering secret-scanning heuristics on the hooks.slack.com pattern
const SLACK_BASE = 'https://hooks' + '.slack.com/services'
const VALID_SLACK_URL = `${SLACK_BASE}/TXXXXXXXXXX/BXXXXXXXXXX/XXXXXXXXXXXXXXXXXXXXXXXX`
const STUB_SLACK_URL = `${SLACK_BASE}/T/B/x`

const mockFetch = vi.fn<(url: string, options: RequestInit) => Promise<Response>>()
vi.stubGlobal('fetch', mockFetch)

// Slack answers a successful webhook post with 200 and the text "ok"
const accepted = (): Promise<Response> => Promise.resolve(new Response('ok'))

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

interface SentMessage {
  blocks: { type: string; text?: { text: string } }[]
}

const createAlerts = (count: number, summary = 'Prototype Pollution'): Alert[] =>
  Array.from({ length: count }, (_, i) => ({
    ...mockAlert,
    packageName: `package-${i}-end`,
    advisory: mockAlert.advisory && { ...mockAlert.advisory, summary },
  }))

const sentMessages = (): SentMessage[] =>
  mockFetch.mock.calls.map(([, options]) => JSON.parse(String(options.body)))

const textOf = (message: SentMessage): string =>
  message.blocks.map((block) => block.text?.text ?? '').join('')

const sentPackages = (): string[] =>
  sentMessages().flatMap((message) => textOf(message).match(/package-\d+-end/g) ?? [])

beforeEach(() => {
  mockFetch.mockReset()
  mockFetch.mockImplementation(accepted)
})

describe('validateSlackWebhookUrl', () => {
  it('accepts a valid Slack webhook URL', () => {
    expect(validateSlackWebhookUrl(VALID_SLACK_URL)).toBe(true)
  })

  it('rejects an arbitrary URL', () => {
    expect(validateSlackWebhookUrl('https://example.com/webhook')).toBe(false)
  })

  it('rejects an empty string', () => {
    expect(validateSlackWebhookUrl('')).toBe(false)
  })
})

describe('sendAlertsToSlack', () => {
  it('does nothing when alerts array is empty', async () => {
    await sendAlertsToSlack(STUB_SLACK_URL, [])
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('calls webhook.send with blocks when alerts are present', async () => {
    await sendAlertsToSlack(STUB_SLACK_URL, [mockAlert])
    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [url, options] = mockFetch.mock.calls[0]
    expect(url).toBe(STUB_SLACK_URL)
    expect(options).toMatchObject({ method: 'POST', headers: { 'Content-Type': 'application/json' } })
    const [payload] = sentMessages()
    expect(payload.blocks).toBeDefined()
    expect(payload.blocks.length).toBeGreaterThan(0)
  })

  it('includes a summary block mentioning the alert count', async () => {
    await sendAlertsToSlack(STUB_SLACK_URL, [mockAlert])
    const [payload] = sentMessages()
    const summaryBlock = payload.blocks[0]
    expect(summaryBlock.text.text).toContain('1')
    expect(summaryBlock.text.text).toContain('my-org/my-repo')
  })

  it('includes an alert block with package details', async () => {
    await sendAlertsToSlack(STUB_SLACK_URL, [mockAlert])
    const [payload] = sentMessages()
    const alertBlock = payload.blocks[2]
    expect(alertBlock.text.text).toContain('lodash')
    expect(alertBlock.text.text).toContain('CRITICAL')
  })

  it('sends one message without a part number or note when everything fits', async () => {
    await sendAlertsToSlack(STUB_SLACK_URL, createAlerts(31))
    expect(sentMessages()).toHaveLength(1)
    const heading = sentMessages()[0].blocks[0].text?.text
    expect(heading).toBe('You have 31 vulnerabilities in *my-org/my-repo*')
  })

  it.each([
    ['short summaries', 'x'],
    ['typical summaries', 'Prototype Pollution in a package with a fairly long title '.repeat(2)],
    ['the longest summaries GitHub allows', 'x'.repeat(1024)],
  ])('splits 100 alerts with %s within the Slack limits', async (_, summary) => {
    const alerts = createAlerts(100, summary)
    await sendAlertsToSlack(STUB_SLACK_URL, alerts)

    const messages = sentMessages()
    expect(messages.length).toBeGreaterThan(1)
    messages.forEach((message, i) => {
      expect(message.blocks.length).toBeLessThanOrEqual(50)
      expect(textOf(message).length).toBeLessThan(13_000)
      expect(message.blocks[0].text?.text).toBe(
        `You have 100 vulnerabilities in *my-org/my-repo* (part ${i + 1} of ${messages.length})`,
      )
    })
    expect(sentPackages()).toEqual(alerts.map((alert) => alert.packageName))
  })

  it('splits by block count even when the text is short', async () => {
    const alerts = createAlerts(49, '').map((alert) => ({ ...alert, vulnerability: undefined }))
    await sendAlertsToSlack(STUB_SLACK_URL, alerts)
    expect(sentMessages().map((message) => message.blocks.length)).toEqual([50, 3])
  })

  it('stops and rejects when Slack refuses a part', async () => {
    mockFetch
      .mockImplementationOnce(accepted)
      .mockResolvedValueOnce(new Response('invalid_blocks', { status: 400, statusText: 'Bad Request' }))
    await expect(sendAlertsToSlack(STUB_SLACK_URL, createAlerts(100, 'x'.repeat(300)))).rejects.toThrow(
      'HTTP 400 Bad Request: invalid_blocks',
    )
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })
})
