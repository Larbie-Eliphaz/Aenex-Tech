import { Router } from 'express'
import mongoose from 'mongoose'

const router = Router()

router.get('/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting']
  res.json({
    status: 'ok',
    database: states[mongoose.connection.readyState],
    uptime: Math.round(process.uptime()),
  })
})

export default router