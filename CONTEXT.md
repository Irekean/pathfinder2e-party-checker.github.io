# CONTEXT: PF2e Party Effectiveness Calculator

## Project Overview

This is a small static website that calculates and visualizes the **combat effectiveness of a Pathfinder 2nd Edition party**. It works by aggregating numerical scores from each party member's class, subclass, attributes, and spell tradition, then displaying the party's total coverage across a set of combat and utility metrics.

The site runs entirely client-side (no server, no build step) and is designed to be hosted on GitHub Pages.

---

## File Structure

```
PF2e party balancing website/
├── index.html       # Single-page UI: header, dashboard, party feats, member cards
├── app.js           # Application logic: state, rendering, computation
├── data.js          # Static data: classes, traditions, attribute bonuses, feats, metric groups
├── styles.css       # Dark-themed responsive UI styles
├── guide.html       # (Ignored) Detailed guide page — out of scope for development
└── LICENSE          # Project license
```

---

## Architecture

### Data Layer (`data.js`)

All game data is stored as **plain JavaScript objects** exported as ES modules. No database or API calls.

Key data structures:

- **`METRIC_GROUPS`** — Array of category objects (Offense, Defense, Out of Combat, Special), each containing named metrics with `key` and `label`. Metrics include things like `burstDamage`, `sustainDpr`, `targetAC`, `combatHeal`, `utilitySpell`, etc.
- **`TRADITIONS`** — Spell traditions (Arcane, Divine, Occult, Primal) with per-tradition metric scores.
- **`ATTRIBUTE_BONUSES`** — Six ability scores (STR, DEX, CON, INT, WIS, CHA), each mapping to a set of metric bonuses. Primary attribute = 100% of bonuses; Secondary = 60%.
- **`PARTY_FEATS`** — Toggleable feats that apply flat bonuses to metrics when checked (e.g., "Battle Medicine" adds to combat healing and stabilization).
- **`CLASSES`** — Class definitions with:
  - `label` — Display name
  - `subclasses` — Object mapping subclass names to metric bonuses (or `null`)
  - `primaryOptions` / `secondaryOptions` — Allowed attribute choices
  - `extraSelects` — Class-specific choices (stances, fonts, theses) with options and metric bonuses
  - `fixedTradition` — If present, the spell tradition is locked (e.g., Cleric = Divine)
  - `base` — Base metric scores for the class

### Application Logic (`app.js`)

#### State

```js
const state = {
  nextId: 1,
  members: [],           // Array of member objects
  activeFeats: {}        // featId -> count (number), NOT a Set
};
```

> **Important:** `activeFeats` is a plain object mapping feat IDs to integer counts (not a Set). This allows multiple copies of the same party feat (up to party size).

#### Member Object

Each party member has:
```js
{
  id: number,
  classKey: string,        // Key into CLASSES
  subclass: string,        // Subclass name (or "")
  primaryAttr: string,     // e.g. "STR"
  secondaryAttr: string,   // e.g. "CON"
  extras: { key: value }   // Class-specific selections
}
```

#### Computation Flow

1. **`computeMemberProfile(member)`** — Calculates individual scores for a party member by summing:
   - Class base scores
   - Tradition scores (if any)
   - Subclass scores (if any)
   - Extra select scores (stances, fonts, etc.)
   - Primary attribute bonuses (100%) + Secondary attribute bonuses (60%)
   - Final scores are clamped to [0, 100].

2. **`computePartyTotals()`** — Aggregates scores across all members per metric group with **dual-mode scaling** (`peak` or `sum`):

   - **Empty party guard**: Returns `{}` if `partySize === 0` (avoids division-by-zero on PFS scaling factor).
   
   - **Mode detection**: Each metric in `data.js` has a `mode` property — `"sum"` (default: `"peak"`). The PFS scaling factor is `scale = 5 / partySize` (4-party = 1.25×, 2-party = 2.5×, 5-party = 1.0×).
   
   - **Sum mode** (`mode: "sum"`):
     - Aggregates **all** party members' raw scores for the metric into `rawSum`.
     - Applies PFS scaling: `total = rawSum`.
     - High contributors: members scoring **≥ 30** (unscaled individual contribution).
     - Party feat bonuses are **scaled** by party factor: `feat.bonus × scale`.
     - Metrics using sum mode: `burstDamage`, `sustainDpr`, `singleTarget`, `multiTarget` (all combat output metrics that scale additively with party size).
   
   - **Peak mode** (`mode` not set or `"peak"`):
     - Takes the **highest** individual score as the base party total.
     - Applies a **75% overlap penalty** on additional contributors whose score exceeds `overlapCutoff - 5`.
     - High contributors: members scoring **≥ overlapCutoff** for that metric (e.g., `sustainDpr ≥ 88`, `targetAC ≥ 50`, default `≥ 60`).
     - Party feat bonuses are **flat** additions: `total += feat.bonus`.
     - All other metrics use peak mode by default.
   
   - **`OVERLAP_THRESHOLDS`** defines per-metric cutoffs; metrics with `sustainDpr` (88) and `targetAC` (50) are particularly sensitive to niche overlap. Default threshold: **60**.

3. **`renderDashboard()`** — Renders the stats dashboard from computed party totals:
   - Groups metrics by category.
   - Highlights **overload** (>120% → red "Overlap!" badge), **regardless of contributor count**.
   - Tooltip differentiates between:
     - **"Niche overlap"**: ≥2 distinct contributors → suggests diversifying roles.
     - **"Heavy stacking"**: single source → suggests spreading bonuses across different metrics.
   - Highlights **low coverage** (<50% → red "Too low!" badge).
   - Highlights **strong coverage** (≥85% → green).

#### Rendering

- Member cards are created from an HTML `<template>` and dynamically added/removed.
- Class, subclass, attribute, and extra-select dropdowns are populated from `data.js`.
- Changing any selection triggers `renderDashboard()`.
- A default 4-member party (Fighter, Cleric, Rogue, Wizard) is loaded on startup.

### Styling (`styles.css`)

- Dark theme with CSS custom properties.
- Responsive grid layout for the dashboard and party grid.
- Animated stat bars with color-coded states (green = strong, red = overload/low, purple = default).
- Collapsible extra-select drawer using `grid-template-rows` animation.
- Respects `prefers-reduced-motion`.

---

## Current State (Development Notes)

- **Not all classes are implemented.** Currently: Fighter, Cleric, Rogue, Wizard.
- **Balance is not yet finalized.** Metric values and overlap thresholds are working assumptions and will be refined.
- **`guide.html` exists but is out of scope.** It contains detailed PF2e rules explanation and should be ignored for development purposes.
- **No build step.** Vanilla JS (ES modules), no framework, no bundler.
- **Numeric feat inputs** (`<input type="number">` inside `.feat-item`) show **native browser spin buttons (arrow keys)** — the CSS rules hiding them (`::-webkit-inner-spin-button`, `::-webkit-outer-spin-button`, `-moz-appearance: textfield`) were intentionally removed. Users can both type values and use the arrows.
- **`clampFeatCounts()`** is a single function (defined once) in `app.js`. It clamps `state.activeFeats[featId]` to `[0, partySize]` and syncs the DOM inputs to prevent unclamped values on first render or when party size changes. Always called after adding/removing members and at initial load.
- **`.feat-item input[type="number"]`** CSS rule in `styles.css` is a single, complete block (no duplicate rules). Includes width, center alignment, dark background, border, padding, and `font: inherit` for consistent sizing.

---

## Recent Changes

### Overlap Threshold Fix (2026-12-04)

**Problem:** The previous overlap detection logic required `value > 125%` **and** `contributors.length >= 2`. This meant that identical party members (e.g., 4× Ward Medic) whose individual scores were below the per-member cutoff were never flagged as overloading, even when their cumulative total reached 300%+.

**Fix:**
- Changed threshold from `>125 && contributors.length >= 2` to `>120` (unconditional).
- Added differentiated tooltips:
  - **≥2 contributors**: "Niche overlap" — suggests diversifying roles.
  - **Single source**: "Heavy stacking" — suggests spreading bonuses across metrics.
- Updated tooltip text in `renderDashboard()` (`app.js` lines 174–193).

**Before:**
```js
const isOverload = value > 125 && contributors.length >= 2;
tooltipText = `Niche overlap (${contributors.join(", ")}). ...`;
```

**After:**
```js
const isOverload = value > 120;
if (contributors.length >= 2) {
  tooltipText = `Niche overlap (${contributors.join(", ")}). ...`;
} else {
  tooltipText = `Heavy stacking on ${m.label} (${contributors.join(", ") || "single source"}). ...`;
}
```

---

## Key Decisions & Gotchas for Future Development

1. **Overlap triggers on cumulative total, not individual scores.** A 4-member party with identical builds totaling 340% will correctly show "Heavy stacking" on all affected metrics.

2. **`activeFeats` uses counts, not booleans.** Each feat can be purchased up to `partySize` times. The state is `{ featId: count }`, not a Set.

3. **Sum vs Peak mode matters.** Combat output metrics use `sum` mode (all members contribute); defensive/utility metrics use `peak` mode (highest score wins, others penalized).

4. **PFS scaling factor** `scale = 5 / partySize` only applies to `sum` mode totals. Peak mode totals are unscaled.

5. **`clampFeatCounts()` must be called after every party membership change.** It prevents feat counts from exceeding party size and syncs DOM inputs.

6. **Secondary attribute filtering** excludes the currently selected primary attribute. This logic is in `syncFields()` within `addMemberCard()`.
