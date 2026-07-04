# 003 · Roadmap

This roadmap tracks the maturity of the Storyforge Design System, not any single product release.
Each milestone unlocks the next — components in Milestone 6, for example, assume the tokens and
brand language established earlier are already stable.

## Milestone 1 — Foundation

The repository, toolchain, and conventions that everything else is built on: workspace structure,
TypeScript configuration, linting and formatting, and the CI pipeline that keeps them enforced.

## Milestone 2 — Brand

The vision, design principles, and brand language codified in `docs/`, plus the first brand marks
in `@storyforge/branding` — the Storyforge glyph and its usage rules.

## Milestone 3 — Wayfinder

The navigation system used to move through a Chronicle's Atlas: the Wayfinder component, its
interaction model, and the motion language that governs how it responds to movement.

## Milestone 4 — Atlas

The structured, navigable representation of a Chronicle's world — map rendering primitives, the
cartographic asset language in `assets/maps`, and the components that compose an Atlas view.

## Milestone 5 — Place System

The vocabulary and components for describing locations within a Chronicle — from a single room to
a continent — including the texture and divider asset languages that give places their material
feel.

## Milestone 6 — UI Components

The full `@storyforge/ui` library: the general-purpose primitives (forms, overlays, layout,
typography) built on the tokens, brand language, and motion principles established in every
milestone before it.
