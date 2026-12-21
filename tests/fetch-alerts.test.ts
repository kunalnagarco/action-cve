import { describe, it, expect, vi, beforeEach } from 'vitest'

import {
  DependabotAlert,
  DependabotOrgAlert,
} from '../src/entities/alert'
import { fetchRepositoryAlerts, fetchOrgAlerts, fetchEnterpriseAlerts, filterIgnoredAlerts } from '../src/fetch-alerts'

const mockRawAlert: DependabotAlert = {
  number: 1,
  state: 'open',
  dependency: {
    package: { ecosystem: 'npm', name: 'lodash' },
    manifest_path: 'package.json',
    scope: 'runtime',
  },
  security_advisory: {
    ghsa_id: 'GHSA-xyz',
    cve_id: null,
    summary: 'Prototype Pollution',
    description: 'Affected versions of lodash are vulnerable',
    severity: 'critical',
    cvss: { score: 9.8, vector_string: 'CVSS:3.1/AV:N' },
    cwes: [],
    identifiers: [],
    references: [{ url: 'https://github.com/advisories/GHSA-xyz' }],
    published_at: '2021-01-01T00:00:00Z',
    updated_at: '2021-01-02T00:00:00Z',
    withdrawn_at: null,
    vulnerabilities: [],
    cvss_severities: {},
  },
  security_vulnerability: {
    package: { ecosystem: 'npm', name: 'lodash' },
    severity: 'critical',
    vulnerable_version_range: '< 4.17.21',
    first_patched_version: { identifier: '4.17.21' },
  },
  url: 'https://api.github.com/repos/my-org/my-repo/dependabot/alerts/1',
  html_url: 'https://github.com/my-org/my-repo/security/dependabot/1',
  created_at: '2021-01-01T00:00:00Z',
  updated_at: '2021-01-02T00:00:00Z',
  dismissed_at: null,
  dismissed_by: null,
  dismissed_reason: null,
  dismissed_comment: null,
  fixed_at: null,
  auto_dismissed_at: null,
}

const mockRawOrgEnterpriseAlert: DependabotOrgAlert = {
  ...mockRawAlert,
  repository: {
    id: 1,
    node_id: 'abc',
    name: 'my-repo',
    full_name: 'my-org/my-repo',
    private: false,
    owner: {
      login: 'my-org',
      id: 1,
      node_id: 'abc',
      avatar_url: '',
      gravatar_id: '',
      url: '',
      html_url: '',
      followers_url: '',
      following_url: '',
      gists_url: '',
      starred_url: '',
      subscriptions_url: '',
      organizations_url: '',
      repos_url: '',
      events_url: '',
      received_events_url: '',
      type: 'Organization',
      site_admin: false,
      user_view_type: 'public',
    },
    html_url: '',
    description: null,
    fork: false,
    url: '',
    forks_url: '',
    keys_url: '',
    collaborators_url: '',
    teams_url: '',
    hooks_url: '',
    issue_events_url: '',
    events_url: '',
    assignees_url: '',
    branches_url: '',
    tags_url: '',
    blobs_url: '',
    git_tags_url: '',
    git_refs_url: '',
    trees_url: '',
    statuses_url: '',
    languages_url: '',
    stargazers_url: '',
    contributors_url: '',
    subscribers_url: '',
    subscription_url: '',
    commits_url: '',
    git_commits_url: '',
    comments_url: '',
    issue_comment_url: '',
    contents_url: '',
    compare_url: '',
    merges_url: '',
    archive_url: '',
    downloads_url: '',
    issues_url: '',
    pulls_url: '',
    milestones_url: '',
    notifications_url: '',
    labels_url: '',
    releases_url: '',
    deployments_url: '',
  },
}

// The real client runs against a stubbed fetch, so these tests cover the paging
const mockFetch = vi.fn<(url: string) => Promise<Response>>()
vi.stubGlobal('fetch', mockFetch)

/** Serves alerts the way GitHub does: up to 100 per page, linked by cursor. */
const serveAlerts = (packageNames: string[]): void => {
  mockFetch.mockImplementation(async (requestUrl) => {
    const url = new URL(requestUrl)
    const perPage = Number(url.searchParams.get('per_page'))
    if (perPage > 100) return Response.json({ message: 'per_page must be between 0 and 100' }, { status: 400 })
    const start = Number(url.searchParams.get('after') ?? 0)
    const end = start + perPage
    const body = packageNames.slice(start, end).map((name) => ({
      ...mockRawOrgEnterpriseAlert,
      security_vulnerability: {
        ...mockRawAlert.security_vulnerability,
        package: { ecosystem: 'npm', name },
      },
    }))
    url.searchParams.set('after', String(end))
    const headers: HeadersInit = end < packageNames.length ? { link: `<${url}>; rel="next"` } : {}
    return Response.json(body, { headers })
  })
}

const requestedUrls = (): URL[] => mockFetch.mock.calls.map(([url]) => new URL(url))

const createNames = (count: number): string[] => Array.from({ length: count }, (_, i) => `package-${i}`)

beforeEach(() => {
  mockFetch.mockReset()
  serveAlerts(['lodash'])
})

const sources = [
  {
    name: 'fetchRepositoryAlerts',
    path: '/repos/my-org/my-repo/dependabot/alerts',
    fetchAlerts: (severity: string, ecosystem: string, count: number, ignoreList?: string[]) =>
      fetchRepositoryAlerts('token', 'my-repo', 'my-org', severity, ecosystem, count, ignoreList),
  },
  {
    name: 'fetchOrgAlerts',
    path: '/orgs/my-org/dependabot/alerts',
    fetchAlerts: (severity: string, ecosystem: string, count: number, ignoreList?: string[]) =>
      fetchOrgAlerts('token', 'my-org', severity, ecosystem, count, ignoreList),
  },
  {
    name: 'fetchEnterpriseAlerts',
    path: '/enterprises/my-enterprise/dependabot/alerts',
    fetchAlerts: (severity: string, ecosystem: string, count: number, ignoreList?: string[]) =>
      fetchEnterpriseAlerts('token', 'my-enterprise', severity, ecosystem, count, ignoreList),
  },
]

describe.each(sources)('$name', ({ path, fetchAlerts }) => {
  it('returns mapped alerts', async () => {
    const alerts = await fetchAlerts('', '', 20)
    expect(alerts).toHaveLength(1)
    expect(alerts[0].packageName).toBe('lodash')
    expect(alerts[0].repository).toEqual({ name: 'my-repo', owner: 'my-org' })
  })

  it('asks for open alerts matching the filters', async () => {
    await fetchAlerts('high,critical', 'npm', 5)
    const [url] = requestedUrls()
    expect(url.pathname).toBe(path)
    expect(Object.fromEntries(url.searchParams)).toEqual({
      state: 'open',
      severity: 'high,critical',
      ecosystem: 'npm',
      per_page: '5',
    })
  })

  it('leaves ecosystem out when empty', async () => {
    await fetchAlerts('', '', 20)
    expect(requestedUrls()[0].searchParams.has('ecosystem')).toBe(false)
  })

  it('makes one request when one page is enough', async () => {
    serveAlerts(createNames(300))
    const alerts = await fetchAlerts('', '', 20)
    expect(alerts.map((alert) => alert.packageName)).toEqual(createNames(20))
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('reads more pages for counts above 100', async () => {
    serveAlerts(createNames(400))
    const alerts = await fetchAlerts('', '', 250)
    expect(alerts.map((alert) => alert.packageName)).toEqual(createNames(250))
    expect(mockFetch).toHaveBeenCalledTimes(3)
  })

  it('returns everything when there are fewer alerts than count', async () => {
    serveAlerts(createNames(130))
    expect(await fetchAlerts('', '', 500)).toHaveLength(130)
  })

  it('does not count ignored packages towards count', async () => {
    serveAlerts([...Array<string>(120).fill('lodash'), ...createNames(50)])
    const alerts = await fetchAlerts('', '', 20, ['lodash'])
    expect(alerts.map((alert) => alert.packageName)).toEqual(createNames(20))
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })

  it('returns nothing when every alert is ignored', async () => {
    serveAlerts(Array<string>(150).fill('lodash'))
    expect(await fetchAlerts('', '', 20, ['lodash'])).toEqual([])
  })

  it('rejects when a later page fails', async () => {
    serveAlerts(createNames(200))
    const serve = mockFetch.getMockImplementation()
    let calls = 0
    mockFetch.mockImplementation(async (url) => {
      calls += 1
      if (calls === 1 && serve) return serve(url)
      return Response.json({ message: 'Server Error' }, { status: 500 })
    })
    await expect(fetchAlerts('', '', 200)).rejects.toThrow('Server Error')
  })
})

describe('filterIgnoredAlerts', () => {
  const alerts = [
    { packageName: 'lodash', repository: { name: 'repo', owner: 'org' }, createdAt: '' },
    { packageName: 'axios', repository: { name: 'repo', owner: 'org' }, createdAt: '' },
    { packageName: 'express', repository: { name: 'repo', owner: 'org' }, createdAt: '' },
  ]

  it('returns all alerts when ignore list is empty', () => {
    expect(filterIgnoredAlerts(alerts, [])).toHaveLength(3)
  })

  it('removes a single ignored package', () => {
    const result = filterIgnoredAlerts(alerts, ['lodash'])
    expect(result).toHaveLength(2)
    expect(result.map((a) => a.packageName)).not.toContain('lodash')
  })

  it('removes multiple ignored packages', () => {
    const result = filterIgnoredAlerts(alerts, ['lodash', 'axios'])
    expect(result).toHaveLength(1)
    expect(result[0].packageName).toBe('express')
  })

  it('returns all alerts when no packages match the ignore list', () => {
    expect(filterIgnoredAlerts(alerts, ['moment'])).toHaveLength(3)
  })
})
