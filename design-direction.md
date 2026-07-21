# Design direction - Erik Scales Plastering

Claude-direct build (Path B). Coventry CV4 plasterer / renderer. The page is built from the
frozen brief + source evidence; positioning is derived from the review evidence (ARCH-2), not a
template.

## Locked design seed (NON-NEGOTIABLE, confirmed)

- **Palette family:** green-natural.
  - Anchor `#24402C` (moss-deep) - fixed.
  - Supporting `#5C7A5A` (sage-green).
  - Accent `#E0B341` (warm gold) - fixed.
  - Derived neutral tints (allowed, 1-2): `#F1EFE7` (lime-wash off-white page surface),
    `#E6E2D5` (plaster-stone alt surface), `#CFCABA` (sand-line divider/border),
    `#6E6A5E` (warm grey secondary text).
- **Body font:** DM Sans (via next/font/google).
- **Display font:** Space Mono (category: mono-display, via next/font/google).
- No drift from the seed. Anchor + accent are fixed; only the neutrals are derived.

## Why this fits the subject (not just an allocated seed)

A plasterer's whole craft is the *surface*: smooth, flat, true skim coats and clean render. The
green-natural moss-deep + warm-gold pairing reads as a calm, hand-finished, lime/clay-plaster
world (sage + gold-ochre are the colours of natural plaster and lime wash), which is distinct from
every clone-cluster look (no cream+serif+terracotta; no near-black+acid). The off-white page
surface is deliberately a quiet "fresh skim" tone, lower-chroma than the banned warm-cream cluster.

Space Mono as a mono-display gives the headings a precise, measured, set-out-true character -
echoing the trowel-and-straight-edge discipline the reviews praise ("perfectly smooth and
flawless", "knows what he is doing", "attention to detail"). It is a precision trade; a measured
mono display says that without a word of salesy copy. DM Sans keeps the body calm and legible.

## Signature element (spend boldness in ONE place)

A single **fine set-out rule** between sections: a 1px sand-line (`--line`) topped by a short
gold tick on the left (like a plasterer's gauge mark / a straight-edge reference). One accent
(gold), everything else quiet. Service rows carry a single small gold dot marker (per SKILL: no
codes, no numbers, no svg/icons). Numbers are used ONLY in the real "How a job works" sequence.

## Positioning (from evidence)

Reviews repeatedly describe: perfectly smooth, flawless walls and ceilings; deep skill and
experience; explains every detail; punctual/efficient, finishes to timescale; leaves the site
clean and tidy. Work shown spans interior skimming, full room renovations (kitchen, utility
room), feature/media walls, staircases and external rendering. Lead angle: **a precise, tidy
skim and render finish across Coventry, left flat and flawless.**

## Owner-name decision

`brief.contact_name_usage_allowed = false`, but the SKILL allows a proprietor's first name when it
is in the business name OR named in >=2 review bodies. "Erik" is in the business name AND named in
4+ review bodies ("I have used Erik", "Erik Scales is an amazing plasterer", "Erik has done a
fantastic job", "Erik has a huge experience"). This clears the SKILL test, so "Erik" is used
sparingly and factually (never a personal backstory, never a hero first-person narrative).

## Gallery gate

9 photos supplied, 8 classified completed. After vision review, finished gallery-quality set =
6 (hero `08` + `04`, `05`, `02`, `10`, `03`). WIP shots `06` (joists/ladder), `07` (stud framing +
people), `09` (patchy blue WIP wall) excluded. 6 finished >= 4 and >= 2 finished: gallery GATE
PASSES, section included.

## Hero image

`08-places.webp` - landscape, freshly skimmed feature media-wall with fireplace and alcoves, full
scene, well lit, no people, no debris. The strongest "finished surface, full scene" shot and a
natural fit for a skim/render headline. Crops cleanly to full-bleed cover.

## Brand override

None. `brief.brand.logo_url = null`, `brief.brand.colours = []`. Allocated green-natural seed used
as-is. `design.brand_source` is not "client".
