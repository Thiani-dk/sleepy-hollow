/**
 * Deliberately dumb on purpose: a small state machine per conversation,
 * not an LLM agent freewheeling. Each user (by phone/channel id) has a
 * current "flow" and a "step" within it, persisted in Redis so the process
 * can restart without losing an in-progress conversation.
 *
 * An LLM MAY get used later, narrowly, to parse free-text replies into
 * structured fields (e.g. turning "maybe 15-20 people, family thing" into
 * guestCount: 18) — but it never decides what happens next. This engine does.
 */
import type { ChannelAdapter, InboundMessage } from "../channels/adapter.interface";
import type { ConversationState } from "./state";

export interface Flow {
  id: string;
  /** Given the current step + state + the new message, return the next state and a reply */
  handle(state: ConversationState, msg: InboundMessage): Promise<{
    nextState: ConversationState;
    reply: string;
  }>;
}

export class ConversationEngine {
  private flows = new Map<string, Flow>();

  constructor(private readonly adapter: ChannelAdapter) {}

  registerFlow(flow: Flow): void {
    this.flows.set(flow.id, flow);
  }

  async start(): Promise<void> {
    this.adapter.onMessage((msg) => this.onMessage(msg));
    await this.adapter.connect();
  }

  private async onMessage(msg: InboundMessage): Promise<void> {
    // TODO:
    // 1. Load ConversationState for msg.fromId from Redis (or create fresh,
    //    defaulting into the customer-booking flow)
    // 2. Look up the Flow by state.flowId
    // 3. flow.handle(state, msg) -> persist nextState, send reply
    throw new Error("not implemented");
  }
}
