// @ts-check
/**
 * Preload for the smoke test's offline Zenduty check. The action has the
 * Zenduty URLs built in, so instead of an input pointing elsewhere, this
 * wraps fetch in the action's process and sends Zenduty requests to
 * receiver.mjs. Other requests, such as the GitHub API, are untouched.
 *
 *   NODE_OPTIONS="--import /path/to/redirect-zenduty.mjs"
 *   SMOKE_TEST_ZENDUTY_RECEIVER=http://127.0.0.1:8788
 *
 * https://events.zenduty.com/api/events/KEY/ is sent to
 * http://127.0.0.1:8788/events.zenduty.com/api/events/KEY/, keeping the host
 * in the path so the check can tell the two Zenduty APIs apart.
 *
 * If the receiver is not set, it throws on load rather than let a request
 * reach the real Zenduty.
 */

const receiver = process.env.SMOKE_TEST_ZENDUTY_RECEIVER
if (!receiver) {
  throw new Error(
    'redirect-zenduty.mjs: SMOKE_TEST_ZENDUTY_RECEIVER is not set, refusing to run',
  )
}

const original = globalThis.fetch

/** @type {typeof fetch} */
const redirectingFetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input))
  if (
    url.hostname !== 'zenduty.com' &&
    !url.hostname.endsWith('.zenduty.com')
  ) {
    return original(input, init)
  }
  const target = `${receiver}/${url.hostname}${url.pathname}${url.search}`
  return input instanceof Request
    ? original(new Request(target, input), init)
    : original(target, init)
}

globalThis.fetch = redirectingFetch
