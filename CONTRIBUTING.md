# Contributing

## Setup

You need the Node version in [.nvmrc](.nvmrc). Yarn is included in the repository.

```sh
git clone https://github.com/kunalnagarco/action-cve.git
cd action-cve
corepack enable
yarn install
yarn test
```

## Commands

| Command | What it does |
| --- | --- |
| `yarn test` | Runs the Vitest suite |
| `yarn lint` | Runs ESLint on `src` |
| `yarn format` | Formats `src` with Prettier |
| `yarn build` | Type-checks and compiles to `lib` |
| `yarn package` | Bundles the action into `dist` |
| `yarn all` | Build, format, lint, package and test |

## How it works

A run goes through these steps:

1. `src/main.ts` reads the inputs and picks the source: organization, enterprise or current repository.
2. `src/fetch-alerts.ts` calls the GitHub REST API for open alerts. GitHub applies `severity` and `ecosystem`. The action leaves out the packages in `ignore` and reads more pages until it has `count` alerts.
3. `src/entities/` converts each API response into the `Alert` type the rest of the code uses.
4. `src/main.ts` calls each configured destination in `src/destinations/`, one after another.

GitHub runs the bundle in `dist`, not `src`.

## Adding a destination

1. Create `src/destinations/<name>.ts` with a function that takes its credentials and an `Alert[]`. Use the `request` helper from `src/utils`, which throws on HTTP errors.
2. Export it from `src/destinations/index.ts`.
3. Add the inputs to `action.yml`, then read them and call your function in `src/main.ts`.
4. Add tests in `tests/destinations/<name>.test.ts`. Cover the payload, an empty alert list and a rejected request.
5. Add the inputs to the README.

Check the service's message size limit, and test with many alerts as well as one.

## Pull requests

- Run `yarn build`, `yarn lint` and `yarn test` first. CI runs on pushes to this repository, so it does not run automatically for pull requests from forks.
- Leave `dist` out of your pull request. The release workflow rebuilds and commits it.
- Never commit real webhook URLs or keys, including in tests.
- Use a [Conventional Commits](https://www.conventionalcommits.org/) title. Merging to `main` publishes a release based on it:

| Prefix | Release |
| --- | --- |
| `fix:`, `chore:`, `refactor:` | Patch |
| `feat:` | Minor |
| `!` after any prefix (`feat!:`, `fix!:`, `chore!:`) or a `BREAKING CHANGE:` footer | Major |
| `docs:`, `test:`, `ci:`, `chore(deps):` | None |

Renovate uses `chore(deps):` for updates that don't change what the action ships: dev dependencies, GitHub Actions versions and monthly lock file maintenance. Those merge without a release, and their changes go out with the next one. Updates to runtime dependencies, security updates included, use `fix(deps):` and still publish a patch release.

The pull request description becomes the commit body when it is squash-merged. A line that starts with "breaking change", in any letter case, publishes a major release whatever the prefix is. GitHub also wraps long lines, so leave the phrase out entirely unless you want a major release. v2.0.0 was published by mistake this way.

## Smoke tests

The [smoke test](.github/workflows/smoke-test.yml) runs the built action against real and simulated destinations. It runs automatically on pull requests from this repository that change the action or its dependencies, and weekly on `main`. Those runs post to the Slack test channel, check what Teams, Zenduty and email would receive, and check that rejected keys fail the run.

Pull requests from forks get no secrets, so a maintainer runs the smoke test on them by hand. To try it on a branch of your own fork, add a `SLACK_WEBHOOK` and a `PERSONAL_ACCESS_TOKEN` secret to the fork.

## Repository secrets

CI runs the action against this repository and needs a `PERSONAL_ACCESS_TOKEN` secret that can read its Dependabot alerts. The smoke test also uses `SLACK_WEBHOOK` and `PAGER_DUTY_INTEGRATION_KEY`; its header lists every secret it can use. Releases use the built-in `GITHUB_TOKEN`.
