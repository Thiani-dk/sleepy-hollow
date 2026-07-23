/**
 * Rates are NOT algorithmic at launch — they come from real conversations
 * with people who cook professionally (see vision.md). This service exists
 * so that logic has exactly one place to live once it's ready to be
 * codified, instead of being scattered through conversation flows.
 */
import type { Booking, Chef } from "../models";

export const PLATFORM_FEE_KES = 200;

export interface PricingService {
  /**
   * Ballpark price range to show the customer during booking, before a
   * chef is even matched — helps them set expectations / confirm budget.
   * TODO: launch version can be a static table keyed by guestCount tier,
   * fed by numbers from an actual chef, not a formula.
   */
  estimateRange(guestCount: number, cuisine?: string): { minKes: number; maxKes: number };

  /** Final price once a specific chef accepts — their rate x party size, plus any adjustments */
  finalPrice(booking: Booking, chef: Chef): number;
}
