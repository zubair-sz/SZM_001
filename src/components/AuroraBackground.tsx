/**
 * A full-viewport, fixed, infinitely-crisp animated gradient-mesh backdrop
 * (vector gradients, so it's sharp at any resolution — effectively a "4K+"
 * background with none of the weight of a raster image or a WebGL shader).
 * Sits behind every section; pure CSS, GPU-composited, and respects
 * prefers-reduced-motion.
 */
export function AuroraBackground() {
  return <div className="aurora-bg" aria-hidden="true" />;
}
