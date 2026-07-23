# Sleepy Hollow

A workshop repo for headless projects — no app, no UI, just a conversational
front door (usually WhatsApp) wired into real backend logic. Named after the
idea that these things run quietly in the background, doing work without a
face.

## Convention

Each branch is a self-contained, independently deployable headless project.
`main` stays empty except for this file — it's not meant to be merged into.
Think of the branches less like feature work and more like siblings sharing
a garage.

| Branch    | Project | One-liner |
|-----------|---------|-----------|
| `m-pishi` | m-pishi  | WhatsApp-native chef-for-hire booking & dispatch |
| `nare`    | chaji   | WhatsApp-native EV/boda-boda charging & swap station finder |

Branch name and project name are allowed to diverge (git naming
constraints/preferences vs. the actual product name) — the `package.json`,
folder contents, and `vision.md` on each branch use the project name;
only the git branch label itself differs.

Each branch has its own `vision.md` (the why), `README.md` (the how-to-run),
and a standalone `package.json` — no shared monorepo tooling, on purpose,
so each project can live or die on its own.

## Shared philosophy across branches

- **Cost-conscious by default.** Free tiers and open-source first (Supabase,
  Upstash, Baileys) — nothing here should require a credit card to prototype.
- **Channel-agnostic core.** The conversational engine never talks to
  WhatsApp/Telegram/etc directly — it talks to a `ChannelAdapter` interface.
  Swapping or adding a chat platform should never touch business logic.
- **Headless first.** No dashboards, no apps. If a human needs to see
  something, it's a WhatsApp message or (later, if ever) a tiny internal
  admin flow — not a product surface.
