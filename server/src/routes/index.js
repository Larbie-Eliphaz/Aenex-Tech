import { Router } from 'express'
import healthRoutes from './health.routes.js'
import authRoutes from './auth.routes.js'
import postRoutes from './posts.routes.js'
import contactRoutes from './contact.routes.js'

const router = Router()

router.use(healthRoutes)
router.use('/auth', authRoutes)
router.use('/posts', postRoutes)
router.use('/contact', contactRoutes)

export default router