import { posts } from '@/data/posts'

// Simulates network delay so we can build real loading states now
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))

const newestFirst = (a, b) => new Date(b.createdAt) - new Date(a.createdAt)

export async function getPosts() {
  await delay()
  return [...posts].sort(newestFirst)
}

export async function getPostBySlug(slug) {
  await delay()
  return posts.find((p) => p.slug === slug) ?? null
}

/* LATER, when the backend exists, only this file changes:

const API = import.meta.env.VITE_API_URL

export async function getPosts() {
  const res = await fetch(`${API}/posts`)
  if (!res.ok) throw new Error('Failed to load posts')
  return res.json()
}

export async function getPostBySlug(slug) {
  const res = await fetch(`${API}/posts/${slug}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to load post')
  return res.json()
}
*/