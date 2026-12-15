import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Post from '../models/Post.js'
import User from '../models/User.js'
import { posts } from '../../../src/data/posts.js' // the frontend mock data

try {
  await connectDB()

  const admin = await User.findOne({ role: 'admin' })
  if (!admin) throw new Error('No admin found. Run: npm run create-admin')

  let created = 0
  for (const { _id, ...data } of posts) {
    if (await Post.exists({ slug: data.slug })) continue
    await Post.create({ ...data, status: 'published', createdBy: admin._id })
    created += 1
  }

  console.log(`Seed complete: ${created} created, ${posts.length - created} already existed.`)
} catch (err) {
  console.error('Seeding failed:', err.message)
  process.exitCode = 1
} finally {
  await mongoose.connection.close()
}