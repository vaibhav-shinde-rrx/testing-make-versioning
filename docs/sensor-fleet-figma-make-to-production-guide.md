# Sensor Fleet: Figma Make → Git Tags → Production (Validation Guide)

This document is the **single end-to-end guide** for proving the workflow **manually first**: no `/make.delta`, no custom Cursor commands, no automation you cannot inspect line by line. Once this loop works reliably for you, layering SpecKit commands and scripts is optional polish—not a prerequisite for truth.

---

## 1. What problem this validates

| Role | Reality |
|------|--------|
| **PO (Figma Make)** | Ships runnable React + TypeScript + Tailwind on a single evolving branch (conceptually `main`). There is no durable “V1” inside Make once V2 overwrites it. |
| **Dev (this repo)** | Production code lives in `frontend/` and `backend/` with tests, routing, OpenAPI client, accessibility, and structure that Figma Make will not match. |
| **Gap** | You need an **external, immutable memory** of each Make milestone so you can always answer: *what changed, what is new, what did we already port, and what might conflict with production?* |

**Hypothesis to validate:** If every PO milestone is frozen as a **Git tag** on a **reference-only** copy of the Make source, then `git diff tagA..tagB` plus a small **bridge file** (`speckit-map.json` or a spreadsheet for week one) is enough to drive production work **without** re-querying Figma MCP for history.

---

## 2. How your reference screenshots map to “Sensor Fleet”

Your images show the **Full Stack FastAPI Template** patterns you want to echo—not copy literally. Reuse the same **information architecture** and **component grammar** (sidebar shell, page header + subtitle, primary action button, data table or card grid, row actions, pagination, theme toggle, split login).

| Reference pattern (from your screenshots) | Sensor Fleet equivalent |
|--------------------------------------------|-------------------------|
| Split **login** (brand left, form right) | Login for “Sensor Fleet” (mock auth is fine in V1) |
| **Sidebar**: Dashboard, Items, Admin | **Map** (placeholder), **Sensor Fleet** (devices), **Alerts** (placeholder or empty state in V1) |
| **Items** table: ID, title, description + “Add Item” | **Devices** table or card list: name, location, type/group, status, battery, signal, last seen + **Add Device** (mock) |
| **Users** admin: role badges, status dot, “You”, pagination | Same **table density** for devices: type badge, online/offline/warning dot, optional “This device” row marker |
| **Dark / light** appearance | Same: use template theme approach so production and Make both speak “one product” |

**V1 vs V2 (only two Make versions for the first validation):**

- **Make V1** proves: shell + list + detail + fake data wiring (no charts).
- **Make V2** deliberately **mutates** the same component that V1 used for each device row/card (adds mini chart + alert strip). That is what forces a real “drift” story when you port V1 to production and later compare to `make-v2`.

---

## 3. Repository layout (recommended for this template)

You can use **either** a sibling repo **or** a folder inside this monorepo. For a first validation, a folder keeps everything cloneable once.

**Option A — Inside this repo (simplest for demos):**

```text
full-stack-fastapi-template/
  backend/                 # FastAPI (source of truth for APIs you keep)
  frontend/                # Production UI (source of truth for shipping)
  reference/
    figma-make-source/     # ONLY exported Make code; tags apply here
      src/
      design-constitution.md   # paste of Figma Make “Project Instructions” + notes
```

**Option B — Two remotes, one checkout (advanced):** `reference/figma-make-source` is its own Git repo with its own remote; production stays this template. Same workflow, clearer boundaries.

**Rule:** Nothing under `reference/figma-make-source/` is imported by `frontend/` at build time. It is **read-only reference** for humans and for `git diff`.

### 3.1 Figma Make order: UI first, GitHub second, automation third

| Step | What exists | What you can do |
|------|-------------|-----------------|
| **1** | Figma Make project only—**no GitHub repo yet** | Paste **Project Instructions** (Section 4). Use **Section 6 prompts** to generate V1 UI. Everything lives inside Make until you choose to connect Git. |
| **2** | Make offers **Connect / Push to GitHub** | Create an **empty** GitHub repo (e.g. `sensor-fleet-make-source`). Let Make push **initial `main`**—that is your first real commit. **No GitHub Actions until this repo exists and has at least one push.** |
| **3** | Repo on GitHub with Make’s code on `main` | Add `.github/workflows/…` in that same repo (browser or clone). Next push (or “Run workflow”) can create tags. |
| **4** | Tags like `make-v1`, `make-v2` | Your **production** repo (this template) treats that tag as **read-only source of truth** for “what Make looked like at milestone N” (Section 8.3). |

**Takeaway:** Automation does not run “inside Figma Make.” It runs in **GitHub** when **commits** land on a branch this repo has workflows for. The first milestone is always: **UI in Make → first push → then** wire tagging + your local sync habit.

---

## 4. Figma Make “Project Instructions” (paste into Make)

Paste this into **Figma Make → Project Instructions** (adjust token colors if your brand differs):

```text
STACK: React 18+ with TypeScript, Vite, Tailwind CSS, shadcn-style UI patterns.

COMPONENT RULES:
- Functional components only.
- Named exports for components (default export only for the Vite root route file if required by the tool).
- Props: explicit TypeScript interface/type above the component.
- No inline style objects; Tailwind classes only (no arbitrary hex colors—use Tailwind palette).
- One main component per file; PascalCase file names.

FOLDER STRUCTURE (keep paths stable across versions):
- src/app/components/     UI building blocks (DeviceCard, AppShell, etc.)
- src/app/                App.tsx, any local mock store, shared types

NAMING:
- Handlers: handleThingClick, handleSubmit
- Hooks: useThing
- Types: PascalCase, no I-prefix

DEVICES DOMAIN LANGUAGE:
- “Device” not “Item”; “Sensor Fleet” as product name.

DO NOT:
- Add a real backend, database, or secrets.
- Use `any`.
- Put production-only concerns here (Playwright, OpenAPI client, i18n pipeline).

OUTPUT QUALITY:
- Enough mock data to scroll the list (≥12 devices).
- Loading and empty states may be simple but must exist as components or clear branches.
```

**Companion file:** In `reference/figma-make-source/design-constitution.md`, keep:

1. The exact text you pasted into Make (so devs know what rules the PO believed were active).
2. A short “Known gaps” list (tests, ARIA depth, error boundaries, workers)—what production will add later.

---

## 5. Exact screens to build in Figma Make (V1 and V2)

### 5.1 Make V1 — “Fleet shell + devices + drawer”

Build these **routes/views** as working UI (mock data in memory is fine):

1. **Login**  
   - Same structure as your reference: split layout, product name **Sensor Fleet**, email + password, primary button, link to “sign up” can go nowhere with a `TODO` comment.

2. **App shell after login**  
   - Top bar or sidebar (match your reference preference): logo + **Sensor Fleet**.  
   - Nav items: **Map** (disabled or “Coming soon” badge), **Devices** (active), **Alerts** (disabled or empty route).  
   - **Appearance** control if the tool supports it; otherwise a simple light/dark class toggle on `document.documentElement`.

3. **Devices page (primary)**  
   - Title: **Devices**; subtitle: *Monitor sensors and connectivity across the fleet.*  
   - Primary button: **+ Add Device** (can append a mock row only).  
   - **Main list:** card grid **or** table—pick one and **stick to it for V1 and V2** so diffs are meaningful. Recommended: **cards** for readability of battery + signal.  
   - Each card shows at minimum: **name**, **location**, **device type** (badge), **status** (online / offline / warning with colored dot), **battery %**, **signal strength** (text or simple bar), **last seen** (relative string is fine).  
   - **Row/card actions:** kebab or “…” menu with stub actions (`View`, `Mute alerts`).

4. **Device detail drawer**  
   - Clicking a card opens a **right-hand drawer** (not a full page) with extended fields: firmware version, serial, thresholds (static text), notes.  
   - Close button and click-outside close if trivially available.

**V1 acceptance criteria (human checklist):**

- [ ] You can click through Login → Devices without console errors.  
- [ ] List renders ≥12 devices from mock data.  
- [ ] Drawer opens for arbitrary device and shows distinct device name.  
- [ ] File tree is stable under `src/app/components/` and `src/app/`.

---

### 5.2 Make V2 — “Same screens, intentionally evolved”

Keep all V1 routes. **Change behavior and layout in ways that touch existing files**—that is the point.

1. **Global alert banner**  
   - If any device has status `warning` or `offline`, show a dismissible banner at the top of the shell: *“N devices need attention.”*

2. **Device card (same file as V1)**  
   - Add a **mini sparkline** for “last 10 readings” (mock arrays per device).  
   - Slightly adjust layout (e.g., two-column header within the card) so the diff is not a one-liner.

3. **Drawer (same file as V1)**  
   - Add a **simple time-series chart** for “last 24h” using mock series (SVG, canvas, or a tiny dependency—your choice, but prefer what Make generates cleanly).  
   - Add a tab or toggle: **Overview | Telemetry** if low effort.

**V2 acceptance criteria:**

- [ ] `DeviceCard` (or equivalent) file **changed** vs V1 tag—not only new files.  
- [ ] New files are allowed (`Sparkline.tsx`, `AlertBanner.tsx`) but the **story** is the modified existing component.  
- [ ] Banner and chart visible without manual URL hacks.

---

## 6. Prompt snippets you can give Figma Make (per milestone)

Use **6.1 before** GitHub is connected (no “repo” wording). Use **6.2** when the same Make project already contains V1.

### 6.1 Session start (V1)

```text
Build V1 of the Sensor Fleet dashboard following Project Instructions.

Screens: split Login; post-login shell with nav Map/Devices/Alerts; Devices page with +Add Device; card-based device list with status dot, battery, signal, last seen; right drawer for device details.

Use in-memory mock data for 16 devices with mixed statuses. No backend.

Keep components under src/app/components with PascalCase files. Export named components.

When you are done, list every file path you created or changed under src/.
```

### 6.2 Session continuation (V2)

```text
This is V2 on top of the existing Sensor Fleet V1 in this project.

Add: (1) global alert banner when any device is offline or warning; (2) mini sparkline of last 10 readings on each device card—modify the existing card component file; (3) in the drawer, add a 24h telemetry chart—modify the existing drawer file.

Keep routes the same. Prefer minimal new files; new helpers only if needed.

When you are done, summarize which existing files were edited vs which files were added.
```

---

## 7. Snapshot workflow (manual, the real source of truth)

If Make is **already** connected to GitHub, use a **clone of that repo** as `reference/figma-make-source` and `git pull` before tagging—no zip export needed.

**When the PO says “V1 is ready”:**

1. Ensure disk matches what you want frozen: either **export/copy** into `reference/figma-make-source/`, **or** `git pull` in your clone after Make pushed.  
2. Update `design-constitution.md` if instructions changed.  
3. In that repo (its own Git root):

```bash
git add src design-constitution.md
git commit -m "snapshot: make-v1 — devices shell, list, drawer"
git tag make-v1
git push origin main
git push origin make-v1
```

**When V2 is ready:** repeat with `make-v2`.

**Golden rule:** Tags are **immutable bookmarks**. If you tagged wrong, create `make-v2a` or `make-v2-fix`; do not move tags if others may have pulled them.

---

## 8. GitHub automation + “latest tag” as source of truth (short setup)

**Reality check:** Figma Make builds the UI **before** any repository exists. You only get commits (and therefore CI triggers) **after** Make is connected to GitHub and something is pushed. There is nothing to automate until that repo exists.

### 8.1 Minimal sequence

1. **Make V1 in Figma Make** (Section 6.1)—no GitHub required.  
2. **Create empty GitHub repo** (e.g. `your-org/sensor-fleet-make-source`).  
3. **Connect Make → push to `main`**—first commit is now on GitHub.  
4. **Add workflow file** below to that **Make** repo (clone repo locally or use GitHub web editor), commit to `main`, push.  
5. **Milestone discipline:** When V1 is frozen, either **tag manually** (`git tag make-v1 && git push origin make-v1`) or run **Actions → Tag Make snapshot →** enter `make-v1`. Repeat for `make-v2` after Make pushes V2.

### 8.2 Recommended automation: tag when *you* say so (not on every save)

Tagging **every** Make autosave would spam tags. Prefer **one tag per agreed milestone**.

**Option A — Manual tag (simplest, always valid):** After Make pushes, locally: `git pull`, then `git tag make-v2` and `git push origin make-v2`.

**Option B — GitHub Action button:** Put this file in the **Make source repo** at `.github/workflows/tag-make-snapshot.yml`:

```yaml
name: Tag Make snapshot
on:
  workflow_dispatch:
    inputs:
      tag:
        description: "Tag name, e.g. make-v2"
        required: true
jobs:
  tag:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Create annotated tag at HEAD
        run: |
          git config user.name "github-actions"
          git config user.email "github-actions@github.com"
          git tag -a "${{ github.event.inputs.tag }}" -m "snapshot: ${{ github.event.inputs.tag }}"
          git push origin "${{ github.event.inputs.tag }}"
```

**Option C — Tag on push to `main`:** Only if you accept one tag per push or add logic (e.g. tag only if commit message contains `[snapshot]`). Treat as phase two.

### 8.3 Production repo: get latest Make tag and diff (no custom “install” CLI)

Your **production** codebase (`frontend/`, `backend/`) stays separate. “Install latest reference” means: **update the clone or copy of the Make repo** you keep for comparison (Section 3), then **diff**.

**One-time:** Clone the Make repo next to this project (or into `reference/figma-make-source` as its own git root):

```bash
git clone https://github.com/your-org/sensor-fleet-make-source.git reference/figma-make-source
cd reference/figma-make-source
git fetch --tags
```

**Each time you want a specific tagged Make snapshot as truth:**

```bash
cd reference/figma-make-source
git fetch origin --tags
git tag -l "make-*"     # see milestones
git checkout make-v2    # use the tag the PO and dev agreed on (not always “latest”)
```

**See what changed between milestones (reference only):**

```bash
git diff make-v1..make-v2 --stat -- src/
git diff make-v1..make-v2 -- src/
```

**Compare Make file to what you already built in production** (example paths—adjust to your tree):

```bash
# From repo root, if you keep a ported file in frontend:
git diff make-v1..make-v2 -- src/app/components/DeviceCard.tsx
# Then open frontend/src/.../DeviceCard.tsx beside it and reconcile by hand.
```

There is no magic “install” into `frontend/` without merge decisions—that **is** the ad-hoc porting step you described. Tags + `git diff` only guarantee **reliable inputs** for that work.

---

## 9. Manual “make delta” in Git (what you run before coding)

From `reference/figma-make-source/`:

```bash
git diff make-v1..make-v2 --stat -- src/
git diff make-v1..make-v2 -- src/
```

**Classification table (paper or Markdown):** for each path:

| Git result | Meaning for production |
|------------|----------------------|
| Added in diff | New UI to implement in `frontend/` (new components/routes). |
| Deleted in diff | Candidate removal in production **only** if you had ported it; otherwise ignore. |
| Modified in diff + you already ported that file in prod | **Drift**—plan a careful merge (conceptually 3-way: common ancestor in `make-v1`, PO in `make-v2`, yours in `frontend/`). |
| Modified only in `frontend/` | Production-only evolution—expected. |

Write the result as `forge/make-delta-manual.md` in the production repo if you want a paper trail—still no custom tooling required.

---

## 10. Minimal `speckit-map.json` (manual phase)

Place in **production repo root** (or `frontend/` if you prefer colocation—pick one and never split):

```json
{
  "current_make_tag": "make-v2",
  "entries": [
    {
      "make_file": "src/app/components/DeviceCard.tsx",
      "introduced_in_tag": "make-v1",
      "status": "PORTED",
      "production_files": ["frontend/src/components/SensorFleet/DeviceCard.tsx"],
      "checksum_when_ported": "MANUAL_SHA256_SHORT"
    }
  ]
}
```

For the first two weeks, `checksum_when_ported` can be a short hash you compute with:

- **Git:** `git show make-v1:src/app/components/DeviceCard.tsx | sha256sum` (then truncate), or  
- **PowerShell:** `Get-FileHash` on the exported file at port time.

When `make-v2` changes the same Make file, recompute from `make-v2` and compare—mismatch implies drift.

Statuses you actually need in manual phase: `UNPORTED`, `PORTED`, `PORTED_MODIFIED`, `DRIFT_ALERT`. Defer the rest until the loop is boring.

---

## 11. Production integration order (this template)

**Goal:** prove you can port **one vertical slice** from reference to `frontend/` using the same UX grammar as existing template pages (TanStack Router, existing UI primitives).

Suggested order:

1. **Backend mock endpoints** in `backend/` (optional for V1 if Make is mock-only; valuable for proving OpenAPI generation):  
   - `GET /api/devices`, `GET /api/devices/{id}`, `GET /api/devices/{id}/readings`, `GET /api/alerts`, `GET /api/fleet/summary` as described in your architecture note.  
2. Regenerate OpenAPI client for `frontend` (`npm run generate-client` or project equivalent).  
3. **New routes** under `frontend/src/routes/` for `/login`, `/devices`, etc., following existing layout patterns (`src/components/Common/...`, `src/components/ui/...`).  
4. **Port UI** by rewriting—not copying imports—reference components into feature folders you own, e.g. `frontend/src/components/SensorFleet/`.

**Important:** Treat `reference/figma-make-source` like a **design comp that happens to compile**. Production owns routing, data fetching, and tests.

---

## 12. Definition of done for “is this possible and consistent?”

You can stop the experiment and declare success when all are true:

1. `make-v1` and `make-v2` tags exist and are **reproducible** on another machine (`git fetch --tags`).  
2. `git diff make-v1..make-v2 --stat` matches your intuitive “what V2 added.”  
3. You ported **one** shared component from V1, then V2’s diff **clearly** flags that same Make file as changed—**you predicted that before running the diff**.  
4. You integrated at least **one** endpoint-backed list in `frontend/` without breaking existing template flows.  
5. You have a short written note (even bullet points) of what was painful—**that list becomes the backlog** for `/make.delta` automation later.

---

## 13. What this guide intentionally does **not** do yet

- No Cursor slash-commands, no MCP in CI, no merge bots.  
- No requirement that Figma Make stays online for old milestones—**Git tags** hold the milestones.  
- No mandate that auto-tagging exists; **human tags are enough** to validate the core thesis.

---

## 14. Appendix — Mapping to your saved reference images

Use the template screenshots as **layout contracts**, not as branding to copy:

- **Login split screen** → Sensor Fleet branding + same form density.  
- **Items table page** → Devices list page with columns if you choose table mode in Make.  
- **Users table with badges and pagination** → Devices table with type + status badges and pagination if you switch from cards for V2+.

If Make struggles with tables first, **cards in V1 → richer cards in V2** is the most reliable path to force a **real file-level diff** on the same component.

---

*End of guide. When this manual loop feels boring, reintroduce automation: scripted checksums, `forge/make-delta.md` generation, CI drift checks, then SpecKit command wrappers.*
