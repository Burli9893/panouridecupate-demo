# DESIGN.md — Panouri Decupate (`panouridecupate.ro`) Demo

## Direction & Visual Rationale
2027 Architectural Timber & Industrial Steel: airy plaster canvas (`#F6F3EE`), crisp card white (`#FFFFFF`), birch neutral (`#EDE6DC`), Smoked Walnut (`#8C5327`), and Deep Industrial Forge Steel (`#1E2124`).
Zero square/grid/checkerboard backgrounds; zero `Lorem ipsum` filler.

## Typography
- Display: `"Bricolage Grotesque Variable"`, sans-serif
- Body: `"DM Sans Variable"`, sans-serif
- Model codes (`#001`–`#282`, RAL tones, dimensions): `"JetBrains Mono Variable"`, monospace
- Type scale floor: `12px` (`text-xs`), `14px` (`text-sm`), `16px` (`text-base`), `18px` (`text-lg`), `20px` (`text-xl`), `30px` (`text-3xl`), `36px` (`text-4xl`), `48px` (`text-5xl`). No arbitrary off-ramp micro sizes below `12px`.

## Craft Floor
- Zero raw emojis (`lucide-react` only).
- Zero ALL-CAPS eyebrows above headings, zero gradient text, zero neon glow, zero one-sided `border-l-4` bars.
- Strict single-row header (`flex-nowrap whitespace-nowrap shrink-0`).
- Respect `prefers-reduced-motion: reduce`.
