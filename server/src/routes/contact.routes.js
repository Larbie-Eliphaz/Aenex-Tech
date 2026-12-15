import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import {
  sendMessage,
  listMessages,
  markRead,
  deleteMessage,
} from '../controllers/contact.controller.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

// Strict limit on the public form: 5 messages per hour per IP
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent. Please try again later.' },
})

// Public
router.post('/', contactLimiter, sendMessage)

// Admin area
router.get('/', protect, listMessages)
router.patch('/:id/read', protect, markRead)
router.delete('/:id', protect, restrictTo('admin'), deleteMessage)

export default router