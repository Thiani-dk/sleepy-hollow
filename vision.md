# mpishi — vision

*(project name: mpishi — lives on the `m-pishi` git branch in Sleepy Hollow.)*

## What this is

A WhatsApp-native way to hire a chef for a few hours. Not a general
marketplace app, not powered by a wandering LLM agent doing arbitrary
things — a **tightly scripted conversational flow** that does one job well:
match a household that wants a cooked meal for an event with a vetted chef
who's free, at a price that's fair to both sides, fast.

The target user is specific and real: **Kenyan mothers and aunties**
planning a party, meeting, or Sunday feast at home, who don't want to cook,
and who have a couple thousand shillings to spend on someone who will.
This is not trying to be the next big thing — it's trying to be a genuinely
fun, useful option for people you actually know.

## The two-sided flow

**Side A — the customer.** They message mpishi on WhatsApp. The
conversation gathers what's needed to book a chef: date, time, location,
guest count / meal scale, cuisine or dish preferences, budget ceiling. No
form, no app — just back-and-forth chat that ends with a structured booking
request.

**Side B — the chef.** Once a booking request is complete, mpishi (via the
team, at least at first) opens a *second* conversational flow to the pool of
qualified chefs near that job. This is a broadcast-then-race: whichever
vetted chef accepts first gets the job, and everyone else who was pinged
gets an automatic "this one's taken" notice. No haggling in the group,
no double-booking, no awkwardness.

**Pricing** is not algorithmic at launch — rates come from consultation
with people who actually do this work (a chef in your circle, for a start),
not a formula invented in a vacuum. mpishi's cut is a flat **KES 200 per
successful job**, taken off the top once a chef accepts and the job is
confirmed. Simple, transparent, easy to explain to both sides.

**Chef onboarding** is a real vetting process run by your team, not
self-serve sign-up. Chefs get *notified* of new job availability once
they're in the pool — the "deployment" language is intentional, this is a
fleet you're building and standing behind, not an open marketplace where
anyone can list themselves.

## Why WhatsApp, and why not (yet)

WhatsApp is where the target users already are — nobody's downloading an
app to book a chef for Sunday lunch. But Meta's Business API onboarding is
a real barrier: you need an activity/trust history before their pipeline
stops treating a new integration like a bot, and that's a chicken-and-egg
problem for a project that doesn't exist yet. (Worth noting: KRA's Shuru
system shipped on WhatsApp this year, so the official route is *possible*,
just not the fastest way to get something testable in front of real aunties
this month.)

The plan: build on **Baileys** (an unofficial WhatsApp Web client library)
to get a working, testable bot with zero approval process. The entire
channel layer sits behind an adapter interface, so if/when it makes sense
to move to the official Cloud API — or add Telegram as a free, zero-friction
second channel — that's a swap-in, not a rewrite. Nothing in the booking
logic, matching logic, or chef dispatch should ever know which channel a
message came in on.

## Non-goals (for now)

- No payments integration yet — pricing/settlement can start as a manual,
  human-mediated step (M-Pesa till, confirmed over chat) until volume
  justifies automating it.
- No public chef self-signup — vetting stays human-in-the-loop.
- No app, no dashboard. If the team needs to see bookings, that's a
  read-only view on the database, not a product to build.
- No general-purpose LLM agent — the conversation flow is scripted/guided.
  An LLM may eventually help with *parsing* free-text answers into
  structured fields, but it's not the thing deciding what happens next.

## Open questions to settle before writing real logic

- What happens if **no** chef accepts within some time window — do we
  widen the radius, raise the offered rate, or just tell the customer it
  didn't work out?
- Does a chef see the customer's exact address before accepting, or only
  general area + job details, with the address revealed on acceptance?
- Minimum viable "vetted" — what does the team actually check before a
  chef enters the pool?
