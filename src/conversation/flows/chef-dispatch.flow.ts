/**
 * The chef-facing side. Unlike customer-booking, this flow's "step" is
 * usually just `awaiting_response` — a chef gets one message describing
 * the job (date, area, guest count, cuisine, offered rate) with a reply
 * of "1" to accept / "2" to decline (Baileys has no native buttons, see
 * baileys.adapter.ts).
 *
 * On accept: calls MatchingService.tryAcceptDispatch(dispatchId).
 *   - If it returns true, this chef won the race -> NotificationService
 *     tells them the full address + customer contact, and tells the
 *     customer who's coming.
 *   - If it returns false, someone beat them to it -> friendly "sorry,
 *     already filled, we'll ping you next time" message.
 */
import type { Flow } from "../engine";
import type { ConversationState } from "../state";
import type { InboundMessage } from "../../channels/adapter.interface";

export const chefDispatchFlow: Flow = {
  id: "chef-dispatch",

  async handle(state: ConversationState, msg: InboundMessage) {
    throw new Error("not implemented — see race-condition notes in matching.service.ts");
  },
};
