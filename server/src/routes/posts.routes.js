import { Router } from 'express'
import {
  listPosts,
  getPost,
  listAllPosts,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/posts.controller.js'
import { protect, restrictTo } from '../middleware/auth.js'

const router = Router()

// Public
router.get('/', listPosts)

// Admin area: declared before '/:slug' so "admin" is never treated as a slug
router.get('/admin/all', protect, listAllPosts)

router.get('/:slug', getPost)

// Protected
router.post('/', protect, createPost)
router.patch('/:id', protect, updatePost)
router.delete('/:id', protect, restrictTo('admin'), deletePost)

export default router