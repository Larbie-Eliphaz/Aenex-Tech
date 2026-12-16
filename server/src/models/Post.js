import mongoose from 'mongoose'
import { slugify } from '../utils/slugify.js'

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    slug: { type: String, unique: true, trim: true },
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      trim: true,
      maxlength: [300, 'Excerpt cannot exceed 300 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      maxlength: [50000, 'Content is too long'],
    },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    tags: {
      type: [String],
      default: [],
      validate: [(arr) => arr.length <= 10, 'A post can have at most 10 tags'],
    },
    author: { type: String, trim: true, default: 'Aenex Team' },
    accent: { type: String, enum: ['indigo', 'orange', 'teal'], default: 'indigo' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
)

postSchema.index({ status: 1, createdAt: -1 })
postSchema.index({ category: 1 })

// Generate a unique slug for new posts, or when the slug is changed on purpose.
// Existing slugs stay stable when only the title changes, so old links never break.
postSchema.pre('validate', async function () {
  if (!this.isNew && !this.isModified('slug')) return

  const base = slugify(this.slug || this.title)
  let candidate = base
  let n = 1

  while (await this.constructor.exists({ slug: candidate, _id: { $ne: this._id } })) {
    n += 1
    candidate = `${base}-${n}`
  }
  this.slug = candidate
})

// Keep tags tidy: lowercase, trimmed, no blanks, no duplicates
postSchema.pre('save', function () {
  if (this.isModified('tags')) {
    this.tags = [...new Set(this.tags.map((t) => t.trim().toLowerCase()).filter(Boolean))]
  }
})

postSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.__v
    return ret
  },
})

export default mongoose.model('Post', postSchema)