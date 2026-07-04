# @storyforge/tokens

The single source of truth for Storyforge's color, typography, spacing, and motion values.
Every other package — `@storyforge/ui`, `@storyforge/branding`, `@storyforge/icons` — consumes
these tokens rather than hard-coding values.

```ts
import { colors, spacing, fontSize, duration, easing } from '@storyforge/tokens';
```

Tokens are plain TypeScript objects with `as const` assertions, so consumers get literal types
and autocomplete rather than loose `string`/`number` values.
