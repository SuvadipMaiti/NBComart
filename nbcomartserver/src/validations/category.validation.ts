import { z } from 'zod';

// ================= CREATE CATEGORY =================

export const createCategorySchema =
  z.object({
    name: z
      .string({
        required_error:
          'Category name is required',

        invalid_type_error:
          'Category name must be a string',
      })
      .trim()
      .min(
        2,
        'Category name must be at least 2 characters',
      )
      .max(
        100,
        'Category name cannot exceed 100 characters',
      ),

    isActive: z.preprocess(
      (val) => {
        if (
          val === 'true' ||
          val === true
        )
          return true;

        if (
          val === 'false' ||
          val === false
        )
          return false;

        return val;
      },

      z.boolean().default(true),
    ),
  });

// ================= QUERY VALIDATION =================

export const categoryQuerySchema =
  z.object({
    // SEARCH
    search: z
      .string()
      .trim()
      .optional(),

    // FILTER BY NAME
    name: z
      .string()
      .trim()
      .toLowerCase()
      .optional(),

    // FILTER ACTIVE
    isActive: z.preprocess(
      (val) => {
        if (
          val === 'true'
        )
          return true;

        if (
          val === 'false'
        )
          return false;

        return undefined;
      },

      z.boolean().optional(),
    ),

    // PAGINATION
    page: z.coerce
      .number()
      .min(
        1,
        'Page number must be at least 1',
      )
      .default(1),

    limit: z.coerce
      .number()
      .min(
        1,
        'Limit must be at least 1',
      )
      .max(
        100,
        'Limit cannot exceed 100',
      )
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
      .default(
        '-createdAt',
      ),
  });