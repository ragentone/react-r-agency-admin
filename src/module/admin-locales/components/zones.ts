/** All IANA time zones the browser knows, the given one always included. */
export const zonesOf = (current: string): string[] => {
  const intl = Intl as unknown as { supportedValuesOf?: (key: string) => string[] };
  const known = intl.supportedValuesOf?.('timeZone') ?? [];
  return known.includes(current) || !current ? known : [current, ...known];
};
