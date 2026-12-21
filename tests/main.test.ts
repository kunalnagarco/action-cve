import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import { Alert } from '../src/entities'

const core = vi.hoisted(() => ({ setFailed: vi.fn() }))
const fetchers = vi.hoisted(() => ({
  fetchRepositoryAlerts: vi.fn(),
  fetchOrgAlerts: vi.fn(),
  fetchEnterpriseAlerts: vi.fn(),
}))
const destinations = vi.hoisted(() => ({
  sendAlertsToMicrosoftTeams: vi.fn(),
  sendAlertsToSlack: vi.fn(),
  sendAlertsToPagerDuty: vi.fn(),
  sendAlertsToZenduty: vi.fn(),
  sendAlertsToZendutyViaIntegration: vi.fn(),
  sendAlertsToEmailSes: vi.fn(),
  sendAlertsToEmailSmtp: vi.fn(),
  validateSlackWebhookUrl: vi.fn(),
}))

vi.mock('@actions/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@actions/core')>()),
  setFailed: core.setFailed,
}))
vi.mock('@actions/github', () => ({
  context: { repo: { owner: 'my-org', repo: 'my-repo' } },
}))
vi.mock('../src/fetch-alerts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/fetch-alerts')>()),
  ...fetchers,
}))
vi.mock('../src/destinations', () => destinations)

const createAlert = (packageName: string): Alert => ({
  repository: { name: 'my-repo', owner: 'my-org' },
  packageName,
  createdAt: '',
})
const alerts = [createAlert('lodash'), createAlert('axios'), createAlert('express')]

const ALL_DESTINATIONS = {
  microsoft_teams_webhook: 'teams-url',
  slack_webhook: 'slack-url',
  pager_duty_integration_key: 'pd-key',
  zenduty_integration_key: 'zd-key',
  email_from: 'from@example.com',
  email_list: 'to@example.com',
  email_transport_smtp_user: 'user',
  email_transport_smtp_password: 'pass',
}

// main.ts runs on import, like it does on a runner
const runAction = async (inputs: Record<string, string>): Promise<void> => {
  Object.entries({ token: 'token', count: '20', ...inputs }).forEach(([name, value]) => {
    vi.stubEnv(`INPUT_${name.toUpperCase()}`, value)
  })
  vi.resetModules()
  await import('../src/main')
  await new Promise((resolve) => {
    setImmediate(resolve)
  })
}

beforeEach(() => {
  Object.values(fetchers).forEach((fetcher) => fetcher.mockReset().mockResolvedValue(alerts))
  Object.values(destinations).forEach((send) => send.mockReset().mockResolvedValue(undefined))
  destinations.validateSlackWebhookUrl.mockReturnValue(true)
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('alert source', () => {
  it('reads the current repository by default', async () => {
    await runAction({})
    expect(fetchers.fetchRepositoryAlerts).toHaveBeenCalledWith('token', 'my-repo', 'my-org', '', '', 20, [])
  })

  it('reads the organization when org is set', async () => {
    await runAction({ org: 'acme' })
    expect(fetchers.fetchOrgAlerts).toHaveBeenCalledWith('token', 'acme', '', '', 20, [])
  })

  it('reads the enterprise when enterprise is set', async () => {
    await runAction({ enterprise: 'megacorp' })
    expect(fetchers.fetchEnterpriseAlerts).toHaveBeenCalledWith('token', 'megacorp', '', '', 20, [])
  })

  it.each([new Error('Not Found'), 'Not Found'])('fails the run when fetching rejects with %o', async (reason) => {
    fetchers.fetchRepositoryAlerts.mockRejectedValue(reason)
    await runAction(ALL_DESTINATIONS)
    expect(core.setFailed).toHaveBeenCalledWith(reason)
    expect(destinations.sendAlertsToSlack).not.toHaveBeenCalled()
  })
})

describe('list inputs', () => {
  it('removes spaces from severity and ecosystem before calling GitHub', async () => {
    await runAction({ severity: 'critical, high', ecosystem: 'npm , pip' })
    expect(fetchers.fetchRepositoryAlerts).toHaveBeenCalledWith(
      'token',
      'my-repo',
      'my-org',
      'critical,high',
      'npm,pip',
      20,
      [],
    )
  })

  it.each([
    ['repository', {}, fetchers.fetchRepositoryAlerts],
    ['organization', { org: 'acme' }, fetchers.fetchOrgAlerts],
    ['enterprise', { enterprise: 'megacorp' }, fetchers.fetchEnterpriseAlerts],
  ])('passes ignored packages without spaces when reading the %s', async (_, source, fetcher) => {
    await runAction({ ...source, ignore: 'lodash, axios' })
    expect(fetcher.mock.lastCall?.at(-1)).toEqual(['lodash', 'axios'])
  })
})

describe('count', () => {
  it('passes counts above 100 on', async () => {
    await runAction({ count: '250' })
    expect(fetchers.fetchRepositoryAlerts).toHaveBeenCalledWith('token', 'my-repo', 'my-org', '', '', 250, [])
  })

  it.each(['0', '-5', 'all', ''])('fails the run when count is "%s"', async (count) => {
    await runAction({ ...ALL_DESTINATIONS, count })
    expect(core.setFailed).toHaveBeenCalledWith(
      new Error(`Invalid count "${count}": use a whole number, 1 or more`),
    )
    expect(fetchers.fetchRepositoryAlerts).not.toHaveBeenCalled()
  })
})

describe('delivery', () => {
  const senders = [
    ['Microsoft Teams', destinations.sendAlertsToMicrosoftTeams],
    ['Slack', destinations.sendAlertsToSlack],
    ['PagerDuty', destinations.sendAlertsToPagerDuty],
    ['Zenduty', destinations.sendAlertsToZendutyViaIntegration],
    ['Email', destinations.sendAlertsToEmailSmtp],
  ] as const

  it('sends to every configured destination', async () => {
    await runAction(ALL_DESTINATIONS)
    senders.forEach(([, send]) => expect(send).toHaveBeenCalledTimes(1))
    expect(core.setFailed).not.toHaveBeenCalled()
  })

  it('sends nothing when there are no alerts', async () => {
    fetchers.fetchRepositoryAlerts.mockResolvedValue([])
    await runAction(ALL_DESTINATIONS)
    senders.forEach(([, send]) => expect(send).not.toHaveBeenCalled())
  })

  it.each(senders)('still sends to the others when %s fails', async (name, failing) => {
    failing.mockRejectedValue(new Error('HTTP 500'))
    await runAction(ALL_DESTINATIONS)
    senders.forEach(([, send]) => expect(send).toHaveBeenCalledTimes(1))
    expect(core.setFailed).toHaveBeenCalledTimes(1)
    expect(core.setFailed).toHaveBeenCalledWith(`${name}: HTTP 500`)
  })

  it('reports every failing destination', async () => {
    destinations.sendAlertsToSlack.mockRejectedValue(new Error('too big'))
    destinations.sendAlertsToPagerDuty.mockRejectedValue(new Error('bad key'))
    await runAction(ALL_DESTINATIONS)
    expect(core.setFailed.mock.calls).toEqual([['Slack: too big'], ['PagerDuty: bad key']])
  })

  it('uses the deprecated Zenduty API when only an API key is set', async () => {
    await runAction({ zenduty_api_key: 'api', zenduty_service_id: 'svc', zenduty_escalation_policy_id: 'policy' })
    expect(destinations.sendAlertsToZenduty).toHaveBeenCalledWith('api', 'svc', 'policy', alerts)
  })

  it('uses SES when its inputs are complete', async () => {
    await runAction({
      ...ALL_DESTINATIONS,
      email_transport_ses_region: 'us-east-1',
      email_transport_ses_access_key_id: 'id',
      email_transport_ses_secret_access_key: 'secret',
    })
    expect(destinations.sendAlertsToEmailSes).toHaveBeenCalledTimes(1)
    expect(destinations.sendAlertsToEmailSmtp).not.toHaveBeenCalled()
  })
})
