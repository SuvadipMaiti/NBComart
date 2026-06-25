import { z } from 'zod';

// ================= EMAIL VALIDATION =================
export const emailValidation = z
  .string({
    required_error: "Email is required",
    invalid_type_error: "Email is required",
  })
  .min(1, { message: "Email is required" })
  .email({ message: "Invalid email format" })
  .max(100, { message: "Email too long" });

// ================= PASSWORD VALIDATION =================
export const passwordValidation = z
  .string({
    required_error: "Password is required",
    invalid_type_error: "Password is required",
  })
  .min(8, { message: "Password must be at least 8 characters" })
  .max(100, { message: "Password too long" })
  .regex(/[A-Z]/, { message: "Must contain at least one uppercase letter" })
  .regex(/[a-z]/, { message: "Must contain at least one lowercase letter" })
  .regex(/\d/, { message: "Must contain at least one number" })
  .regex(/[^A-Za-z0-9]/, { message: "Must contain at least one special character" });

// ================= NAME VALIDATION =================
export const nameValidation = z
  .string({
    required_error: "Name is required",
    invalid_type_error: "Name must be a string",
  })
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name too long');
