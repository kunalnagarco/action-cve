type RequestOptions = Pick<RequestInit, 'method' | 'body' | 'headers'>
type ResponseType = Pick<Response, 'headers' | 'json' | 'ok' | 'text'>

/** Enough for a service's error message, without filling the log with a page of HTML */
export const MAX_ERROR_BODY_LENGTH = 500

/**
 * Services explain a rejection in the response body, such as Zenduty's
 * "Subscription has been canceled". Whitespace is collapsed so the reason
 * stays on one line.
 */
const readErrorBody = async (response: Response): Promise<string> => {
  try {
    const body = (await response.text()).replace(/\s+/g, ' ').trim()
    return body.length > MAX_ERROR_BODY_LENGTH
      ? `${body.slice(0, MAX_ERROR_BODY_LENGTH)}…`
      : body
  } catch {
    return ''
  }
}

export const request = async (
  url: string,
  options?: RequestOptions,
): Promise<ResponseType> => {
  const response = await fetch(url, { ...options })
  if (!response.ok) {
    const status = [response.status, response.statusText].join(' ').trim()
    const body = await readErrorBody(response)
    throw new Error(body ? `HTTP ${status}: ${body}` : `HTTP ${status}`)
  }
  return response
}
