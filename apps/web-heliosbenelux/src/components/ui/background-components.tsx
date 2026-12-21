/**
 * Calm animated light for dark grounds (the navy footer): three soft fields in the logo's colours
 * (coral, amber, blue) drift very slowly, screened onto the navy.
 *
 * Decorative only (aria-hidden); everything stops under prefers-reduced-motion. The parent must be
 * positioned with isolation: isolate (the layer sits at z-index -1).
 */
export function GlowBackground() {
  return (
    <div className="glow-bg glow-bg--night" aria-hidden="true">
      <span className="glow-bg__wash" />
      <span className="glow-bg__orb glow-bg__orb--coral" />
      <span className="glow-bg__orb glow-bg__orb--amber" />
      <span className="glow-bg__orb glow-bg__orb--blue" />
    </div>
  );
}

export default GlowBackground;
