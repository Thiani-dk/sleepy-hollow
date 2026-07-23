/** Central place to read + validate env vars. TODO: `pnpm add zod` and parse this properly. */
export const config = {
  channel: (process.env.WHATSAPP_MODE ?? "baileys") as "baileys" | "cloud-api",
  databaseUrl: process.env.DATABASE_URL ?? "",
  redisUrl: process.env.REDIS_URL ?? "",
  platformFeeKes: 200,
};
