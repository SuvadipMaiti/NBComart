import { z } from 'zod';

// ================= CREATE PRODUCT =================
export const createProductSchema = z.object({
  name: z
    .string({
      required_error: 'Name is required',
      invalid_type_error: 'Name must be a string',
    })
    .min(2, 'Name must be at least 2 characters'),

  description: z
    .string({
      invalid_type_error: 'Description must be a string',
    })
    .optional(),

  category: z
    .string({
      invalid_type_error: 'Category must be a string',
    })
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  shop: z.string({
    required_error: 'Shop is required',
    invalid_type_error: 'Shop must be a string',
  }),
  isAvailable: z.preprocess((val) => val === 'true', z.boolean().optional()),
});

//# ================= QUERY VALIDATION =================
export const productQuerySchema = z.object({
  search: z.string().trim().optional(),

  category: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  page: z.coerce.number().min(1).default(1),

  limit: z.coerce.number().min(1).max(50).default(10),

  sort: z
    .string()
    .transform((val) => (!val || val.trim() === '' ? '-createdAt' : val))
    .pipe(
      z.enum([
        'name',
        '-name',
        'createdAt',
        '-createdAt',
        'priceLowToHigh',
        'priceHighToLow',
        'bestRated',
        'mostReviewed',
      ]),
    )
    .default('-createdAt'),

  minPrice: z.coerce.number().min(0).optional(),

  maxPrice: z.coerce.number().min(0).optional(),

  color: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  size: z
    .string()
    .optional()
    .transform((val) => val?.toUpperCase().trim()),

  weight: z.coerce.number().min(0).optional(),

  unit: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),
});
