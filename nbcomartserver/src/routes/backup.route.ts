import express from 'express';
import backupController from '../controllers/backup.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/', protect,authorizeRoles('admin'), backupController.getDB);


export default router;
