import { z } from 'zod';

// ================= ORDER QUERY =================
export const orderQuerySchema = z.object({
  search: z.string().trim().optional(),

  page: z.coerce.number().min(1).default(1),

  limit: z.coerce.number().min(1).max(100).default(10),

  sort: z.string().trim().optional(),
});

// ================= ORDER status update =================
export const updateOrderStatusSchema = z.object({
  orderId: z
    .string({
      required_error: 'Order Id is required',
      invalid_type_error: 'Order Id must be a string',
    })
    .min(2, 'Order Id must be at least 2 characters'),
  status: z
    .string()
    .pipe(
      z.enum([
        'pending',
        'confirmed',
        'packaged',
        'shipped',
        'out_for_delivery',
        'delivered',
        'cancelled',
        'refund_requested',
        'refund_approved',
        'refunded',
        'replace_requested',
        'replace_approved',
        'replaced'
      ]),
    ),
});
