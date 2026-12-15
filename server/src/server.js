import mongoose from 'mongoose'
import app from './app.js'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'

async function start() {
  await connectDB()
  const server = app.listen(env.port, () => {
    console.log(`API running on http://localhost:${env.port}/api`)
  })

  // Close connections cleanly when the process is stopped
  const shutdown = async () => {
    server.close(async () => {
      await mongoose.connection.close()
      process.exit(0)
    })
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

start().catch((err) => {
  console.error('Failed to start server:', err.message)
  process.exit(1)
})