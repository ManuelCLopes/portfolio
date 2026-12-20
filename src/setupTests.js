// Adds jest-dom matchers such as toBeInTheDocument to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// jsdom does not implement SVG geometry APIs; the timeline trail animation
// measures its path with getTotalLength, which real browsers provide.
if (typeof SVGPathElement !== 'undefined') {
  SVGPathElement.prototype.getTotalLength ??= () => 0;
  SVGPathElement.prototype.getPointAtLength ??= () => ({ x: 0, y: 0 });
}
