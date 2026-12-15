import mongoose from 'mongoose'

// Keep in sync with the service ids in the frontend's data/services.js
export const SERVICE_IDS = [
  'infographics-multimedia',
  'website-building',
  'web-apps',
  'mobile-apps',
  'website-maintenance',
  'cloud-deployment',
  'other',
]

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: [254, 'Email is too long'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'],
    },
    service: {
      type: String,
      required: [true, 'Please choose a service'],
      enum: { values: SERVICE_IDS, message: 'Please choose a valid service' },
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [5000, 'Message cannot exceed 5000 characters'],
    },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
)

messageSchema.index({ read: 1, createdAt: -1 })

messageSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.__v
    return ret
  },
})

export default mongoose.model('Message', messageSchema)