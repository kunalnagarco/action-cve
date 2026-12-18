import { describe, it, expect, vi, beforeEach } from 'vitest'

import { Alert } from '../../src/entities'
import { sendAlertsToMicrosoftTeams } from '../../src/destinations/microsoft-teams'

const TEAMS_LIMIT_BYTES = 28 * 1024
const WEBHOOK_URL = 'https://example.com/teams'

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

const createAlerts = (count: number, summary = 'Prototype Pollution'): Alert[] =>
  Array.from({ length: count }, (_, i) => ({
    repository: { name: 'my-repo', owner: 'my-org' },
    packageName: `package-${i}-end`,
    advisory: {
      cvssScore: 9.8,
      severity: 'CRITICAL',
      summary,
      description: '',
      url: 'https://github.com/advisories/GHSA-xyz',
      publishedAt: '',
      updatedAt: '',
    },
    vulnerability: { firstPatchedVersion: '4.17.21', vulnerableVersionRange: '< 4.17.21' },
    createdAt: '',
  }))

const sentBodies = (): string[] => mockFetch.mock.calls.map(([, options]) => options.body)

beforeEach(() => {
  mockFetch.mockReset()
  mockFetch.mockImplementation(() => Promise.resolve(new Response(null, { status: 202 })))
})

describe('sendAlertsToMicrosoftTeams', () => {
  it('does nothing when there are no alerts', async () => {
    await sendAlertsToMicrosoftTeams(WEBHOOK_URL, [])
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('posts a single adaptive card for a small list', async () => {
    await sendAlertsToMicrosoftTeams(WEBHOOK_URL, createAlerts(2))
    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(mockFetch).toHaveBeenCalledWith(WEBHOOK_URL, expect.objectContaining({ method: 'POST' }))
    const [body] = sentBodies()
    const { attachments } = JSON.parse(body)
    expect(attachments[0].contentType).toBe('application/vnd.microsoft.card.adaptive')
    expect(attachments[0].content.type).toBe('AdaptiveCard')
    expect(body).toContain('You have 2 vulnerabilities in my-org/my-repo')
    expect(body).toContain('package-0-end')
    expect(body).toContain('CRITICAL')
    expect(body).not.toContain('part 1')
  })

  it.each([
    ['ASCII', 'x'.repeat(300)],
    ['multi-byte', '脆'.repeat(300)],
  ])('keeps every message under the Teams limit with %s summaries', async (_, summary) => {
    const alerts = createAlerts(100, summary)
    await sendAlertsToMicrosoftTeams(WEBHOOK_URL, alerts)
    const bodies = sentBodies()
    expect(bodies.length).toBeGreaterThan(1)
    bodies.forEach((body, i) => {
      expect(Buffer.byteLength(body)).toBeLessThanOrEqual(TEAMS_LIMIT_BYTES)
      expect(body).toContain(`You have 100 vulnerabilities in my-org/my-repo (part ${i + 1} of ${bodies.length})`)
    })
    const sentPackages = bodies.join('').match(/package-\d+-end/g)
    expect(sentPackages).toEqual(alerts.map(({ packageName }) => packageName))
  })

  it('rejects when Teams responds with an error', async () => {
    mockFetch.mockResolvedValueOnce(new Response(null, { status: 400, statusText: 'Bad Request' }))
    await expect(sendAlertsToMicrosoftTeams(WEBHOOK_URL, createAlerts(1))).rejects.toThrow('HTTP 400')
  })
})
