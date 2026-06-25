import Notification from '../modules/notification.model';
import { Types } from 'mongoose';

type NotificationType =
  | 'order'
  | 'message'
  | 'review'
  | 'system';

type CreateNotificationParams = {
  userId: string | Types.ObjectId;
  title: string;
  message: string;
  type?: NotificationType;
  link?: string;
};

export const createNotificationFun = async ({
  userId,
  title,
  message,
  type = 'system',
  link = '',
}: CreateNotificationParams) => {
  try {
    return await Notification.create({
      userId,
      title,
      message,
      type,
      link,
    });
  } catch (error) {
    console.error(
      'Notification creation failed:',
      error,
    );

    return null;
  }
};