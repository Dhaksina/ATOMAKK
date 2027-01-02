// Kamal-confirmed ranges (2026-12-27). Overrides stale live-catalogue spec
// labels (admin has no Range field) so cards/details show confirmed values.
export const confirmedRanges: Record<string, { key: string; value: string }> = {
  'dpi-1000-m': { key: 'Temperature Range', value: '-35°C to 150°C' },
  'dpi-1100-m': { key: 'Temperature Range', value: '50°C to 600°C' },
  'atm-600': { key: 'Temperature Range', value: '50°C to 600°C' },
  'dpi-1200': { key: 'Temperature Range', value: '250°C to 1000°C' },
  'dpi-2100': { key: 'Pressure Range', value: '0 to 1000 bar' },
  'dl-40xx': { key: 'Channels', value: 'Up to 64 channels' },
};

export const rangeFor = (id: string): string | undefined => confirmedRanges[id]?.value;

export const withConfirmedRange = (id: string, specs: Record<string, string>): Record<string, string> => {
  const r = confirmedRanges[id];
  return r ? { ...specs, [r.key]: r.value } : specs;
};
