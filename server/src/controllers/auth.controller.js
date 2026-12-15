import User from '../models/User.js'
import { signToken } from '../utils/token.js'
import { HttpError } from '../utils/httpError.js'

export async function login(req, res) {
  const { email, password } = req.body ?? {}

  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    throw new HttpError(400, 'Email and password are required')
  }

  // The password is hidden by default, so ask for it explicitly
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')

  // Same message for "no such user" and "wrong password", so attackers learn nothing
  if (!user || !(await user.comparePassword(password))) {
    throw new HttpError(401, 'Incorrect email or password')
  }

  res.json({ token: signToken(user), user })
}

export function me(req, res) {
  res.json({ user: req.user })
}