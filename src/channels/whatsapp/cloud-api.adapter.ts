/**
 * Official WhatsApp Business Cloud API adapter. Not needed for launch —
 * scaffolded so the migration off Baileys (once volume/reliability demands
 * it, or once Business verification is worth doing) is a config change,
 * not a rewrite: swap which adapter gets registered in src/index.ts.
 *
 * Requires: a Meta App, a verified WhatsApp Business Account, a permanent
 * access token, and a webhook endpoint (see src/api/webhook.ts once that
 * exists) for inbound messages instead of a socket connection.
 */
import type { ChannelAdapter, InboundMessage, OutboundMessage } from "../adapter.interface";

export class CloudApiWhatsAppAdapter implements ChannelAdapter {
  readonly channel = "whatsapp" as const;

  private handler: ((msg: InboundMessage) => Promise<void>) | null = null;

  async connect(): Promise<void> {
    // No persistent connection needed — Meta pushes to a webhook.
    // This method can just validate config (token, phone number id) is present.
  }

  onMessage(handler: (msg: InboundMessage) => Promise<void>): void {
    this.handler = handler;
  }

  /** Called by the Fastify webhook route (src/api/webhook.ts, TODO) on inbound POST */
  async handleWebhookPayload(payload: unknown): Promise<void> {
    // TODO: parse Meta's webhook shape into InboundMessage, call this.handler
  }

  async send(msg: OutboundMessage): Promise<void> {
    // TODO: POST to https://graph.facebook.com/v20.0/{phone-number-id}/messages
    // Supports native interactive buttons (unlike Baileys) — use them here.
    throw new Error("not implemented");
  }
}
