import { z } from 'zod';

// ================= CREATE PRODUCT VARIANT =================

export const createProductVariantSchema = z
  .object({
    productId: z.string({
      required_error: 'Product is required',
      invalid_type_error: 'Product must be a string',
    }),

    sku: z
      .string({
        required_error: 'SKU is required',
        invalid_type_error: 'SKU must be a string',
      })
      .trim()
      .min(2, 'SKU must be at least 2 characters')
      .toUpperCase(),

    size: z
      .string({
        invalid_type_error: 'Size must be a string',
      })
      .optional(),

    color: z
      .string({
        invalid_type_error: 'Color must be a string',
      })
      .optional(),

    weight: z.preprocess(
      (val) => (val === '' ? undefined : val),
      z.coerce
        .number({
          required_error: 'Weight is required',
          invalid_type_error: 'Weight must be a number',
        })
        .positive('Weight must be greater than 0'),
    ),

    unit: z
      .string({
        required_error: 'Unit is required',
        invalid_type_error: 'Unit must be a string',
      })
      .trim()
      .min(1, 'Unit is required')
      .transform((val) => val.toLowerCase()),

    price: z.coerce
      .number({
        required_error: 'Price is required',
        invalid_type_error: 'Price must be a number',
      })
      .min(1, 'Price must be at least ₹1'),

    discountedPrice: z.preprocess(
      (val) => (val === '' ? undefined : val),
      z.coerce
        .number({
          required_error: 'Discounted price is required',
          invalid_type_error: 'Discounted price must be a number',
        })
        .min(0, 'Discounted price cannot be negative'),
    ),
    variantDeliveryPrice: z.preprocess(
      (val) => (val === '' ? undefined : val),
      z.coerce
        .number({
          required_error: 'Variant delivery price is required',
          invalid_type_error: 'Variant delivery price must be a number',
        })
        .min(0, 'Variant delivery price cannot be negative'),
    ),
    stock: z.preprocess(
      (val) => (val === '' ? undefined : val),
      z.coerce
        .number({
          required_error: 'Stock is required',
          invalid_type_error: 'Stock must be a number',
        })
        .min(0, 'Stock cannot be negative'),
    ),

    maxOrderQuantity: z.coerce
      .number({
        invalid_type_error: 'Max order quantity must be a number',
      })
      .min(1, 'Max order quantity must be at least 1'),

    isAvailable: z.preprocess((val) => val === 'true', z.boolean()),
  })
  .refine(
    (data) => !data.discountedPrice || data.discountedPrice <= data.price,
    {
      message: 'Discounted price cannot exceed actual price',
      path: ['discountedPrice'],
    },
  );

// ================= QUERY VALIDATION =================

export const productVariantQuerySchema = z.object({
  search: z.string().trim().optional(),

  color: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  size: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  unit: z
    .string()
    .optional()
    .transform((val) => val?.toLowerCase().trim()),

  isAvailable: z.coerce.boolean().optional(),

  page: z.coerce.number().min(1, 'Page number must be at least 1').default(1),

  limit: z.coerce
    .number()
    .min(1, 'Limit must be at least 1')
    .max(50, 'Limit cannot exceed 50')
    .default(10),

  sort: z
    .enum(['price', '-price', 'stock', '-stock', 'createdAt', '-createdAt'])
    .default('-createdAt'),
});
