// Search results cut titles at about 60 characters and descriptions at about 160
// (checked by scripts/check-site.mjs).
export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 160;

/** The first (longest) wording that fits, or the last one. */
export const firstFit = (max: number, options: readonly string[]): string =>
  options.find((o) => o.length <= max) ?? options[options.length - 1];
