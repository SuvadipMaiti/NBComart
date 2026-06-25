import express from 'express';

import productReviewController from '../controllers/productReview.controller';

import { protect } from '../middleware/auth.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================

// Reviews + rating summary
router.get('/product/:_id', productReviewController.getReviews);

// Product rating summary only
router.get('/product/:_id/rating',productReviewController.getRatingSummary);

//# ================= USER ROUTES =================

// Create or update own review
router.post('/',protect,productReviewController.createReview,);

// Delete own review
router.delete('/:_id',protect,productReviewController.deleteReview,);

export default router;