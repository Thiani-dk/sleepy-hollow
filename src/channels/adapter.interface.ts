/**
 * Same pattern as mpishi's channel adapter — see that branch if curious
 * why. Kept independent here on purpose: each Sleepy Hollow branch is a
 * standalone project, not a shared package, so this file can drift to fit
 * chaji's needs without touching mpishi.
 */

export interface InboundMessage {
  channel: "whatsapp" | "telegram";
  fromId: string;
  text: string;
  raw: unknown;
  receivedAt: Date;
}

export interface OutboundMessage {
  toId: string;
  text: string;
}

export interface ChannelAdapter {
  readonly channel: InboundMessage["channel"];
  connect(): Promise<void>;
  onMessage(handler: (msg: InboundMessage) => Promise<void>): void;
  send(msg: OutboundMessage): Promise<void>;
}
