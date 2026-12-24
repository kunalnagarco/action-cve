/** The repository a workflow is running in. */
export interface CurrentRepository {
  owner: string
  repo: string
}

/**
 * Reads the repository the workflow runs in from `GITHUB_REPOSITORY`
 * (`owner/repo`), which the runner always sets. This is what `context.repo`
 * from `@actions/github` does; reading it here avoids bundling that package
 * and its own copy of the HTTP stack just for one environment variable.
 *
 * @param env - The environment to read; defaults to `process.env`.
 * @returns The owner and repository name.
 * @throws If `GITHUB_REPOSITORY` is missing or not in `owner/repo` form.
 */
export const getCurrentRepository = (
  env: NodeJS.ProcessEnv = process.env,
): CurrentRepository => {
  const value = env.GITHUB_REPOSITORY ?? ''
  const [owner, repo, ...rest] = value.split('/')
  if (!owner || !repo || rest.length > 0) {
    throw new Error(
      `GITHUB_REPOSITORY must look like "owner/repo", got "${value}"`,
    )
  }
  return { owner, repo }
}
