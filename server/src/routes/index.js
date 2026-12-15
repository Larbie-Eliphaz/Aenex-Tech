import { Router } from 'express'
import healthRoutes from './health.routes.js'

const router = Router()

router.use(healthRoutes)
// posts, contact and auth routes get added here in later branches

export default router