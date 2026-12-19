// @ts-check
/**
 * Local stand-in for a destination's API, used by the smoke test's offline
 * checks. It records every request and accepts it, so the action behaves as
 * if delivery succeeded; a check script then inspects what was recorded.
 *
 *   node receiver.mjs <port> <log-file>
 *
 * Each request is appended to <log-file> as one JSON line (see records.mjs).
 * GET /ready answers 200 once the server is listening and is not recorded.
 */
import { appendFileSync } from 'node:fs'
import { createServer } from 'node:http'

/** @typedef {import('./records.mjs').RecordedRequest} RecordedRequest */

const [port, logFile] = process.argv.slice(2)
if (!port || !logFile) {
  console.error('Usage: receiver.mjs <port> <log-file>')
  process.exit(2)
}

const server = createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/ready') {
    res.writeHead(200).end('ready')
    return
  }
  /** @type {Buffer[]} */
  const chunks = []
  req.on('data', (chunk) => chunks.push(chunk))
  req.on('end', () => {
    const body = Buffer.concat(chunks)
    /** @type {RecordedRequest} */
    const record = {
      method: req.method,
      path: req.url,
      contentType: req.headers['content-type'],
      authorization: req.headers.authorization,
      bytes: body.length,
      body: body.toString('utf8'),
    }
    appendFileSync(logFile, `${JSON.stringify(record)}\n`)
    // 202 as a Teams Workflows webhook replies; Zenduty replies 201. The
    // action only checks that the status is 2xx.
    res.writeHead(202, { 'Content-Type': 'application/json' }).end('{}')
  })
})

server.listen(Number(port), '127.0.0.1', () => {
  console.log(`Listening on http://127.0.0.1:${port}, recording to ${logFile}`)
})
