const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status // 0 means the server could not be reached
  }
}

async function request(path, { method = 'GET', body, timeout = 15000 } = {}) {
  if (!API_URL) {
    throw new ApiError(0, 'VITE_API_URL is not set. Add it to your .env file and restart.')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
  } catch (err) {
    throw new ApiError(
      0,
      err.name === 'AbortError'
        ? 'The server took too long to respond. Please try again.'
        : 'Could not reach the server. Please check your connection.',
    )
  } finally {
    clearTimeout(timer)
  }

  const data = res.status === 204 ? null : await res.json().catch(() => null)

  if (!res.ok) {
    throw new ApiError(res.status, data?.message ?? 'Something went wrong.')
  }
  return data
}

export function getPosts() {
  return request('/posts')
}

export async function getPostBySlug(slug) {
  try {
    return await request(`/posts/${encodeURIComponent(slug)}`)
  } catch (err) {
    if (err.status === 404) return null // the page shows "Post not found"
    throw err
  }
}

export function sendMessage(payload) {
  return request('/contact', { method: 'POST', body: payload })
}