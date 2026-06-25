import { Request, Response } from 'express';
import Notification from '../modules/notification.model';

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';

import {
  createNotificationSchema,
  notificationQuerySchema,
} from '../validations/notification.validation';

import { SortOrder } from 'mongoose';

// ================= CREATE NOTIFICATION =================
export const createNotification = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = createNotificationSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const notification = await Notification.create(parsed.data);

    return res
      .status(201)
      .json(
        new ApiResponse(201, 'Notification created', notification),
      );
  },
);

// ================= GET NOTIFICATIONS =================
export const getNotifications = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = notificationQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const {
      search,
      type,
      isRead,
      page,
      limit,
      sort,
    } = parsed.data;

    const filter: Record<string, unknown> = {
      userId: req.user?._id,
      isDeleted: false,
    };

    if (search?.trim()) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          message: {
            $regex: search,
            $options: 'i',
          },
        },
      ];
    }

    if (type) {
      filter.type = type;
    }

    if (typeof isRead === 'boolean') {
      filter.isRead = isRead;
    }

    const skip = (page - 1) * limit;

    const sortOption: Record<string, SortOrder> =
      sort.startsWith('-')
        ? {
            [sort.slice(1)]: -1,
          }
        : {
            [sort]: 1,
          };

    const notifications = await Notification.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Notification.countDocuments(filter);

    return res.status(200).json(
      new ApiResponse(200, 'Notifications fetched', {
        notifications,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit) || 1,
        },
      }),
    );
  },
);

// ================= GET UNREAD COUNT =================
export const getUnreadCount = asyncHandler(
  async (req: Request, res: Response) => {
    const count = await Notification.countDocuments({
      userId: req.user?._id,
      isRead: false,
      isDeleted: false,
    });

    return res.status(200).json(
      new ApiResponse(200, 'Unread count fetched', {
        count,
      }),
    );
  },
);

// ================= MARK AS READ =================
export const markAsRead = asyncHandler(
  async (req: Request, res: Response) => {
    const notification = await Notification.findOne({
      _id: req.params._id,
      userId: req.user?._id,
      isDeleted: false,
    });

    if (!notification) {
      throw new ApiError(404, 'Notification not found');
    }

    notification.isRead = true;

    await notification.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        'Notification marked as read',
        notification,
      ),
    );
  },
);

// ================= MARK ALL AS READ =================
export const markAllAsRead = asyncHandler(
  async (req: Request, res: Response) => {
    await Notification.updateMany(
      {
        userId: req.user?._id,
        isRead: false,
        isDeleted: false,
      },
      {
        $set: {
          isRead: true,
        },
      },
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        'All notifications marked as read',
        null,
      ),
    );
  },
);

// ================= DELETE NOTIFICATION =================
export const deleteNotification = asyncHandler(
  async (req: Request, res: Response) => {
    const notification = await Notification.findOne({
      _id: req.params._id,
      userId: req.user?._id,
      isDeleted: false,
    });

    if (!notification) {
      throw new ApiError(404, 'Notification not found');
    }

    notification.isDeleted = true;

    await notification.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        'Notification deleted',
        null,
      ),
    );
  },
);

export default {
  createNotification,
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};