import express from 'express';

import cartController from '../controllers/cart.controller';
import { protect } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

// ================= USER CART =================

// Get cart
router.get('/', protect, cartController.getCart);

// guest cart
router.post('/guest/', upload('cart').none(), cartController.guestCart);

// Add item to cart
router.post('/', protect, upload('cart').none(), cartController.addToCart);

// Update quantity
router.put('/item', protect, upload('cart').none(), cartController.updateCartItem);

// Remove item
router.delete('/item', protect, cartController.removeCartItem);

// Clear entire cart
router.delete('/', protect, cartController.clearCart);

// Merge guest cart after login
router.post('/merge', protect, upload('cart').none(), cartController.mergeCart);

export default router;