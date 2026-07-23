# m-pishi — how to run (once it's actually implemented)

Read `vision.md` first — this file is just the how-to-run.

## Local dev

```bash
cp .env.example .env
docker compose up -d          # local postgres + redis
pnpm install
pnpm db:push                  # push schema (once db/schema.ts has real content)
pnpm dev                      # tsx watch src/index.ts
```

First run on Baileys mode will print a QR code in the terminal — scan it
with the WhatsApp number you want m-pishi to run as (a dedicated number,
not your personal one).

## Where things live

- `src/channels/` — chat platform adapters. Only file that should ever
  import `@whiskeysockets/baileys` directly is `baileys.adapter.ts`.
- `src/conversation/` — the flow engine + the two scripted flows
  (customer-booking, chef-dispatch).
- `src/domain/` — models + services (matching, pricing, notification).
  This is where the actual business rules live, and it should never
  import anything from `src/channels/`.
- `src/db/schema.ts` — Drizzle schema, Postgres.
- `src/jobs/` — background/delayed jobs (BullMQ), currently just the
  dispatch timeout.

## Status

Scaffold only — folder structure and interfaces are laid out, almost
nothing is implemented yet (see `throw new Error("not implemented")`
markers). Next step is filling in `baileys.adapter.ts` and the
`customer-booking.flow.ts` step sequence so there's an end-to-end path
from "someone messages the bot" to "a booking row exists in the db".
