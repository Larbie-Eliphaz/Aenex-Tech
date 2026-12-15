import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { login, me } from '../controllers/auth.controller.js'
import { protect } from '../middleware/auth.js'

const router = Router()

// Stricter limit on login attempts to slow down password guessing
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
})

router.post('/login', loginLimiter, login)
router.get('/me', protect, me)

export default router