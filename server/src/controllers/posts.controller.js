import Post from '../models/Post.js'
import { HttpError } from '../utils/httpError.js'

// Only these fields can be set from a request (prevents mass assignment)
const EDITABLE = ['title', 'slug', 'excerpt', 'content', 'category', 'tags', 'author', 'accent', 'status']

function pickEditable(body = {}) {
  const data = {}
  for (const key of EDITABLE) {
    if (body[key] !== undefined) data[key] = body[key]
  }
  if (data.slug === '') delete data.slug // an empty slug means "keep or auto-generate"
  return data
}

// GET /api/posts
export async function listPosts(req, res) {
  const filter = { status: 'published' }

  // Only accept plain strings, which blocks NoSQL operator injection
  if (typeof req.query.category === 'string' && req.query.category) {
    filter.category = req.query.category
  }

  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100)

  const posts = await Post.find(filter).select('-createdBy').sort({ createdAt: -1 }).limit(limit)
  res.json(posts)
}

// GET /api/posts/:slug
export async function getPost(req, res) {
  const post = await Post.findOne({ slug: req.params.slug, status: 'published' }).select('-createdBy')
  if (!post) throw new HttpError(404, 'Post not found')
  res.json(post)
}

// GET /api/posts/admin/all  (drafts included)
export async function listAllPosts(req, res) {
  const posts = await Post.find().sort({ createdAt: -1 })
  res.json(posts)
}

// POST /api/posts
export async function createPost(req, res) {
  const data = pickEditable(req.body)
  if (!data.author) data.author = req.user.name

  const post = await Post.create({ ...data, createdBy: req.user._id })
  res.status(201).json(post)
}

// PATCH /api/posts/:id
export async function updatePost(req, res) {
  const post = await Post.findById(req.params.id)
  if (!post) throw new HttpError(404, 'Post not found')

  post.set(pickEditable(req.body))
  await post.save() // runs validation and the slug and tag hooks
  res.json(post)
}

// DELETE /api/posts/:id
export async function deletePost(req, res) {
  const post = await Post.findByIdAndDelete(req.params.id)
  if (!post) throw new HttpError(404, 'Post not found')
  res.status(204).end()
}