
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: packages/validation/src/index.ts
 * PURPOSE: Shared request validation schemas.
 * =========================================================
 */

import { z } from 'zod';

export const createBusinessSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  countryCode: z.string().length(2).default('KE'),
  currency: z.string().length(3).default('KES'),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(1).max(160),
  sku: z.string().trim().min(1).max(80),
  barcode: z.string().trim().max(80).optional(),
  price: z.number().nonnegative(),
  costPrice: z.number().nonnegative().optional(),
  categoryId: z.string().uuid().optional(),
});

export type CreateBusinessInput = z.infer<typeof createBusinessSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: packages/validation/src/index.ts
 * =========================================================
 */
