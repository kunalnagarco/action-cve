import { Octokit } from '@octokit/rest'

import {
  Alert,
  toRepositoryAlert,
  toOrgAlert,
  toEnterpriseAlert,
} from './entities'

export const filterIgnoredAlerts = (
  alerts: Alert[],
  ignoreList: string[],
): Alert[] => {
  if (ignoreList.length === 0) return alerts
  return alerts.filter((alert) => !ignoreList.includes(alert.packageName))
}

/** The most alerts GitHub returns in one request */
const MAX_PAGE_SIZE = 100

/**
 * Ignored packages take up space on a page, so read full pages when there are
 * any. Otherwise read no more than is needed.
 */
const getPageSize = (count: number, ignoreList: string[]): number =>
  ignoreList.length > 0 ? MAX_PAGE_SIZE : Math.min(count, MAX_PAGE_SIZE)

/**
 * Reads pages until there are `count` alerts that are not ignored, or no pages
 * are left.
 */
const collectAlerts = async <T>(
  pages: AsyncIterable<{ data: T[] }>,
  toAlert: (rawAlert: T) => Alert,
  count: number,
  ignoreList: string[],
): Promise<Alert[]> => {
  const alerts: Alert[] = []
  for await (const { data } of pages) {
    alerts.push(...filterIgnoredAlerts(data.map(toAlert), ignoreList))
    if (alerts.length >= count) break
  }
  return alerts.slice(0, count)
}

export const fetchRepositoryAlerts = async (
  gitHubPersonalAccessToken: string,
  repositoryName: string,
  repositoryOwner: string,
  severity: string,
  ecosystem: string,
  count: number,
  ignoreList: string[] = [],
): Promise<Alert[]> => {
  const octokit = new Octokit({
    auth: gitHubPersonalAccessToken,
    request: {
      fetch,
    },
  })
  const pages = octokit.paginate.iterator(
    octokit.dependabot.listAlertsForRepo,
    {
      owner: repositoryOwner,
      repo: repositoryName,
      state: 'open',
      severity,
      ecosystem: ecosystem.length > 0 ? ecosystem : undefined,
      per_page: getPageSize(count, ignoreList),
    },
  )
  return collectAlerts(
    pages,
    (dependabotAlert) =>
      toRepositoryAlert(dependabotAlert, repositoryName, repositoryOwner),
    count,
    ignoreList,
  )
}

export const fetchOrgAlerts = async (
  gitHubPersonalAccessToken: string,
  org: string,
  severity: string,
  ecosystem: string,
  count: number,
  ignoreList: string[] = [],
): Promise<Alert[]> => {
  const octokit = new Octokit({
    auth: gitHubPersonalAccessToken,
    request: {
      fetch,
    },
  })
  const pages = octokit.paginate.iterator(octokit.dependabot.listAlertsForOrg, {
    org,
    state: 'open',
    severity,
    ecosystem: ecosystem.length > 0 ? ecosystem : undefined,
    per_page: getPageSize(count, ignoreList),
  })
  return collectAlerts(pages, toOrgAlert, count, ignoreList)
}

export const fetchEnterpriseAlerts = async (
  gitHubPersonalAccessToken: string,
  enterprise: string,
  severity: string,
  ecosystem: string,
  count: number,
  ignoreList: string[] = [],
): Promise<Alert[]> => {
  const octokit = new Octokit({
    auth: gitHubPersonalAccessToken,
    request: {
      fetch,
    },
  })
  const pages = octokit.paginate.iterator(
    octokit.dependabot.listAlertsForEnterprise,
    {
      enterprise,
      state: 'open',
      severity,
      ecosystem: ecosystem.length > 0 ? ecosystem : undefined,
      per_page: getPageSize(count, ignoreList),
    },
  )
  return collectAlerts(pages, toEnterpriseAlert, count, ignoreList)
}
