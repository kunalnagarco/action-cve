import { describe, it, expect, vi } from 'vitest'

import { request } from '../../../src/utils/request'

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
    await expect(request(URL)).rejects.toThrow('HTTP 413: Payload Too Large')
  })
})
