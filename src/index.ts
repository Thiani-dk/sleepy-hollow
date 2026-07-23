import { config } from "./config";
import { BaileysWhatsAppAdapter } from "./channels/whatsapp/baileys.adapter";
import { CloudApiWhatsAppAdapter } from "./channels/whatsapp/cloud-api.adapter";
import { ConversationEngine } from "./conversation/engine";
import { customerBookingFlow } from "./conversation/flows/customer-booking.flow";
import { chefDispatchFlow } from "./conversation/flows/chef-dispatch.flow";

async function main() {
  // This is the whole point of the adapter interface: launch on Baileys,
  // flip WHATSAPP_MODE=cloud-api later, nothing else in this file changes.
  const adapter =
    config.channel === "cloud-api" ? new CloudApiWhatsAppAdapter() : new BaileysWhatsAppAdapter();

  const engine = new ConversationEngine(adapter);
  engine.registerFlow(customerBookingFlow);
  engine.registerFlow(chefDispatchFlow);

  await engine.start();
  console.log(`m-pishi running on channel: ${adapter.channel} (${config.channel})`);
}

main().catch((err) => {
  console.error("m-pishi failed to start:", err);
  process.exit(1);
});
