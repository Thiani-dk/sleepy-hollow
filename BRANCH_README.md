# chaji — how to run (once it's actually implemented)

Read `vision.md` first.

## Local dev

```bash
cp .env.example .env
docker compose up -d              # postgres+postgis, redis
pnpm install
pnpm db:push
pnpm dev
```

## Seeding station data

Three independent scripts (see `src/ingestion/seed-stations.ts`):

```bash
pnpm ingest:manual      # your hand-curated + Arc Ride entries, from
                         # src/ingestion/data/manual-stations.json
pnpm ingest:google       # bootstrap from Google Places API — broad but
                         # unverified, needs GOOGLE_PLACES_API_KEY set
```

Nothing marked `source: "google_places"` should be treated as trustworthy
until it's spot-checked — see the "Google Maps labeling" note in
`vision.md` for why.

## Where things live

- `src/channels/` — chat adapters (Baileys to start, same pattern as mpishi)
- `src/conversation/flows/driver-locate.flow.ts` — the one flow that
  matters at launch: resolve area -> nearest stations. Also handles
  inline driver-reported stations.
- `src/domain/services/geo.service.ts` — area resolution + nearest-N query
- `src/domain/services/enrichment.service.ts` — Google Places bootstrap
- `src/ingestion/` — offline scripts, not part of the running bot

## Status

Scaffold only. Next real step: get *some* real station data into
`manual-stations.json` (even 5-10 known Arc Ride points) and implement
`GeoService` against PostGIS so `driver-locate.flow.ts` has something to
actually query.
