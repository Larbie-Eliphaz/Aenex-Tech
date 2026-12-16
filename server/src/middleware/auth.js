import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import User from '../models/User.js'
import { HttpError } from '../utils/httpError.js'

// Requires a valid token: Authorization: Bearer <token>
export async function protect(req, res, next) {
  const header = req.headers.authorization ?? ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) throw new HttpError(401, 'Please log in to continue')

  let payload
  try {
    payload = jwt.verify(token, env.jwtSecret)
  } catch {
    throw new HttpError(401, 'Your session is invalid or has expired. Please log in again.')
  }

  // Re-check the user on every request, so a deleted account loses access immediately
  const user = await User.findById(payload.id)
  if (!user) throw new HttpError(401, 'This account no longer exists')

  req.user = user
  next()
}

// Use after protect: restrictTo('admin')
export function restrictTo(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new HttpError(403, 'You do not have permission to do that')
    }
    next()
  }
}