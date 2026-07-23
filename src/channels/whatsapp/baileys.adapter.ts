/**
 * Unofficial WhatsApp adapter using Baileys (https://github.com/WhiskeySockets/Baileys).
 * Connects via QR-code pairing to a real WhatsApp number — no Meta Business
 * verification required. This is the launch channel: fast to stand up,
 * good enough to test m-pishi with real customers and real chefs before
 * deciding whether the official Cloud API is worth the onboarding cost.
 *
 * TODO: `pnpm add @whiskeysockets/baileys pino`
 */
import type { ChannelAdapter, InboundMessage, OutboundMessage } from "../adapter.interface";

export class BaileysWhatsAppAdapter implements ChannelAdapter {
  readonly channel = "whatsapp" as const;

  private handler: ((msg: InboundMessage) => Promise<void>) | null = null;

  async connect(): Promise<void> {
    // TODO:
    // 1. makeWASocket() with an auth state persisted to disk/DB
    //    (multi-file auth state, NOT in-memory — must survive restarts)
    // 2. Print/store the QR code for first-time pairing
    // 3. On `connection.update`, handle reconnect logic (Baileys drops
    //    connections; this needs to be resilient, not fire-once)
    // 4. On `messages.upsert`, map the raw Baileys message into
    //    InboundMessage and call this.handler
    throw new Error("not implemented");
  }

  onMessage(handler: (msg: InboundMessage) => Promise<void>): void {
    this.handler = handler;
  }

  async send(msg: OutboundMessage): Promise<void> {
    // TODO: sock.sendMessage(jidFor(msg.toId), { text: msg.text })
    // Baileys has no native "buttons" support anymore (WhatsApp deprecated
    // them platform-side) — render msg.buttons as a numbered text list
    // instead, e.g. "1. Accept\n2. Decline", and parse the digit reply.
    throw new Error("not implemented");
  }
}
