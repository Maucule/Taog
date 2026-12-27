# Architecture & Design

## Design movement

**Industrial editorial streetwear** — a black-and-white system that treats each showcase like a printed lookbook spread with sharp hierarchy, generous negative space, and tactile rounded surfaces.

## Core principles

1. Monochrome contrast over decoration.
2. Editorial rhythm: oversized type, compact labels, and intentional whitespace.
3. Every surface feels touchable through generous radius, soft elevation, and quiet hover lift.
4. Pattern is a structural layer, never a competing accent.

## Color philosophy

The palette removes distraction and puts the product, title, and pacing in focus. Near-black anchors the system; chalk white creates moments of emphasis; mid-grays separate hierarchy without introducing a branded hue.

## Layout paradigm

Asymmetric editorial bands: wide hero copy is offset against a compact signal rail, while management views use a stable side rail and flexible content canvas.

## Signature elements

- A low-opacity dot grid crossed by hairline arcs.
- Capsule labels with monospace metadata.
- Rounded cards that behave like physical presentation boards.

## Interaction philosophy

Interactions are restrained and tactile: buttons lift slightly and move from graphite to fog, links reveal a thin underline, and modals appear as an elevated board rather than a dramatic overlay.

## Animation

Use short 160–220ms ease-out transitions. Background patterns remain still; cards lift 2–4px on hover. Avoid looping motion that competes with showcase content.

## Typography system

Anton is the condensed uppercase display voice for headlines and section labels. Inter is the operational voice for body copy, forms, and metadata. Headlines use tight line-height and letter spacing; body copy stays at a readable 1.6 line-height.

## Brand essence

Showcase is a presentation system for independent labels that need their next drop to feel considered, fast, and distinctly theirs. Personality: exacting, raw, calm.

## Brand voice

Short, direct, and editorial. Example lines: “Make the drop the headline.” “A cleaner way to show what’s next.”

## Wordmark & logo

A compact `S/` monogram built from two offset rounded bars, used as the signature mark beside the SHOWCASE wordmark.

## Signature brand color

The ownable signature is not a hue but **chalk white (#F5F5F5)** used as a flash of light against the black system.

## Authentication boundary

Supabase Auth owns identity and session persistence. Browser login uses `signInWithPassword`; middleware refreshes the auth cookies and redirects unauthenticated admin requests; the admin layout calls `auth.getUser()` server-side before rendering protected content. Showcase records remain local mock data until a later data-layer request.
