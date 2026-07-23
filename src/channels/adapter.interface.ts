/**
 * Every chat platform (WhatsApp via Baileys, WhatsApp Cloud API, Telegram,
 * whatever comes next) implements this. The conversation engine and all
 * domain logic only ever talk to this interface — never to a specific
 * platform's SDK.
 */

export interface InboundMessage {
  channel: "whatsapp" | "telegram";
  /** Platform-native user id (phone number for WhatsApp, chat id for Telegram) */
  fromId: string;
  text: string;
  /** raw platform payload, kept for debugging, never read by domain logic */
  raw: unknown;
  receivedAt: Date;
}

export interface OutboundMessage {
  toId: string;
  text: string;
  /** Optional quick-reply style buttons, where the platform supports them */
  buttons?: { id: string; label: string }[];
}

export interface ChannelAdapter {
  readonly channel: InboundMessage["channel"];

  /** Start listening / connect the underlying client */
  connect(): Promise<void>;

  /** Register the callback the engine uses to receive messages */
  onMessage(handler: (msg: InboundMessage) => Promise<void>): void;

  /** Send a message out on this channel */
  send(msg: OutboundMessage): Promise<void>;
}
