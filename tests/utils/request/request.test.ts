import { describe, it, expect, vi } from 'vitest'

import { MAX_ERROR_BODY_LENGTH, request } from '../../../src/utils/request'

vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: true })))

const URL = 'someUrl'

describe('request', () => {
  it('request: should perform a GET request with empty options object', async () => {
    await request(URL)
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith(URL, {})
  })

  it('request: should perform a POST request with body and headers', async () => {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        key1: 'value1',
      }),
      headers: {
        Authorization: 'Bearer token',
      },
    }
    await request(URL, options)
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith(URL, options)
  })

  it('request: should throw when the response is not ok', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response('', { status: 413, statusText: 'Payload Too Large' }),
    )
    await expect(request(URL)).rejects.toThrow(/^HTTP 413 Payload Too Large$/)
  })

  it('includes the reason the service gives', async () => {
    const body = JSON.stringify({ message: 'Subscription has been canceled for over 90 day(s)' })
    vi.mocked(fetch).mockResolvedValueOnce(new Response(body, { status: 400, statusText: 'Bad Request' }))
    await expect(request(URL)).rejects.toThrow(`HTTP 400 Bad Request: ${body}`)
  })

  it('leaves out an empty status text, as HTTP/2 responses have', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('Webhook not found', { status: 404 }))
    await expect(request(URL)).rejects.toThrow(/^HTTP 404: Webhook not found$/)
  })

  it('puts a multi-line body on one line', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('<html>\n  <h1>Bad Gateway</h1>\n</html>\n', { status: 502 }))
    await expect(request(URL)).rejects.toThrow(/^HTTP 502: <html> <h1>Bad Gateway<\/h1> <\/html>$/)
  })

  it('shortens a long body', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response('x'.repeat(MAX_ERROR_BODY_LENGTH + 100), { status: 500 }))
    await expect(request(URL)).rejects.toThrow(
      new RegExp(`^HTTP 500: x{${MAX_ERROR_BODY_LENGTH}}…$`),
    )
  })

  it('still reports the status when the body cannot be read', async () => {
    const response = new Response('', { status: 503, statusText: 'Service Unavailable' })
    vi.spyOn(response, 'text').mockRejectedValue(new Error('socket hang up'))
    vi.mocked(fetch).mockResolvedValueOnce(response)
    await expect(request(URL)).rejects.toThrow(/^HTTP 503 Service Unavailable$/)
  })
})
