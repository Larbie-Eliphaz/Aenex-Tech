import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import User from '../models/User.js'

const rl = readline.createInterface({ input, output })

try {
  const name = (await rl.question('Name: ')).trim()
  const email = (await rl.question('Email: ')).trim()
  const password = await rl.question('Password (min 8 characters): ')
  rl.close()

  await connectDB()

  if (await User.findOne({ email: email.toLowerCase() })) {
    console.error('A user with that email already exists.')
  } else {
    const user = await User.create({ name, email, password, role: 'admin' })
    console.log(`Admin created: ${user.email}`)
  }
} catch (err) {
  console.error('Could not create admin:', err.message)
  process.exitCode = 1
} finally {
  rl.close()
  await mongoose.connection.close()
}