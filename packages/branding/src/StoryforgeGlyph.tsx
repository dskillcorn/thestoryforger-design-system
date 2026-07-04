export interface StoryforgeGlyphProps {
  /** Width and height, in pixels. The glyph is square. */
  size?: number;
  /** Additional class names applied to the underlying <img>. */
  className?: string;
}

/**
 * The primary Storyforge brand mark. See docs/004-storyforge-glyph.md for usage rules —
 * the glyph should never be stretched, gradient-filled, or rotated.
 */
export function StoryforgeGlyph({ size = 48, className }: StoryforgeGlyphProps) {
  return (
    <img
      src="/assets/brand/storyforge-glyph.svg"
      width={size}
      height={size}
      className={className}
      alt="Storyforge"
    />
  );
}
