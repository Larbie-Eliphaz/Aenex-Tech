import Message from '../models/Message.js'
import { HttpError } from '../utils/httpError.js'

// POST /api/contact (public)
export async function sendMessage(req, res) {
  const { name, email, service, message, website } = req.body ?? {}

  // Honeypot: real users never fill this in. Pretend it worked, store nothing.
  if (website) return res.status(201).json({ ok: true })

  // Only plain strings are accepted, which blocks injected objects
  for (const value of [name, email, service, message]) {
    if (typeof value !== 'string') {
      throw new HttpError(400, 'Name, email, service and message are required')
    }
  }

  await Message.create({ name, email, service, message })
  res.status(201).json({ ok: true })
}

// GET /api/contact (admin area)
export async function listMessages(req, res) {
  const filter = {}
  if (req.query.read === 'true') filter.read = true
  if (req.query.read === 'false') filter.read = false

  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100)

  const messages = await Message.find(filter).sort({ createdAt: -1 }).limit(limit)
  res.json(messages)
}

// PATCH /api/contact/:id/read (admin area)
export async function markRead(req, res) {
  // Body is optional: {"read": false} marks it unread again
  const read = typeof req.body?.read === 'boolean' ? req.body.read : true

  const message = await Message.findByIdAndUpdate(req.params.id, { read }, { new: true })
  if (!message) throw new HttpError(404, 'Message not found')
  res.json(message)
}

// DELETE /api/contact/:id (admin only)
export async function deleteMessage(req, res) {
  const message = await Message.findByIdAndDelete(req.params.id)
  if (!message) throw new HttpError(404, 'Message not found')
  res.status(204).end()
}