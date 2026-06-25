import { Router } from 'express';
import { upload } from '../middleware/upload.middleware';
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from '../middleware/role.middleware';
import userController from '../controllers/user.controller';

const router = Router();

// login user
router.put('/:_id', protect, upload("avatar").single("avatar"),userController.updateUserProfile);
router.put('/address/:_id', protect, upload("avatar").none(),userController.updateUserDeliveryAddress);
router.put('/password/:_id', protect, userController.updateUserPassword);

// access by admin seller user
router.get('/find/:_id', protect, userController.findUserById);
router.get('/find/username/:username', protect, userController.findUserByUsername);
// access by admin seller
router.get('/find/email/:email', protect, authorizeRoles("admin", "seller"), userController.findUserByEmail);

// access by admin
router.get('/list', protect, userController.allUsers);

// logout
router.get('/logout', protect, userController.logout); 

export default router;
