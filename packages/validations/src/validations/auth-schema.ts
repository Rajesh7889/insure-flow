import { z } from 'zod';
import { USER_ROLES } from '../constants/index.js';
export const registerSchema = z.object({
  organizationName: z
    .string()
    .trim()
    .min(2, 'Organization name is required')
    .max(100),

  name: z
    .string()
    .trim()
    .min(2, 'Name is required')
    .max(100),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Invalid email address'),

  password: z
    .string()
    .min(8, 'Password must contain at least 8 characters')
    .max(72)
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[a-z]/, 'Password must contain a lowercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),

  role: z.enum(USER_ROLES).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type TRegisterInput = z.infer<typeof registerSchema>;
export type TLoginInput = z.infer<typeof loginSchema>;