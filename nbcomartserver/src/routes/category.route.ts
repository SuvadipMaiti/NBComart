import express from 'express';
import categoryController from '../controllers/category.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', categoryController.getCategories);

//# ================= admin ONLY =================
router.post('/',protect,authorizeRoles('admin'),upload('categories').array('images', 5),categoryController.createCategory);
router.put('/:_id',protect,authorizeRoles('admin'),upload('categories').array('images', 5),categoryController.updateCategory);
router.delete('/:_id',protect,authorizeRoles('admin'),categoryController.deleteCategory);

export default router;
