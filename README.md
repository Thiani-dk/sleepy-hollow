# m-pishi — how to run (once it's actually implemented)

Read `vision.md` first for the why, then `EXECUTION.md` for the actual
build order — this file is just the how-to-run once there's something to run.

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

**Currently in Phase 0 — manual, no bot running.** See `EXECUTION.md` for
the full phased plan. Short version: real bookings are being run by hand
over plain WhatsApp first, to learn real pricing/timing/radius numbers
before any of the code below gets built out. Nothing in `src/` should be
treated as "in progress" until Phase 1 officially starts (customer-facing
`customer-booking.flow.ts` + the Baileys adapter, chef dispatch still
manual). The folder structure and interfaces are scaffolded and ready for
that point — see `throw new Error("not implemented")` markers — but nothing
should be built out of order.
