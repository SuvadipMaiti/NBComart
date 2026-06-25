import express from 'express';
import productVariantController from '../controllers/productVariant.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', productVariantController.getProductVariants);
router.get('/product/:productId', productVariantController.getProductVariantsByProductId);


//# ================= seller ONLY =================
router.post('/',protect,authorizeRoles('seller'),upload('productVariants').array('images', 5),productVariantController.createProductVariant);
router.put('/:_id',protect,authorizeRoles('seller'),upload('productVariants').array('images', 5),productVariantController.updateProductVariant);
router.delete('/:_id',protect,authorizeRoles('seller'),productVariantController.deleteProductVariant);

export default router;
