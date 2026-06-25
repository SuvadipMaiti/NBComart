import express from 'express';
import checkoutController from '../controllers/checkout.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

// ================= CHECKOUT PREP =================

// get checkout session (validate cart + calculate total)
router.get('/shop/:shopId', protect, checkoutController.getCheckout); 

// ================= ORDER =================

// Place order (COD creation)
router.post('/place-order', protect, checkoutController.placeOrder);


export default router;

