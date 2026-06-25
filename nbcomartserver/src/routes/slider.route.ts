import express from 'express';
import sliderController from '../controllers/slider.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', sliderController.getSliders);

//# ================= admin ONLY =================
router.post('/',protect,authorizeRoles('admin'),upload('sliders').array('images', 5),sliderController.createSlider);
router.put('/:_id',protect,authorizeRoles('admin'),upload('sliders').array('images', 5),sliderController.updateSlider);
router.delete('/:_id',protect,authorizeRoles('admin'),sliderController.deleteSlider);

export default router;
