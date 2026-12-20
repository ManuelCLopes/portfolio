// Adds jest-dom matchers such as toBeInTheDocument to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// jsdom does not implement SVG geometry APIs; the timeline trail animation
// measures its path with getTotalLength, which real browsers provide.
const svgProto = window.SVGPathElement?.prototype ?? window.SVGElement?.prototype;
if (svgProto && typeof svgProto.getTotalLength !== 'function') {
  svgProto.getTotalLength = () => 0;
  svgProto.getPointAtLength = () => ({ x: 0, y: 0 });
}

// jsdom 31 implements matchMedia, which would enable animations (and their
// timers) in tests. Report reduced motion so tests stay deterministic.
window.matchMedia = (query) => ({
  matches: query.includes('prefers-reduced-motion'),
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
});
