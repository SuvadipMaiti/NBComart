import express from 'express';
import orderController from '../controllers/order.controller';
import { protect } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

// ================= order PREP =================

// Get user orders
router.get('/order/mine', protect, orderController.getOrdersMine);

// Get user orders
router.get('/order/myshop', protect, orderController.getMyShopOrders);

// Get single order
router.get('/find/:orderId', protect, orderController.getOrderByOrderId);

router.post('/status',protect, upload('order').none(), orderController.updateOrderStatus);

export default router;

