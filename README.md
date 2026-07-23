# Sleepy Hollow — Plug & Play (Team Onboarding)

This branch has no code — it's the "how do I get set up" guide for anyone
on the team who wants to pick up a project from this repo. Read the root
`README.md` on `main` first for the repo's overall convention (branch =
project); this branch is just the practical follow-up: exact commands,
copy-pasteable.

**What "vibe coding" means here, concretely:** you don't hand-write most of
the implementation. You point an AI coding assistant at `vision.md` (the
why) and the scaffolded stub files (the how, already structured, full of
`// TODO` comments describing what each piece should do), and you direct
it to fill things in one piece at a time — then you read what it wrote,
test it, and commit. You're still the one deciding what's right; the
assistant is doing the typing.

---

## 0. Before you start

You'll need:
- **git** (`git --version` to check — if missing: `sudo apt install git`)
- **Node.js 22+** and **pnpm** (`npm install -g pnpm` if you have Node but not pnpm)
- **Docker** (`sudo apt install docker.io docker-compose-v2` if missing) —
  for running local Postgres/Redis without needing your own cloud accounts
- One AI coding tool of your choice — see the scenarios in section 4.
  You don't need all of them, pick whichever fits how you like to work.

---

## 1. Clone the repo

The repo is public: **https://github.com/Thiani-dk/sleepy-hollow**

You have two options depending on what you're doing.

### Option A — clone everything (recommended if you're not sure yet)

```bash
git clone https://github.com/Thiani-dk/sleepy-hollow.git
cd sleepy-hollow
git branch -a
```

`git branch -a` shows every branch that exists (each one a separate
project — see the table in the root `README.md`). Switch into the one
you're working on:

```bash
git checkout m-pishi
```

### Option B — clone just the one branch you need

Faster, and keeps your local copy focused on only the project you're
touching. Use this once you know exactly which branch you want:

```bash
git clone -b m-pishi --single-branch https://github.com/Thiani-dk/sleepy-hollow.git m-pishi
cd m-pishi
```

If you later decide you need another branch too, from inside that same folder:

```bash
git remote set-branches --add origin nare
git fetch origin nare
git checkout nare
```

---

## 2. Read before you code

In this order, every time you sit down to work on a branch:

1. **`vision.md`** — the actual product brief. What this is, why it's
   built the way it's built, what's explicitly out of scope, and the open
   questions that haven't been settled yet.
2. **`BRANCH_README.md`** — how to actually run this specific project
   locally (commands, env vars, what order to start things in).
3. The specific file(s) you're about to touch — read the comments at the
   top of the file, they usually lay out the intended step sequence.

Skipping straight to writing code without reading `vision.md` is the
single easiest way to build the wrong thing efficiently.

---

## 3. Install & run locally

From inside the branch folder:

```bash
cp .env.example .env
docker compose up -d       # starts local Postgres (+PostGIS on nare) and Redis
pnpm install
pnpm dev                   # tsx watch src/index.ts
```

First run on WhatsApp/Baileys mode will print a QR code in your terminal —
scan it with a WhatsApp number set aside for testing, not your personal
number.

---

## 4. Connect your vibe-coding tool

Whatever tool you use, the pattern is the same: give it `vision.md` +
the target file's TODOs as context, ask for one focused piece of work at
a time, review what comes back, test it, commit. Don't ask for "implement
the whole project" in one shot — the scaffold is deliberately broken into
small pieces so you (and your AI tool) can reason about one at a time.

### Scenario A — Claude Code (closest to how this scaffold itself was built)

Claude Code works directly inside your project folder — it can read
files, edit them, and run commands itself, so this is the most direct
translation of "here's a folder, go."

```bash
cd sleepy-hollow          # wherever you cloned it
git checkout m-pishi        # or nare, or whichever branch
claude                      # launches Claude Code in this folder
```

A good opening prompt once it's running:

> Read vision.md and BRANCH_README.md, then open
> src/channels/whatsapp/baileys.adapter.ts. Implement the connect()
> method, following the TODO comments. Don't touch any other file yet.

Let it finish, read the diff, run `pnpm dev` to sanity-check it actually
starts, then commit before asking for the next piece.

### Scenario B — Cursor (or another AI-integrated IDE)

Open the cloned folder directly in Cursor (`File > Open Folder`, point it
at the branch folder). Use its context-attachment feature (in Cursor,
`@files`) to explicitly attach `vision.md` and the target file to your
prompt — don't rely on it guessing which files matter. Same prompt style
as Scenario A works here too.

### Scenario C — claude.ai web or mobile chat (no direct file access) — how this repo itself got scaffolded

This is slower per-file since there's a copy-paste step, but it needs
zero install and works from a phone. It's exactly the workflow used to
build this repo in the first place.

1. Open a new chat at [claude.ai](https://claude.ai)
2. Upload or paste in `vision.md`, plus the specific stub file you want
   worked on (copy its current contents in)
3. Ask directly, e.g.: *"Here's vision.md and the current
   baileys.adapter.ts. Implement the connect() method following the TODO
   comments. Give me the complete updated file."*
4. Copy the returned code into the real file in your project, in whatever
   editor you're using
5. Run it locally (`pnpm dev`), confirm it does what you expected, then commit

If you want Claude to scaffold something bigger from scratch (a new file,
a new flow, a whole new branch like this repo started as), describe what
you're building the same way the original `m-pishi`/`nare` conversation
did: what it's for, who it's for, the two-sided flow if there is one, and
what's explicitly out of scope. Ask it to interview you with clarifying
questions first if the idea isn't fully formed yet — that's usually a
better result than dumping a vague idea and hoping.

---

## 5. Commit & push conventions

- Work on your assigned branch. `main` stays essentially empty by
  convention (see root `README.md`) — don't merge project branches into it.
- Small, focused commits over one giant one — makes it much easier for
  someone else (including future-you) to see what changed and why.
- Before you close your laptop or end a tool session: `git status` to
  check nothing's uncommitted, then `git push`. Work sitting only in an AI
  tool's session or your local machine isn't backed up anywhere.

---

## 6. Getting unstuck

- Re-read `vision.md` — most "wait, what's this supposed to do" questions
  are already answered there.
- Look for `// TODO` comments in the file you're working on — they were
  written specifically to describe the intended implementation, not just
  flag "unfinished."
- If `vision.md` genuinely doesn't cover it, that's a real open question —
  add it to the "Open questions" section rather than silently guessing at
  scope, and flag it to the team.
