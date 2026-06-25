import { z } from 'zod';

// ================= CREATE SLIDER =================

export const createDeliveryLocationSchema = z.object({
  title: z
    .string({
      required_error: 'Delivery Location title is required',

      invalid_type_error: 'Delivery Location title must be a string',
    })
    .trim()
    .min(2, 'Delivery Location title must be at least 2 characters')
    .max(100, 'Delivery Location title cannot exceed 100 characters'),
  isActive: z.preprocess(
    (val) => {
      if (val === 'true' || val === true) return true;

      if (val === 'false' || val === false) return false;

      return val;
    },

    z.boolean().default(true),
  ),
});

// ================= QUERY VALIDATION =================

export const deliveryLocationQuerySchema = z.object({
  // SEARCH
  search: z.string().trim().optional(),

  // FILTER BY TITLE
  title: z.string().trim().toLowerCase().optional(),

  // FILTER ACTIVE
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
    .max(10000, 'Limit cannot exceed 10000')
    .default(10),

  // SORT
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
