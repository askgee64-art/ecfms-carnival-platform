import { z } from 'zod';

export const ticketSchema = z.object({
  ticketTypeId: z.string().uuid(),
  userId: z.string().uuid(),
});

export const productSchema = z.object({
  vendorId: z.string().uuid(),
  name: z.string().min(2, "Product name is required"),
  description: z.string().optional(),
  price: z.number().positive(),
  currency: z.string().default('NGN'),
  type: z.enum(['DIGITAL', 'PHYSICAL', 'HANDMADE', 'BOOKS', 'ATTIRE', 'OTHER']),
  inventory_count: z.number().int().nonnegative().default(0),
});

export const vendorSchema = z.object({
  userId: z.string().uuid(),
  businessName: z.string().min(2, "Business name is required"),
  description: z.string().optional(),
});
