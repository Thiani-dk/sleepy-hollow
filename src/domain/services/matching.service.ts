/**
 * Owns the "first chef to accept wins, everyone else gets stood down" logic.
 * This is the trickiest bit of concurrency in the whole project — two chefs
 * could reply within the same second — so acceptance MUST be resolved with
 * a single atomic DB operation (a conditional UPDATE, or a transaction with
 * row locking), never a read-then-write from application code.
 */
import type { Booking, Chef, JobDispatch } from "../models";

export interface MatchingService {
  /**
   * Find candidate chefs for a booking: vetted, covering the booking's
   * area, and (eventually) available on the given date/time.
   */
  findCandidates(booking: Booking): Promise<Chef[]>;

  /**
   * Ping every candidate chef with the job offer. Creates a JobDispatch
   * row per chef with status "sent". Kicks off a timeout job (see
   * jobs/dispatch-timeout.job.ts) in case nobody accepts.
   */
  dispatch(booking: Booking, candidates: Chef[]): Promise<JobDispatch[]>;

  /**
   * Called when a chef replies "accept" to a dispatch. MUST be atomic:
   * only the first accepted response should succeed; the booking flips to
   * "confirmed" with that chef, every other open dispatch for this booking
   * flips to "superseded", and those chefs get a stand-down notification.
   *
   * Returns false if this chef lost the race (booking was already
   * confirmed by someone else) — the flow then tells them "sorry, filled".
   */
  tryAcceptDispatch(dispatchId: string): Promise<boolean>;
}
