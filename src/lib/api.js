const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')
const TOKEN_KEY = 'aenex_token'

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status // 0 means the server could not be reached
  }
}

/* ---------- Token storage (wrapped in try/catch, storage can be blocked) ---------- */

export const tokenStore = {
  get() {
    try {
      return localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  set(token) {
    try {
      localStorage.setItem(TOKEN_KEY, token)
    } catch {
      /* storage unavailable: the session just won't survive a refresh */
    }
  },
  clear() {
    try {
      localStorage.removeItem(TOKEN_KEY)
    } catch {
      /* nothing to clear */
    }
  },
}

// AuthProvider registers a function here that logs the user out
let onUnauthorized = null
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn
}

/* ---------- Core request helper ---------- */

async function request(path, { method = 'GET', body, auth = false, timeout = 15000 } = {}) {
  if (!API_URL) {
    throw new ApiError(0, 'VITE_API_URL is not set. Add it to your .env file and restart.')
  }

  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = tokenStore.get()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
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
    // An expired or invalid token on a protected call means the session is over
    if (auth && res.status === 401) onUnauthorized?.()
    throw new ApiError(res.status, data?.message ?? 'Something went wrong.')
  }
  return data
}

/* ---------- Public ---------- */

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

/* ---------- Auth ---------- */

export function login(email, password) {
  return request('/auth/login', { method: 'POST', body: { email, password } })
}

export function getMe() {
  return request('/auth/me', { auth: true })
}

/* ---------- Admin: posts ---------- */

export function getAdminPosts() {
  return request('/posts/admin/all', { auth: true })
}

export function createPost(data) {
  return request('/posts', { method: 'POST', body: data, auth: true })
}

export function updatePost(id, data) {
  return request(`/posts/${encodeURIComponent(id)}`, { method: 'PATCH', body: data, auth: true })
}

export function deletePost(id) {
  return request(`/posts/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true })
}

/* ---------- Admin: messages ---------- */

export function getMessages() {
  return request('/contact?limit=100', { auth: true })
}

export function setMessageRead(id, read) {
  return request(`/contact/${encodeURIComponent(id)}/read`, {
    method: 'PATCH',
    body: { read },
    auth: true,
  })
}

export function deleteMessage(id) {
  return request(`/contact/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true })
}