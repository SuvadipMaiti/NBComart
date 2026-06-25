import express from 'express';
import deliveryLocationController from '../controllers/deliveryLocation.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', deliveryLocationController.getDeliveryLocations);

//# ================= admin ONLY =================
router.post('/',protect,authorizeRoles('admin'),upload('delivery-location').none(),deliveryLocationController.createDeliveryLocation);
router.put('/:_id',protect,authorizeRoles('admin'),upload('delivery-location').none(),deliveryLocationController.updateDeliveryLocation);
router.delete('/:_id',protect,authorizeRoles('admin'),deliveryLocationController.deleteDeliveryLocation);

export default router;
