import { z } from 'zod';

// ================= CREATE CHAT =================

export const createChatSchema = z.object({
  userId: z
    .string({
      required_error: 'User ID is required',

      invalid_type_error: 'User ID must be a string',
    })
    .trim()
    .min(1, 'User ID is required'),
});

// ================= SEND MESSAGE =================

export const sendMessageSchema = z.object({
  chatId: z
    .string({
      required_error: 'Chat ID is required',

      invalid_type_error: 'Chat ID must be a string',
    })
    .trim()
    .min(1, 'Chat ID is required'),

  text: z
    .string({
      required_error: 'Message text is required',

      invalid_type_error: 'Message text must be a string',
    })
    .trim()
    .min(1, 'Message cannot be empty')
    .max(5000, 'Message cannot exceed 5000 characters'),
});

// ================= QUERY VALIDATION =================

export const chatQuerySchema = z.object({
  // SEARCH USER / MESSAGE
  search: z.string().trim().optional(),

  // ACTIVE FILTER
  isActive: z.preprocess(
    (val) => {
      if (val === 'true') return true;

      if (val === 'false') return false;

      return undefined;
    },

    z.boolean().optional(),
  ),

  // PAGINATION
  page: z.coerce.number().min(1, 'Page number must be at least 1').default(1),

  limit: z.coerce
    .number()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .default(10),

  // SORT
  sort: z
    .enum([
      'createdAt',
      '-createdAt',

      'updatedAt',
      '-updatedAt',
    ])
    .default('-updatedAt'),
});