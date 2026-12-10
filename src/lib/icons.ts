// Inline SVG icons (no external requests, see the privacy page). Stroke icons use
// currentColor, so they follow the surrounding text colour in light and dark mode.
// Used in Astro markup (set:html) and in the quiz's client-side result cards.

const svg = (body: string, size = 24) =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  sun: svg(
    '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  ),
  bolt: svg('<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>'),
  battery: svg('<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3M6.5 10v4M10 10v4"/>'),
  panel: svg('<path d="M4 6h16l-2 12H2z"/><path d="M3 12h16M8.7 6 7.5 18M14.3 6l-1.2 12"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  minus: svg('<path d="M6 12h12"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>'),
  external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 18),
  share: svg('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>', 18),
  trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7M10 17h4"/>', 16),
  // Mounting types: what the included hardware attaches to.
  railing: svg(
    '<path d="M3 20h18M4 9h16M5 9v11M19 9v11M9 9v11M14.5 9v11"/><path d="M6 4.5h12l-1.5 6h-9z" fill="currentColor" fill-opacity=".18"/>',
  ),
  wall: svg(
    '<path d="M4 3v18M4 7h3M4 12h3M4 17h3"/><path d="M8 5.5 19 9v8L8 13.5z" fill="currentColor" fill-opacity=".18"/><path d="M8 13.5 6 17"/>',
  ),
  ground: svg('<path d="M2.5 20h19"/><path d="M5 17 18 9.5l1.5 2.5L6.5 19.5z" fill="currentColor" fill-opacity=".18"/><path d="M15 11.5V20M8 15.5V20"/>'),
  "flat-roof": svg(
    '<path d="M2.5 13h19M4 13v8M20 13v8"/><path d="M6 11 16 6.5l1.2 2.2L7.2 13z" fill="currentColor" fill-opacity=".18"/><path d="M14.5 7.5V13"/>',
  ),
} as const;

export type IconName = keyof typeof icons;

/** Compass with the needle pointing the way the balcony faces. */
export function compass(facing: "south" | "east-west" | "north"): string {
  const needle =
    facing === "south"
      ? '<path d="M12 12 9.5 6.5h5z" fill="currentColor" opacity=".35"/><path d="m12 12-2.5 5.5h5z" class="needle"/>'
      : facing === "north"
        ? '<path d="m12 12-2.5-5.5h5z" class="needle"/><path d="M12 12 9.5 17.5h5z" fill="currentColor" opacity=".35"/>'
        : '<path d="m12 12-5.5-2.5v5z" class="needle"/><path d="m12 12 5.5-2.5v5z" class="needle"/>';
  return `<svg class="icon compass" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.5"/><text x="12" y="4.6" font-size="3.6" text-anchor="middle" fill="currentColor" stroke="none">N</text><text x="12" y="22" font-size="3.6" text-anchor="middle" fill="currentColor" stroke="none">S</text>${needle}</svg>`;
}
