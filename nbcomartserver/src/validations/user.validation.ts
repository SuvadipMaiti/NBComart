import { z } from 'zod';
import {
  emailValidation,
  passwordValidation,
  nameValidation,
} from './validation';

// ================= REGISTER =================
export const registerSchema = z
  .object({
    name: nameValidation,
    email: emailValidation,
    password: passwordValidation,
    confirmPassword: z.string().min(1, 'Confirm password is required'),
    terms: z.literal(true, {
      errorMap: () => ({ message: 'You must accept the terms and conditions' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// ================= LOGIN =================
export const loginSchema = z.object({
  email: emailValidation,
  password: z.string().min(1, { message: 'Password is required' }),
});

export const emailOnlySchema = z.object({
  email: emailValidation,
});

export const otpOnlySchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be 6 digits' }),
});

// ================= FORGOT PASSWORD =================
export const forgotPasswordSchema = z
  .object({
    otp: z.string().length(6, { message: 'OTP must be 6 digits' }),
    email: emailValidation,
    password: passwordValidation,
    confirmPassword: z.string().min(1, 'Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const confirmPasswordSchema = z
  .object({
    password: passwordValidation,
    confirmPassword: z.string().min(1, 'Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// ================= UPDATE USER =================
export const updateUserSchema = z.object({
  name: z
    .string({
      required_error: 'Name is required',
      invalid_type_error: 'Name must be a string',
    })
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name too long'),
  role: z.enum(['user', 'seller'], {
    required_error: 'Role is required',
    invalid_type_error: 'Invalid role',
  }),
});

// ================= UPDATE USER DELIVERY ADDRESS =================
export const updateUserDeliveryAddressSchema = z.object({
  deliveryAddress: z
    .string({
      required_error: 'Delivery Address is required',
      invalid_type_error: 'Delivery Address must be a string',
    })
    .min(2, 'Delivery Address must be at least 2 characters')
    .max(200, 'Delivery Address too long'),
  deliveryLocation: z
    .string({
      required_error: 'Delivery Location is required',
      invalid_type_error: 'Delivery Location must be a string',
    })
    .min(2, 'Delivery Location must be at least 2 characters')
    .max(200, 'Delivery Location too long'),
  phone: z
    .string({ required_error: 'Shop contact no is required' })
    .min(10, 'Please enter proper contact no')
    .max(10, 'Please enter proper contact no'),
});

// ================= GOOGLE LOGIN =================
export const googleLoginSchema = z.object({
  email: z
    .string({
      required_error: 'Email is required',
      invalid_type_error: 'Email must be a string',
    })
    .email('Invalid email format')
    .max(100, 'Email too long'),

  name: z
    .string({
      required_error: 'Name is required',
      invalid_type_error: 'Name must be a string',
    })
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name too long'),

  googleId: z
    .string({
      required_error: 'Google ID is required',
      invalid_type_error: 'Google ID must be a string',
    })
    .min(1, 'Google ID is required'),

  googleAvatar: z
    .string({
      required_error: 'Google Avatar is required',
      invalid_type_error: 'Google Avatar must be a string',
    })
    .url('Invalid avatar URL')
    .optional(),
});

// ================= QUERY VALIDATION =================

export const userQuerySchema = z.object({
  // SEARCH
  search: z.string().trim().optional(),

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
      'title',
      '-title',

      'createdAt',
      '-createdAt',

      'updatedAt',
      '-updatedAt',
    ])
    .default('-createdAt'),
});

export const normalizeEmail = (email: string) => email.toLowerCase().trim();
