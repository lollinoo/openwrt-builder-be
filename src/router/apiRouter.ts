import { Router } from 'express'
import apiController from '../controller/apiController'
import rateLimit from '../middlewares/rateLimit'
const router = Router()

router.route('/self').get(rateLimit, apiController.self)
router.route('/health').get(rateLimit, apiController.health)
export default router

