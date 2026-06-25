import { z } from 'zod';

//# ================= CREATE JOKE TOPIC =================

export const createTopicSchema = z.object({
  title: z
    .string({
      required_error: 'Topic title is required',
      invalid_type_error: 'Topic title must be a string',
    })
    .trim()
    .min(1, 'Topic title is required')
    .max(200, 'Topic title cannot exceed 200 characters'),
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
      invalid_type_error: 'Topic image link must be a string',
    })
    .trim()
    .url('Topic image link must be valid')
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

//# ================= CREATE JOKE =================

export const createJokeSchema = z.object({
  _id: z
    .string({
      required_error: 'Topic ID is required',

      invalid_type_error: 'Topic ID must be a string',
    })
    .trim()
    .min(1, 'Topic ID is required'),

  joke: z
    .string({
      required_error: 'Joke is required',

      invalid_type_error: 'Joke must be a string',
    })
    .trim()
    .min(1, 'Joke cannot be empty')
    .max(5000000, 'Joke cannot exceed 5000 characters'),
});

//# ================= QUERY VALIDATION =================

export const jokeQuerySchema = z.object({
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
