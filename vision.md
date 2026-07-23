# chaji — vision

*("chaji" = Swahili slang for "charge" — working name, easy to change.
Lives on the `nare` git branch in Sleepy Hollow — "nare" (Swahili for
"flame/spark") was picked as the branch label; rename either one freely,
they're independent.)*

## What this is

A WhatsApp-native way for electric boda boda drivers to find the nearest
place to swap or charge their battery. No app, no map to scroll through —
a driver mentions where they are or where they're headed, and gets back
the nearest known stations.

Two layers of coverage:

1. **Arc Ride's swap network** — their stations across Nairobi where a
   boda driver swaps a depleted battery for a charged one on the spot,
   for a fee. This is the fastest, most reliable data source since it's
   one company's infrastructure.
2. **Everything else** — any other EV charging point in the country,
   for the wider (and growing) EV vehicle base, not just Arc Ride's fleet.

## The conversational flow

A driver messages chaji. Two natural entry points, both should resolve to
the same underlying "find nearest stations" query:

- **"I'm around Kasarani"** — driver names an area they already know,
  chaji returns the nearest stations to that area with directions.
- **"I'm heading out to Machakos, don't know it"** — driver names
  unfamiliar territory, chaji does the same lookup for the *destination*
  instead of current location, so they know before they arrive whether
  there's anywhere to swap/charge nearby.

This only needs geocoding an area name to a lat/lng, then a nearest-N
query against the stations table. No LLM needed for the matching itself;
free text parsing of "which area did they mean" is the only fuzzy part
(and can start as a simple lookup against a fixed list of known
Nairobi/Kenya area names before anything smarter is needed).

## Data sourcing — the actual hard part

This is the real question, more than the conversational layer: **how do
stations get into the system, accurately, without you personally visiting
every single one in the country?**

A pluggable, three-tier approach:

1. **Arc Ride stations** — either scraped/sourced from their own public
   station map if one exists, or seeded manually since their network is
   comparatively small and stable. Highest trust tier, mark as
   `source: "arc_ride"` in the schema.
2. **Google Places / Maps bootstrap** — Google's Places API (specifically
   the "New" Places API's Nearby Search / Text Search, filtered to the
   `electric_vehicle_charging_station` place type) can pull in
   Google-indexed charging infrastructure across the whole country in one
   pass. This gets broad coverage fast, but the data quality varies —
   see note below. Mark these `source: "google_places", verified: false`
   until someone confirms them.
3. **Manual / cinematic verification** — for stations that matter (high
   traffic areas, or ones flagged as wrong/missing), go in person, take a
   real photo, and mark `verified: true, source: "manual"`. This doesn't
   need to happen for every station on day one — it's the long tail
   activity that improves trust over time, not a launch blocker.

A fourth tier worth scaffolding for even if unused at launch: **driver
self-reports** through the chat flow itself ("there's a swap point near
me that's not listed") — cheapest way to catch what Google misses,
especially informal/small operators who'd never show up on Maps at all.

### On your Google Maps labeling question

Worth answering directly since it shapes the trust model: Google Maps
listings are largely **owner/business-submitted** (via Google Business
Profile) plus crowd-edited by other users, not independently verified by
Google in most cases. That's exactly why "how accurately is X labelled on
Maps" varies so much — a well-run business claims and maintains its
listing, an informal charging point run out of someone's compound
probably never gets claimed at all, and sometimes categories/hours drift
out of date because nobody's incentivized to update them. Practically,
this means: treat Google Places as a fast way to get *candidates*, not
ground truth. The `verified` flag in the data model exists specifically
to keep that distinction visible instead of quietly trusting everything
that comes back from the API.

## Non-goals (for now)

- No live "how many batteries/chargers available right now" — that needs
  a data feed from the stations themselves (or Arc Ride's API, if one
  exists), which is a later problem, not a launch requirement.
- No app/map UI — text directions + area name is enough for v1.
- No coverage guarantee outside Nairobi at launch — the Google Places
  bootstrap will surface what exists nationally, but active
  verification work will naturally start where the drivers are.

## Open questions to settle before writing real logic

- Does Arc Ride publish anything (API, public map, partner program) worth
  checking before assuming manual seeding is the only option for their data?
- What's "nearest" actually mean for a boda driver — straight-line
  distance, or road distance/time (which matters much more in practice
  and needs a routing API, not just PostGIS math)?
- How should conflicting/duplicate entries between Google Places and
  manual entries get reconciled — dedupe by proximity + name similarity?
