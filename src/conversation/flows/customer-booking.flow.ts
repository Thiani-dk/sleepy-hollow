/**
 * The customer-facing side. Collects everything a Booking needs, then
 * hands off to the chef-dispatch flow (via the matching service) once
 * complete. Steps are intentionally linear and simple — this is not meant
 * to feel like filling out a form, but it also shouldn't get clever.
 *
 * Rough step sequence (all TODO):
 *   greeting
 *     -> ask_event_date
 *     -> ask_area              (general neighbourhood, not full address yet —
 *                                  see vision.md open question on address privacy)
 *     -> ask_guest_count
 *     -> ask_cuisine_preference
 *     -> ask_budget
 *     -> show_estimate_and_confirm   (uses PricingService.estimateRange)
 *     -> submitted                    (creates Booking, status=pending_dispatch,
 *                                       triggers MatchingService.findCandidates + dispatch)
 */
import type { Flow } from "../engine";
import type { ConversationState } from "../state";
import type { InboundMessage } from "../../channels/adapter.interface";

export const customerBookingFlow: Flow = {
  id: "customer-booking",

  async handle(state: ConversationState, msg: InboundMessage) {
    throw new Error("not implemented — see step sequence in file header");
  },
};
