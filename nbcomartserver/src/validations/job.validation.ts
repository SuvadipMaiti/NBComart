import { z } from 'zod';

//# ================= CREATE JOB LISTING =================

export const createListingSchema = z.object({
  title: z
    .string({
      required_error: 'Listing title is required',
      invalid_type_error: 'Listing title must be a string',
    })
    .trim()
    .min(1, 'Listing title is required')
    .max(200, 'Listing title cannot exceed 200 characters'),
  description: z
    .string({
      required_error: 'Description is required',
      invalid_type_error: 'Description must be a string',
    })
    .trim()
    .min(1, 'Description is required')
    .max(5000000, 'Description is too long'),

  imagelink: z
    .string({
      invalid_type_error: 'Listing image link must be a string',
    })
    .trim()
    .url('Listing image link must be valid')
    .refine((val) => val.startsWith('https://'), {
      message: 'Link must start with https://',
    })
    .optional()
    .or(z.literal('')),
  adTitle: z
    .string({
      required_error: 'Advertisement title is required',
      invalid_type_error: 'Advertisement title must be a string',
    })
    .trim()
    .min(1, 'Advertisement title is required')
    .max(200, 'Advertisement title cannot exceed 200 characters'),

  adDescription: z
    .string({
      required_error: 'Advertisement description is required',
      invalid_type_error: 'Advertisement description must be a string',
    })
    .trim()
    .min(1, 'Advertisement description is required')
    .max(5000, 'Advertisement description cannot exceed 5000 characters'),

  adLink: z
    .string({
      required_error: 'Advertisement link is required',
      invalid_type_error: 'Advertisement link must be a string',
    })
    .trim()
    .min(1, 'Advertisement link is required')
    .url('Advertisement link must be valid')
    .refine((val) => val.startsWith('https://nbcomart.com'), {
      message: 'Link must start with https://nbcomart.com',
    }),
});

//# ================= CREATE JOB Response =================

export const createJobResponseSchema = z.object({
  _id: z
    .string({
      required_error: 'Listing ID is required',

      invalid_type_error: 'Listing ID must be a string',
    })
    .trim()
    .min(1, 'Listing ID is required'),

  jobResponse: z
    .string({
      required_error: 'Job Response is required',

      invalid_type_error: 'Job Response must be a string',
    })
    .trim()
    .min(1, 'Job Response cannot be empty')
    .max(5000000, 'Job Response cannot exceed 5000 characters'),
});

//# ================= QUERY VALIDATION =================

export const jobQuerySchema = z.object({
  // SEARCH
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
    .enum(['createdAt', '-createdAt', 'updatedAt', '-updatedAt'])
    .default('-updatedAt'),
});
