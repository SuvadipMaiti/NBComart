import express from 'express';
import productController from '../controllers/product.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';
import { optionalAuth } from '../middleware/optionalAuth.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', optionalAuth, productController.getProducts);
router.get('/:productId', productController.getProductByProductId);
router.get('/shop/:shopId', productController.getProductsByShopId);


//# ================= seller ONLY =================
router.post('/',protect,authorizeRoles('seller'),upload('products').array('images', 5),productController.createProduct,);
router.put('/:_id',protect,authorizeRoles('seller'),upload('products').array('images', 5),productController.updateProduct,);
router.delete('/:_id',protect,authorizeRoles('seller'),productController.deleteProduct,);

export default router;
