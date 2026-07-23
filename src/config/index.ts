export const config = {
  channel: (process.env.WHATSAPP_MODE ?? "baileys") as "baileys" | "cloud-api",
  databaseUrl: process.env.DATABASE_URL ?? "",
  redisUrl: process.env.REDIS_URL ?? "",
  googlePlacesApiKey: process.env.GOOGLE_PLACES_API_KEY ?? "",
  defaultSearchRadiusKm: 5,
};
