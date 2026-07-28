# m-pishi — execution plan

`vision.md` is the why. This is the order to actually build/run things in,
and why that order — read it before touching Phase 1 code.

## Why phased at all

The riskiest, most complex piece of this whole project is the automated
chef-dispatch race (whoever accepts first wins, everyone else stands
down). It's also the piece we have the *least* real-world data to build
correctly right now: what's a sane accept-timeout, how far will a chef
actually travel, how often do extras (transport, ingredient pickup,
overnight, a big slaughter job) come up, and does the "customers go
direct next time" pattern from the original auntie story actually happen
at a rate worth worrying about. Building that system on guesses means
rebuilding it once real numbers show the guesses were wrong. Cheaper to
get the numbers first.

---

## Phase 0 — fully manual (no bot, do this first)

**Goal:** run 10–20 real bookings by hand to learn the numbers, not the code.

- A real WhatsApp number (yours or a teammate's), no automation at all.
- When someone messages, gather details yourself: date, area, guest
  count, cuisine, budget.
- Personally reach out to your chef friend's network, get a quote,
  confirm, relay back to the customer.
- Actually collect the KES 200 fee (or waive it — up to you) to test the
  payment step even manually.

**What to track for every booking** (a spreadsheet is enough, don't build
a database for this):
- Final agreed price, and how far it was from the customer's stated budget
- Any extras and what the chef charged for them
- How long it took to find a chef who said yes
- How far the chef travelled
- Whether the customer asked for that same chef by name on a later booking

**Exit criteria:** you have real answers to the open questions in
`vision.md` — the pricing ceiling, a sane dispatch timeout, whether the
direct-rebooking pattern shows up and how often. Move to Phase 1 once you
trust those numbers, not on a timeline.

---

## Phase 1 — automate the customer side only

**Goal:** replace yourself on the customer-facing half of the
conversation. Chef dispatch stays manual — you or a teammate still
personally reach out to chefs, same as Phase 0.

**What gets built:**
- `src/conversation/flows/customer-booking.flow.ts` — the real step
  sequence (see the file's header comment for the intended steps):
  greeting → event date → area → guest count → cuisine preference →
  budget → estimate shown → confirmed, booking saved as
  `status: "pending_dispatch"`.
- `src/channels/whatsapp/baileys.adapter.ts` — `connect()` and `send()`
  implemented for real. This is shared infrastructure both phases need,
  so it has to happen now regardless.
- `src/db/schema.ts` — actually migrated (`pnpm db:push`) and used, so
  bookings created by the flow persist somewhere real instead of a
  notebook.
- A minimal way for a human (you) to see `pending_dispatch` bookings and
  action them manually — this does **not** need a dashboard. A simple
  script that prints pending bookings to the terminal, or even just
  querying the DB directly, is enough. Don't build UI for a step that's
  about to become automated in Phase 2 anyway.

**What does NOT get built yet:** `chef-dispatch.flow.ts`, the matching
service's `dispatch()`/`tryAcceptDispatch()` logic, the dispatch-timeout
job. Those stay as their current stubs.

**Exit criteria:** the customer-facing conversation is reliable enough
that you're not manually re-asking people questions the bot already
asked. You now have consistent, structured booking data instead of
whatever you personally remembered to write down in Phase 0.

---

## Phase 2 — automate chef dispatch

**Goal:** replace yourself on the chef-facing half, using Phase 0/1 data
to set the real parameters instead of guessing.

**What gets built:**
- `src/conversation/flows/chef-dispatch.flow.ts` — the broadcast +
  accept/decline conversation.
- `src/domain/services/matching.service.ts` — `findCandidates()` and
  `dispatch()` for real, plus the atomic `tryAcceptDispatch()` (this is
  the part that needs a real transaction/conditional update, not a
  read-then-write — see the file's comments).
- `src/jobs/dispatch-timeout.job.ts` — using the timeout window Phase 0
  actually observed, not the placeholder 20 minutes currently in the code.
- `src/domain/services/notification.service.ts` — the "you got the job" /
  "sorry, filled" / "no chef available" messages.

**Before starting this phase, confirm from Phase 0/1 data:**
- A timeout window that isn't a guess
- A search radius that isn't a guess
- Whether extras (transport, overnight, big jobs) need their own field in
  the dispatch flow, or a free-text note is enough for now

---

## Phase 3 — retention, once there's real volume

Not urgent, don't build speculatively. Once Phase 2 is running and
there's enough repeat-customer activity to bother with:

- A "book them again" shortcut — remembering the last chef + preferences
  for a customer, so staying on-platform is less effort than going direct.
- Anything else that makes staying convenient (see `vision.md`'s
  "Where this idea actually came from" section) — no terms-of-service
  lock-in, just convenience worth choosing.

---

## Status

Currently: **Phase 0** — nothing in `src/` should be considered "in
progress" yet. Do the manual bookings first. Update this line when Phase
1 actually starts.
