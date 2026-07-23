/**
 * Same launch rationale as m-pishi: Baileys gets a real WhatsApp bot
 * running with zero Meta approval process. See m-pishi's version of this
 * file for the fuller implementation notes — same TODOs apply here.
 */
import type { ChannelAdapter, InboundMessage, OutboundMessage } from "../adapter.interface";

export class BaileysWhatsAppAdapter implements ChannelAdapter {
  readonly channel = "whatsapp" as const;
  private handler: ((msg: InboundMessage) => Promise<void>) | null = null;

  async connect(): Promise<void> {
    // TODO: makeWASocket() + persisted multi-file auth state + reconnect handling
    throw new Error("not implemented");
  }

  onMessage(handler: (msg: InboundMessage) => Promise<void>): void {
    this.handler = handler;
  }

  async send(msg: OutboundMessage): Promise<void> {
    // TODO: sock.sendMessage(jidFor(msg.toId), { text: msg.text })
    throw new Error("not implemented");
  }
}
