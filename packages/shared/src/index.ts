
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: packages/shared/src/index.ts
 * PURPOSE: Shared platform types and business contracts.
 * =========================================================
 */

export type CurrencyCode = 'KES' | 'USD' | 'EUR' | 'GBP';

export type BusinessRole =
  | 'OWNER'
  | 'ADMIN'
  | 'MANAGER'
  | 'CASHIER'
  | 'INVENTORY_CLERK'
  | 'ACCOUNTANT';

export interface BusinessContext {
  businessId: string;
  branchId?: string;
  userId: string;
  role: BusinessRole;
}

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: packages/shared/src/index.ts
 * =========================================================
 */
