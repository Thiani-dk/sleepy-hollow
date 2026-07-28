# m-pishi — vision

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

**Side A — the customer.** They message m-pishi on WhatsApp. The
conversation gathers what's needed to book a chef: date, time, location,
guest count / meal scale, cuisine or dish preferences, budget ceiling. No
form, no app — just back-and-forth chat that ends with a structured booking
request.

**Side B — the chef.** Once a booking request is complete, m-pishi (via the
team, at least at first) opens a *second* conversational flow to the pool of
qualified chefs near that job. This is a broadcast-then-race: whichever
vetted chef accepts first gets the job, and everyone else who was pinged
gets an automatic "this one's taken" notice. No haggling in the group,
no double-booking, no awkwardness.

**Pricing** is not algorithmic at launch — rates come from consultation
with people who actually do this work (a chef in your circle, for a start),
not a formula invented in a vacuum. The fee is **additive, not deducted**:
a chef quotes what they want for the job (say, KES 2,000), the customer
pays that quote *plus* m-pishi's fee on top (currently a flat **KES 200**),
so the chef always receives exactly what they asked for. Nobody should
ever watch their rate get skimmed — the goal is for a gig booked through
m-pishi to feel like it genuinely paid, not like a cut was taken out of it.
See "Pricing philosophy" below for the reasoning and the open question on
scaling the fee for bigger jobs.

Extras — fare/transport, picking up ingredients, an overnight stay, a
bigger job like slaughtering a carcass for a large feast — are priced by
the chef, not the platform. m-pishi isn't in the business of knowing what
a live goat costs; the chef confirms the base rate *and* flags any extras
with their own price at acceptance time, before the customer commits.

**Chef onboarding** is a real vetting process run by your team, not
self-serve sign-up. Chefs get *notified* of new job availability once
they're in the pool — the "deployment" language is intentional, this is a
fleet you're building and standing behind, not an open marketplace where
anyone can list themselves.

## Where this idea actually came from

A friend who's a chef did a one-off gig for a family member — cooked for
a day, got paid, that was it. Next time that same household hosted, they
skipped the middleman entirely and messaged the chef directly. That's not
a bug to engineer around, it's the expected shape of this business: once
a household has a trusted chef, they have no reason to re-discover one.

m-pishi isn't selling an ongoing relationship — it's selling **the first
match**. Every household without a go-to chef yet is a fresh transaction,
and Nairobi keeps producing those: new households, new one-off events,
tourists at an Airbnb who don't know anyone, a traveling family who just
wants dinner sorted. The marketing angle leans directly into this instead
of fighting it: *"don't text your friends who never know any good chefs —
text m-pishi."* First-match is the product. Repeat bookings through the
platform are a bonus worth making easy (a "book them again" shortcut,
remembered preferences), not something to lock down with terms of
service — the moment going around the platform is more convenient than
staying on it, terms of service won't stop anyone anyway.

## Pricing philosophy

The Kenyan casual-booking ceiling, from real numbers: a friend got paid
around KES 2,000 for what he called "a small gig" (that figure already
covering his fare and time). Customers hiring off-the-cuff for a casual
event generally won't want to spend more than ~5,000 and will actively try
to negotiate below 3,000. Bigger occasions — a wedding, a large birthday —
blow past that ceiling entirely and are a different pricing conversation.

This means a flat KES 200 platform fee makes sense at the casual end (it's
proportionate, easy to explain, invisible next to a 2,000-3,000 job) but
is likely under-charging on the rare large booking where 200 is invisible
next to 15,000+. **Open question, not yet decided:** stays flat forever,
or becomes a small percentage above some threshold once there's enough
real booking data to pick a sane cutoff? Don't guess at the number now —
Phase 0 in `EXECUTION.md` is partly about finding it for real.

## Build phases

See `EXECUTION.md` for the actual phased build-out plan — short version:
run bookings by hand first to learn real pricing/timing/radius, then
automate the customer-facing intake flow, then automate chef dispatch
once the manual-phase data says the automated version's assumptions
(timeout windows, radius, how extras get negotiated) are actually right.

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
