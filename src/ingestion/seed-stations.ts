/**
 * One-off / periodically-rerun script, not part of the running bot.
 * Three jobs, run independently:
 *
 *   pnpm ingest:manual    -> reads src/ingestion/data/manual-stations.json
 *                            (your own hand-entered, source: "manual" stations)
 *   pnpm ingest:arc-ride  -> TODO: check if Arc Ride publishes anything
 *                            (public map, API) before assuming manual-only
 *   pnpm ingest:google    -> runs EnrichmentService.bootstrapRegion over a
 *                            grid covering the target area, upserts as
 *                            source: "google_places", verified: false
 *
 * All three upsert into the same `stations` table, deduped by proximity +
 * name similarity (see vision.md open question) — TODO once there's
 * enough real data to see how bad duplicates actually are in practice.
 */

async function main(mode: "manual" | "arc-ride" | "google") {
  throw new Error(`not implemented: ${mode}`);
}

const mode = process.argv[2] as "manual" | "arc-ride" | "google" | undefined;
if (!mode) {
  console.error("usage: tsx src/ingestion/seed-stations.ts <manual|arc-ride|google>");
  process.exit(1);
}
main(mode);
