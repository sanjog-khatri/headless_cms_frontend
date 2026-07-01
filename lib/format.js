/** Formats an ISO date string as "Jun 12, 2026". */
export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Formats an ISO date string as a machine-readable value for <time dateTime="">. */
export function toDateTimeAttr(isoString) {
  if (!isoString) return undefined;
  return new Date(isoString).toISOString();
}
