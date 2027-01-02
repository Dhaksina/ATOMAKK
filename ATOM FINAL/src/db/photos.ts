// Local product photos (approved by Kamal 2027-01-02). Keyed by product id so
// photos show for the live Firebase catalogue as well as the code fallback,
// replacing the dead Supabase photo URLs.
export const productPhotos: Record<string, string> = {
  '50-turns-20-a-1000-a-current-coil': '/images/products/50-turns-current-coil.png',
  '50-turns-current-coil': '/images/products/50-turns-current-coil.png',
  'atm-600': '/images/products/dpi-1100-m.png',
  'atom-14-plus': '/images/products/atom-14-plus.png',
  'atom-25': '/images/products/atom-25.png',
  'atomakk-14': '/images/products/atomakk-14.svg',
  'cal-4000': '/images/products/cal-4000.png',
  'dl-20xx': '/images/products/dl-20xx.png',
  'dl-20xx-r': '/images/products/dl-20xx-r.png',
  'dl-40xx': '/images/products/dl-40xx.png',
  'dpi-1000-m': '/images/products/dpi-1000-m.png',
  'dpi-1100-m': '/images/products/dpi-1100-m.png',
  'dpi-1200': '/images/products/dpi-1200.png',
  'dpi-2100': '/images/products/dpi-2100.png',
  'dpi-2200-a': '/images/products/dpi-2200-a.png',
  'dpi-2300': '/images/products/dpi-2300.png',
  'portable-pressure-comparator-1000-p': '/images/products/portable-pressure-comparator-1000-p.svg',
  'process-calibrator-atomakk-10': '/images/products/atomakk-10-plus.svg',
  'standard-weight-box-e1-class-e2-class': '/images/products/standard-weight-box.svg',
  'ultrasonic-flow-meter': '/images/products/ultrasonic-flow-meter.png',
};

export const photoFor = (id: string): string | undefined => productPhotos[id];
