import { config } from "./config";
import { BaileysWhatsAppAdapter } from "./channels/whatsapp/baileys.adapter";
import { ConversationEngine } from "./conversation/engine";
import { driverLocateFlow } from "./conversation/flows/driver-locate.flow";

async function main() {
  const adapter = new BaileysWhatsAppAdapter(); // official Cloud API adapter TODO, see m-pishi for the pattern to mirror

  const engine = new ConversationEngine(adapter);
  engine.registerFlow(driverLocateFlow);

  await engine.start();
  console.log(`nare running on channel: ${adapter.channel}`);
}

main().catch((err) => {
  console.error("nare failed to start:", err);
  process.exit(1);
});
