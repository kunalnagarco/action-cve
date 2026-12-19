// @ts-check
/**
 * Minimal local SMTP server for the smoke test's offline email check. It
 * accepts every message, without TLS, and records each one; email-offline.mjs
 * then checks what was recorded. It implements only what an SMTP client such
 * as nodemailer needs to deliver a message, not the whole protocol.
 *
 *   node smtp-receiver.mjs <port> <log-file>
 *
 * Each message is appended to <log-file> as one JSON line (see
 * SmtpRecord in records.mjs). It accepts AUTH PLAIN and AUTH LOGIN with any
 * credentials, and records them so the check can confirm they were sent.
 */
import { appendFileSync } from 'node:fs'
import { createServer } from 'node:net'

/** @typedef {import('./records.mjs').SmtpRecord} SmtpRecord */

const [port, logFile] = process.argv.slice(2)
if (!port || !logFile) {
  console.error('Usage: smtp-receiver.mjs <port> <log-file>')
  process.exit(2)
}

/**
 * @param {string} value base64
 * @returns {string}
 */
const fromBase64 = (value) => Buffer.from(value, 'base64').toString('utf8')

/**
 * Removes the angle brackets around an address in MAIL FROM or RCPT TO.
 *
 * @param {string} argument for example "FROM:<a@example.com> SIZE=100"
 * @returns {string}
 */
const parseAddress = (argument) => {
  const match = /<([^>]*)>/.exec(argument)
  return match ? match[1] : argument.replace(/^(FROM|TO):\s*/i, '').trim()
}

const server = createServer((socket) => {
  /** @type {{ user: string, pass: string } | null} */
  let auth = null
  /** @type {string | null} */
  let mailFrom = null
  /** @type {string[]} */
  let rcptTo = []
  /** @type {'command' | 'data' | 'auth-plain' | 'auth-login-user' | 'auth-login-pass'} */
  let state = 'command'
  let loginUser = ''
  /** @type {string[]} */
  let dataLines = []
  let buffer = ''

  /** @param {string} line */
  const reply = (line) => socket.write(`${line}\r\n`)

  const reset = () => {
    mailFrom = null
    rcptTo = []
    dataLines = []
  }

  /** @param {string} line */
  const handleCommand = (line) => {
    const [verb, ...rest] = line.split(' ')
    const argument = rest.join(' ')
    switch (verb.toUpperCase()) {
      case 'EHLO':
        reply('250-localhost')
        reply('250-AUTH PLAIN LOGIN')
        reply('250-8BITMIME')
        reply('250 SMTPUTF8')
        break
      case 'HELO':
        reply('250 localhost')
        break
      case 'AUTH': {
        const [mechanism, initial] = argument.split(' ')
        if (mechanism.toUpperCase() === 'PLAIN') {
          if (initial) {
            const [, user, pass] = fromBase64(initial).split('\0')
            auth = { user, pass }
            reply('235 Authentication succeeded')
          } else {
            state = 'auth-plain'
            reply('334 ')
          }
        } else if (mechanism.toUpperCase() === 'LOGIN') {
          state = 'auth-login-user'
          reply('334 VXNlcm5hbWU6')
        } else {
          reply('504 Unrecognized authentication type')
        }
        break
      }
      case 'MAIL':
        reset()
        mailFrom = parseAddress(argument)
        reply('250 OK')
        break
      case 'RCPT':
        rcptTo.push(parseAddress(argument))
        reply('250 OK')
        break
      case 'DATA':
        state = 'data'
        reply('354 End data with <CR><LF>.<CR><LF>')
        break
      case 'RSET':
        reset()
        reply('250 OK')
        break
      case 'NOOP':
        reply('250 OK')
        break
      case 'QUIT':
        reply('221 Bye')
        socket.end()
        break
      default:
        reply('502 Command not implemented')
    }
  }

  /** @param {string} line */
  const handleLine = (line) => {
    switch (state) {
      case 'data':
        if (line === '.') {
          /** @type {SmtpRecord} */
          const record = {
            auth,
            mailFrom,
            rcptTo,
            message: dataLines.join('\r\n'),
          }
          appendFileSync(logFile, `${JSON.stringify(record)}\n`)
          reset()
          state = 'command'
          reply('250 OK: queued')
        } else {
          // Undo dot-stuffing: a leading "." was doubled by the client
          dataLines.push(line.startsWith('.') ? line.slice(1) : line)
        }
        break
      case 'auth-plain': {
        const [, user, pass] = fromBase64(line).split('\0')
        auth = { user, pass }
        state = 'command'
        reply('235 Authentication succeeded')
        break
      }
      case 'auth-login-user':
        loginUser = fromBase64(line)
        state = 'auth-login-pass'
        reply('334 UGFzc3dvcmQ6')
        break
      case 'auth-login-pass':
        auth = { user: loginUser, pass: fromBase64(line) }
        state = 'command'
        reply('235 Authentication succeeded')
        break
      default:
        handleCommand(line)
    }
  }

  socket.setEncoding('utf8')
  reply('220 localhost ESMTP smoke test')
  socket.on('data', (chunk) => {
    buffer += chunk
    let end = buffer.indexOf('\r\n')
    while (end !== -1) {
      handleLine(buffer.slice(0, end))
      buffer = buffer.slice(end + 2)
      end = buffer.indexOf('\r\n')
    }
  })
  socket.on('error', () => socket.destroy())
})

server.listen(Number(port), '127.0.0.1', () => {
  console.log(`SMTP on 127.0.0.1:${port}, recording to ${logFile}`)
})
