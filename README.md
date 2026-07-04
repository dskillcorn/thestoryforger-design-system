# Storyforge Design System

**Build worlds people can walk through.**

This repository is the canonical source of truth for everything that makes Storyforge look,
sound, and move like Storyforge:

- **Brand** — name, voice, and the vocabulary that turns a project into a Chronicle
- **Design System** — tokens, layout, and the principles that keep every surface coherent
- **React Components** — the `@storyforge/ui` component library
- **SVG Assets** — glyphs, maps, textures, and dividers
- **Motion** — the timing and weight behind every transition
- **Typography** — the typefaces and scales that carry the Storyforge voice
- **Icons** — the icon set used across product and marketing surfaces
- **Documentation** — the principles and decisions behind all of the above

If it ships under the Storyforge name, it is built from what lives here.

## Repository Structure

```
.
├── assets/              SVG and static brand assets
│   ├── brand/           Primary marks, glyphs, and lockups
│   ├── icons/           Source icon artwork
│   ├── maps/            Cartographic motifs and map fragments
│   ├── textures/        Surface textures and material fills
│   └── dividers/        Ornamental rules and section breaks
├── docs/                Vision, principles, brand language, and roadmap
├── packages/
│   ├── tokens/          @storyforge/tokens   — design tokens (color, type, space, motion)
│   ├── branding/        @storyforge/branding — logo, glyph, and brand marks as components
│   ├── icons/           @storyforge/icons    — the icon component library
│   └── ui/              @storyforge/ui       — React component library
├── examples/            Standalone apps that consume the packages above
└── .storybook/          Storybook configuration for the component workshop
```

## Development

This is an npm workspaces monorepo. All packages live under `packages/*` and share a single
install, a single TypeScript configuration, and a single toolchain.

```bash
# install once, at the root
npm install

# start the component workshop
npm run storybook

# type-check every package
npm run typecheck

# lint and format
npm run lint
npm run format

# run the test suite
npm test

# build every package
npm run build
```

**Stack:** TypeScript, React 19, Vite, Storybook, Framer Motion, Tailwind CSS, and Vitest.

## Contributing

Every addition to this repository should be able to answer three questions:

1. Which principle in [`docs/001-design-principles.md`](docs/001-design-principles.md) does
   this serve?
2. Does it use the vocabulary defined in
   [`docs/002-brand-language.md`](docs/002-brand-language.md)?
3. Is it built from tokens in `@storyforge/tokens`, not one-off values?

Before opening a change:

- Run `npm run lint`, `npm run typecheck`, and `npm test` locally.
- New components ship with a Storybook story.
- New brand assets ship as optimized SVGs under `assets/`, with a matching component in
  `packages/branding` or `packages/icons`.
- Changes to brand language or design principles are proposed as edits to `docs/`, not decided
  in code review.

## Roadmap

The current state of the system and what's next is tracked in
[`docs/003-roadmap.md`](docs/003-roadmap.md).
