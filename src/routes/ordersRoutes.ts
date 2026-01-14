import { Router } from 'express'
import { createOrder, getOders, orderUpdate, deleteOrder } from '../controllers/ordersController'

const router = Router()

router.get('/', getOders)
router.post('/', createOrder)
router.patch('/:orderId', orderUpdate)
router.delete('/:orderId', deleteOrder)

export default router