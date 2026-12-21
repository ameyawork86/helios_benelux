import { Circuit } from "./Circuit";

/**
 * One calm backdrop behind the whole site (fixed, decorative, aria-hidden).
 *
 * Two oversized layers of soft light in the logo's colours (coral, amber, blue) turn very slowly in
 * opposite directions, so the colour wanders around the page without ever drawing the eye. Faint circuit
 * traces (Circuit, ambient) run in from two corners, and a fine paper grain keeps the ground editorial.
 * Radial gradients and transforms only
 * (no blur filters), so it composites cheaply; the turning stops under prefers-reduced-motion.
 */
export function SiteBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="backdrop__turn backdrop__turn--a" />
      <span className="backdrop__turn backdrop__turn--b" />
      <Circuit variant="ambient" />
      <span className="backdrop__grain" />
    </div>
  );
}
