import type { ComponentPropsWithoutRef, CSSProperties, ElementType, ReactNode } from "react";

/**
 * Spotlight card, ported from the 21st.dev GlowCard into the site's own CSS (no Tailwind).
 *
 * A light that follows the pointer lights up the card's border and softly tints its surface. The
 * pointer is tracked once for the whole page by <GlowPointer /> (mounted in the layout), which writes
 * --mx / --my per visible card and a page-wide --glow-color that moves through the logo's colours
 * from left (coral) to centre (amber) to right (blue). So this component has no state and stays a
 * server component; any children can go inside.
 *
 * Differences from the original, on purpose:
 * - one shared pointer listener instead of one per card;
 * - card-local coordinates instead of background-attachment: fixed, which breaks inside transformed
 *   parents (the stacking service cards, scroll reveals) and on iOS;
 * - no touch-action: none, which blocked page scrolling on touch screens;
 * - no effect at all on touch devices (there is no pointer to follow).
 */
const glowColors = {
  logo: undefined,
  // The pasted component's palette, mapped onto the logo's hands.
  blue: "var(--logo-blue)",
  pink: "var(--logo-coral)",
  yellow: "var(--logo-amber)",
  coral: "var(--logo-coral)",
  amber: "var(--logo-amber)",
  orange: "var(--oranje)",
} as const;

type GlowColor = keyof typeof glowColors;

type GlowCardProps<T extends ElementType> = {
  as?: T;
  children?: ReactNode;
  className?: string;
  /** "logo" (default) follows the pointer through the logo's colours; the others fix one hue. */
  glowColor?: GlowColor;
  style?: CSSProperties;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className" | "style">;

export function GlowCard<T extends ElementType = "div">({ as, children, className, glowColor = "logo", style, ...rest }: GlowCardProps<T>) {
  const Tag: ElementType = as ?? "div";
  const color = glowColors[glowColor];
  const merged = (color ? { ...style, "--glow-color": color } : style) as CSSProperties | undefined;
  return (
    <Tag data-glow="" className={className} style={merged} {...rest}>
      {children}
    </Tag>
  );
}

export default GlowCard;
