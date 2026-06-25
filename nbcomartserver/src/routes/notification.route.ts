import express from 'express';
import notificationController from '../controllers/notification.controller';

import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/role.middleware';

const router = express.Router();

// ================= USER ROUTES =================

// Get logged-in user's notifications
router.get(
  '/',
  protect,
  notificationController.getNotifications,
);

// Get unread notification count
router.get(
  '/unread-count',
  protect,
  notificationController.getUnreadCount,
);

// Mark a notification as read
router.patch(
  '/:_id/read',
  protect,
  notificationController.markAsRead,
);

// Mark all notifications as read
router.patch(
  '/read-all',
  protect,
  notificationController.markAllAsRead,
);

// ================= ADMIN ROUTES =================

// Create a system notification
router.post(
  '/',
  protect,
  notificationController.createNotification,
);

// Delete notification (soft delete)
router.delete(
  '/:_id',
  protect,
  notificationController.deleteNotification,
);

export default router;