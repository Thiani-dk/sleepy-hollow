/**
 * Same small state-machine pattern as m-pishi — no LLM agent deciding
 * control flow, just scripted steps. nare's flows are shorter than
 * m-pishi's since there's really only one thing drivers are trying to do.
 */
import type { ChannelAdapter, InboundMessage } from "../channels/adapter.interface";
import type { ConversationState } from "./state";

export interface Flow {
  id: string;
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
    // TODO: load/create state (default flow: "driver-locate"), route to
    // flow.handle, persist nextState, send reply
    throw new Error("not implemented");
  }
}
