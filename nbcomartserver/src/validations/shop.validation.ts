import { z } from 'zod';

export const createShopSchema = z.object({
  name: z
    .string({ required_error: 'Shop name is required' })
    .min(2, 'Shop name too short'),
  phone: z
    .string({ required_error: 'Shop contact no is required' })
    .min(10, 'Please enter proper contact no')
    .max(10, 'Please enter proper contact no'),
  description: z.string().optional(),
  // ================= DELIVERY CONFIG =================
  baseDeliveryCharge: z.coerce
    .number()
    .min(0, 'Delivery charge cannot be negative')
    .default(0),
  deliveryLocation: z
    .string({
      required_error: 'Delivery location is required',
      invalid_type_error: 'Delivery location must be a string',
    })
    .min(3, 'Delivery location too short'),

  // ================= STATUS =================
  isActive: z.coerce.boolean().optional().default(true),

  isDeliveryAvailable: z.coerce.boolean().optional().default(true),
});

// ================= QUERY VALIDATION =================

export const shopQuerySchema = z.object({
  // SEARCH
  search: z.string().trim().optional(),

  // FILTER BY NAME
  name: z.string().trim().toLowerCase().optional(),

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
    .max(100, 'Limit cannot exceed 100')
    .default(10),

  // SORT
  sort: z
    .enum([
      'name',
      '-name',

      'createdAt',
      '-createdAt',

      'updatedAt',
      '-updatedAt',
    ])
    .default('-createdAt'),
});
