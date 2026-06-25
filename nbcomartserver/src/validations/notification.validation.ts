import { z } from 'zod';

// ================= CREATE NOTIFICATION =================

export const createNotificationSchema = z.object({
  userId: z
    .string({
      required_error: 'User ID is required',
      invalid_type_error: 'User ID must be a string',
    })
    .trim()
    .min(1, 'User ID is required'),

  title: z
    .string({
      required_error: 'Title is required',
      invalid_type_error: 'Title must be a string',
    })
    .trim()
    .min(2, 'Title must be at least 2 characters')
    .max(100, 'Title cannot exceed 100 characters'),

  message: z
    .string({
      required_error: 'Message is required',
      invalid_type_error: 'Message must be a string',
    })
    .trim()
    .min(2, 'Message must be at least 2 characters')
    .max(500, 'Message cannot exceed 500 characters'),

  type: z
    .enum(['order', 'message', 'review', 'system'])
    .default('system'),

  link: z.string().trim().optional(),
});

// ================= QUERY VALIDATION =================

export const notificationQuerySchema = z.object({
  search: z.string().trim().optional(),

  type: z
    .enum(['order', 'message', 'review', 'system'])
    .optional(),

  isRead: z.preprocess(
    (val) => {
      if (val === 'true') return true;
      if (val === 'false') return false;
      return undefined;
    },
    z.boolean().optional(),
  ),

  page: z.coerce
    .number()
    .min(1, 'Page number must be at least 1')
    .default(1),

  limit: z.coerce
    .number()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .default(10),

  sort: z
    .enum([
      'title',
      '-title',
      'createdAt',
      '-createdAt',
      'updatedAt',
      '-updatedAt',
    ])
    .default('-createdAt'),
});