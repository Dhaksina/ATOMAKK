// Atomakk price list (brochure Sep 2026), confirmed current by Kamal 2026-12-27.
// Prices exclude GST. Keyed by product id so prices show for the live
// Firebase catalogue as well as the code fallback catalogue.
export const productPrices: Record<string, string> = {
  'cal-4000': '₹4,49,000 + GST',
  'atom-25': '₹1,35,000 + GST',
  'atom-14-plus': '₹50,000 + GST',
  'atomakk-14': '₹20,750 + GST',
  'process-calibrator-atomakk-10': '₹15,000 + GST',
  'ultrasonic-flow-meter': '₹60,000 + GST',
  '50-turns-current-coil': '₹45,000 + GST',
  '50-turns-20-a-1000-a-current-coil': '₹45,000 + GST',
  'dl-40xx': '₹80,000 + GST',
  'dl-20xx-r': '₹70,000 + GST',
  'dl-20xx': '₹60,000 + GST',
  'standard-weight-box-e1-class-e2-class': 'E2 ₹27,500 / E1 ₹80,000 + GST',
  'dpi-2200-a': '₹20,750 + GST',
  'dpi-2300': '₹40,000 + GST',
  'dpi-2100': '₹45,000 + GST',
  'portable-pressure-comparator-1000-p': '₹42,500 + GST',
  'dpi-1000-m': '₹90,000 + GST',
  'dpi-1100-m': '₹65,000 + GST',
  'atm-600': '₹65,000 + GST',
  'dpi-1200': '₹1,00,000 + GST',
};

export const priceFor = (id: string): string | undefined => productPrices[id];
