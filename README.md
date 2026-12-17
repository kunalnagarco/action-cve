![marketing](https://user-images.githubusercontent.com/2741371/146811728-d2d9302b-f7f9-4296-82e3-e9812e562af9.png)

# @kunalnagarco/action-cve

[![Continuous Integration](https://github.com/kunalnagarco/action-cve/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/kunalnagarco/action-cve/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/kunalnagarco/action-cve)](https://github.com/kunalnagarco/action-cve/releases)
[![License: MIT](https://img.shields.io/github/license/kunalnagarco/action-cve)](LICENSE)

A [GitHub Action](https://github.com/features/actions) that sends a repository's or organization's open Dependabot alerts to Slack, Microsoft Teams, PagerDuty, Zenduty or email.

## Quick start

1. [Enable Dependabot alerts](https://docs.github.com/en/code-security/dependabot/dependabot-alerts/configuring-dependabot-alerts) for the repository.
2. Create a token that can read them (see [Authentication](#authentication)) and save it as a repository secret.
3. Add a workflow, for example `.github/workflows/cve.yml`:

```yaml
name: Check for vulnerabilities

on:
  schedule:
    - cron: '0 9 * * 1-5' # 09:00 UTC, Monday to Friday
  workflow_dispatch: # lets you run it by hand to test

jobs:
  alerts:
    runs-on: ubuntu-latest
    steps:
      - uses: kunalnagarco/action-cve@v1.17.6
        with:
          token: ${{ secrets.PERSONAL_ACCESS_TOKEN }}
          slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
          severity: high,critical
```

Pin a full version from the [releases page](https://github.com/kunalnagarco/action-cve/releases). There is no moving `v1` tag.

Every run sends all matching open alerts again. The action does not remember what it sent before, so choose a schedule you are happy to be reminded on.

## Authentication

| Token | Access it needs | Works for |
| --- | --- | --- |
| Fine-grained personal access token | **Dependabot alerts: read** | Repository, organization |
| Classic personal access token | `security_events` | Repository, organization |
| GitHub App installation token | **Dependabot alerts: read** | Repository, organization |
| Built-in `GITHUB_TOKEN` | `vulnerability-alerts: read` in the job's `permissions` | The repository running the workflow |

For organization alerts, a personal access token must belong to an organization owner or security manager.

To use the built-in token, with no secret to create or rotate:

```yaml
jobs:
  alerts:
    runs-on: ubuntu-latest
    permissions:
      vulnerability-alerts: read
    steps:
      - uses: kunalnagarco/action-cve@v1.17.6
        with:
          token: ${{ github.token }}
          slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

In an organization, a GitHub App avoids depending on one person's account:

```yaml
steps:
  - uses: actions/create-github-app-token@v3
    id: app-token
    with:
      client-id: ${{ vars.APP_CLIENT_ID }}
      private-key: ${{ secrets.APP_PRIVATE_KEY }}
      owner: ${{ github.repository_owner }}
  - uses: kunalnagarco/action-cve@v1.17.6
    with:
      token: ${{ steps.app-token.outputs.token }}
      org: ${{ github.repository_owner }}
      slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

## Destinations

Configure one or more. Keep webhook URLs, keys and passwords in [secrets](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions).

| Destination | Set these inputs | Guide |
| --- | --- | --- |
| Slack | `slack_webhook` | [Slack](https://github.com/kunalnagarco/action-cve/wiki/Send-alerts-to-Slack) |
| Microsoft Teams | `microsoft_teams_webhook` | [Teams](https://github.com/kunalnagarco/action-cve/wiki/Send-to-Microsoft-Teams) |
| PagerDuty | `pager_duty_integration_key` | [PagerDuty](https://github.com/kunalnagarco/action-cve/wiki/Send-alerts-to-PagerDuty) |
| Zenduty | `zenduty_integration_key` | [Zenduty](https://github.com/kunalnagarco/action-cve/wiki/Send-alerts-to-Zenduty) |
| Email | `email_from`, `email_list`, and either the SES or the SMTP inputs | [Email](https://github.com/kunalnagarco/action-cve/wiki/Send-alerts-to-email) |

## Inputs

### Source and filters

| Input | Default | Description |
| --- | --- | --- |
| `token` | | **Required.** Token used to read alerts. |
| `org` | | Read alerts for this whole organization instead of the current repository. Takes priority over `enterprise`. |
| `enterprise` | | Read alerts for an enterprise. Does not work in v1.17.6; see [Known limitations](#known-limitations). |
| `count` | `20` | Maximum number of alerts to read, from 1 to 100. |
| `severity` | all | Comma-separated: `low`, `medium`, `high`, `critical`. |
| `ecosystem` | all | Comma-separated, for example `npm,pip`. |
| `ignore` | | Comma-separated package names to leave out, for example `lodash,axios`. Names must match exactly. |

**Do not put spaces after commas in lists.** A space does not cause an error. It makes filters miss alerts: `severity: critical, high` can match nothing at all.

### Slack, Teams, PagerDuty and Zenduty

| Input | Description |
| --- | --- |
| `slack_webhook` | Slack incoming webhook URL. |
| `microsoft_teams_webhook` | Webhook URL from a Teams workflow. |
| `pager_duty_integration_key` | Events API v2 integration key, also called a routing key. |
| `zenduty_integration_key` | Key from a Zenduty integration. |
| `zenduty_api_key` | Deprecated. Use `zenduty_integration_key`, which wins if both are set. |
| `zenduty_service_id` | Deprecated. Required with `zenduty_api_key`. |
| `zenduty_escalation_policy_id` | Deprecated. Required with `zenduty_api_key`. |

### Email

Nothing is sent unless both `email_from` and `email_list` are set. If the SES and SMTP inputs are both complete, SES is used.

| Input | Default | Description |
| --- | --- | --- |
| `email_from` | | Sender address. |
| `email_list` | | Comma-separated recipients, sent as BCC. |
| `email_subject` | `GitHub Action - @kunalnagarco/action-cve` | Subject line. |
| `email_transport_ses_region` | | AWS region, for example `us-east-1`. |
| `email_transport_ses_access_key_id` | | AWS access key ID. |
| `email_transport_ses_secret_access_key` | | AWS secret access key. |
| `email_transport_smtp_host` | `smtp.gmail.com` | SMTP server. |
| `email_transport_smtp_port` | `587` | `465` connects with TLS from the start. Other ports start unencrypted and upgrade with STARTTLS if the server offers it. |
| `email_transport_smtp_user` | | SMTP username. |
| `email_transport_smtp_password` | | SMTP password. |

## Known limitations

These apply to v1.17.6.

- **Enterprise alerts fail** with `HttpError: Not Found`. Use `org`, with one step per organization.
- **At most 100 alerts are read per run.** A `count` above 100 is rejected by GitHub.
- **`ignore` is applied after `count`.** Ignored packages use up the count, so raise `count` if you ignore packages with many alerts.
- **Large messages can be rejected.** Slack allows 50 blocks per message, which is 48 alerts. Teams allows 28 KB, which is roughly 10 to 15 alerts and less than the default `count` of 20. Set `count` to suit.
- **The Slack message may say only 30 alerts were sent.** All of them are sent; ignore the note.
- **Organization messages name one repository in the heading.** The total covers every repository, and each alert lists its own.
- **One failing destination stops the ones after it.** The order is Teams, Slack, PagerDuty, Zenduty, email. An invalid Slack URL is the exception: the run is marked as failed but continues.
- **Some PagerDuty rejections are not reported.** An invalid routing key fails the run, but if PagerDuty rejects the event itself, the run still passes. Check that your first alert arrives.

## Troubleshooting

**The run passed but nothing arrived.** The action logs nothing when it has nothing to send. Check that:

- the repository has *open* Dependabot alerts matching your filters
- lists have no spaces after commas
- `ignore` is not removing everything that `count` allowed through
- at least one destination is fully configured, including both `email_from` and `email_list` for email

**`Not Found` or `Resource not accessible`.** The token cannot read Dependabot alerts. See [Authentication](#authentication).

**`Invalid Slack Webhook URL`.** The URL must be an incoming webhook starting with `https://hooks.slack.com/services/`. If yours does and is still refused, please [open an issue](https://github.com/kunalnagarco/action-cve/issues) giving the length of each part, not the URL itself.

**A 400 or 413 error from Slack or Teams.** The message is probably too large. Lower `count`.

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)

## Attributions

- Bug icon: Made by Freepik from [https://www.flaticon.com/](https://www.flaticon.com/)
