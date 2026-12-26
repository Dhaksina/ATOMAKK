export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  specs: Record<string, string>;
  image: string; // Gradient color or visual indicator
  photo?: string; // Real photograph cutout path
  datasheetUrl: string;
  manualUrl?: string;
  videoUrl?: string;
  warranty: string;
  inStock: boolean;
  accuracy: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  logoText: string;
}

export interface QuoteRequest {
  id: string;
  productName: string;
  customerName: string;
  company: string;
  email: string;
  phone: string;
  quantity: number;
  message: string;
  status: 'Pending' | 'Approved' | 'Contacted';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Resolved';
  createdAt: string;
}

export interface Certificate {
  certificateNo: string;
  modelNo: string;
  serialNo: string;
  customerName: string;
  calibrationDate: string;
  dueDate: string;
  status: 'Valid' | 'Expired';
}

export interface CatalogItem {
  id: string;
  name: string;
  desc: string;
  type: string;
  category: string;
  url: string;
  createdAt?: string;
}


export const categories: Category[] = [
  {
    id: 'temperature',
    name: 'Temperature Calibration',
    description: 'Dry block and liquid bath calibrators offering high thermal stability and precision.',
    iconName: 'Thermometer'
  },
  {
    id: 'pressure',
    name: 'Pressure Calibration',
    description: 'Precision hydraulic and pneumatic hand pumps, comparators, and automated controllers.',
    iconName: 'Gauge'
  },
  {
    id: 'process',
    name: 'Process Calibrators',
    description: 'Multifunction calibrators for measuring and sourcing electrical, loop, and temperature signals.',
    iconName: 'Cpu'
  },
  {
    id: 'logger',
    name: 'Temperature Data Loggers',
    description: 'High-channel data acquisition systems and wireless loggers for industrial environment monitoring.',
    iconName: 'Database'
  },
  {
    id: 'flow',
    name: 'Flow Measurement',
    description: 'Clamp-on ultrasonic flow meters for non-invasive liquid flow rate measurements.',
    iconName: 'Activity'
  },
  {
    id: 'mass-weights',
    name: 'Mass & Weights',
    description: 'E1 and E2 class standard weight boxes for balance and mass calibration.',
    iconName: 'Scale'
  }
];

export const products: Product[] = [
  {
    id: '50-turns-20-a-1000-a-current-coil',
    name: '50 Turns, 20 A/1000 A Current Coil - B',
    category: 'process',
    shortDescription: 'Precision Current Transformer (CT) testing fixture for clamp meter calibration and current sensing devices.',
    longDescription: 'Precision Current Transformer (CT) testing fixture for clamp meter calibration and current sensing devices. Key features include 50-turn coil multiplies current for clamp calibration, suitable for 20 A input / 1000 A equivalent, precision CT testing fixture, rugged industrial build, easy clamp positioning, laboratory and field use.',
    features: [
      '50-turn coil multiplies current for clamp calibration',
      'Suitable for 20 A input / 1000 A equivalent',
      'Precision CT testing fixture',
      'Rugged industrial build',
      'Easy clamp positioning',
      'Laboratory and field use'
    ],
    specs: {
      'Range': 'Range N/A',
      'Accuracy': 'High Accuracy'
    },
    image: 'from-orange-500 to-amber-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1787742648261_ChatGPT_Image_Aug_26__2026__04_40_07_PM.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy'
  },
  {
    id: '50-turns-current-coil',
    name: '50 Turns, 20 A/1000 A Current Coil - A',
    category: 'process',
    shortDescription: 'Precision Current Transformer (CT) testing fixture for clamp meter calibration.',
    longDescription: 'Precision Current Transformer (CT) testing fixture for clamp meter calibration. Key features include 50-turn current multiplication, 20 A / 1000 A range, clamp meter calibration, precision CT testing.',
    features: [
      '50-turn current multiplication',
      '20 A / 1000 A range',
      'Clamp meter calibration',
      'Precision CT testing'
    ],
    specs: {
      'Accuracy': '50 Turns, 20 A/1000 A'
    },
    image: 'from-orange-500 to-amber-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941282464_50-turns-current-coil.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: '50 Turns, 20 A/1000 A'
  },
  {
    id: 'atm-600',
    name: 'ATM-600 Dry Temperature Calibrator',
    category: 'temperature',
    shortDescription: 'Compact dry temperature calibrator operating from 50°C to 600°C.',
    longDescription: 'Compact dry temperature calibrator operating from 50°C to 600°C. Key features include compact and lightweight design for easy portability, wide temperature range for precise calibration (50°C to 600°C), high stability and excellent temperature uniformity, high accuracy with fast heating performance, suitable for RTDs, thermocouples, and temperature related instruments.',
    features: [
      'Compact and lightweight design for easy portability',
      'Wide temperature range for precise calibration (50°C to 600°C)',
      'High stability and excellent temperature uniformity',
      'High accuracy with fast heating performance',
      'Suitable for RTDs, thermocouples, and temperature related instruments'
    ],
    specs: {
      'Range': '50°C to 600°C',
      'Accuracy': 'Stability (±0.2°C)'
    },
    image: 'from-orange-600 to-red-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941251432_dpi-1100-m.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Stability (±0.2°C)'
  },
  {
    id: 'atom-14-plus',
    name: 'ATOMAKK 14+ Universal Thermocouple Calibrator',
    category: 'process',
    shortDescription: 'Dedicated calibrator for multi-type Thermocouples and RTDs.',
    longDescription: 'The ATOMAKK 14+ is a micro-processor controlled handheld process calibrator designed to source and measure various thermocouples (J, K, T, E, R, S, B, N) and RTD sensors. It is highly valued for commissioning heating controls.',
    features: [
      'Multi-type thermocouple and RTD calibration',
      'MA and voltage source/measure',
      'High-accuracy temperature simulation'
    ],
    specs: {
      'TC Types Supported': 'J, K, T, E, R, S, B, N',
      'RTD Support': 'Pt100, Pt500, Pt1000, Cu50, Cu100',
      'Source/Measure Range': 'TC: -200°C to 1800°C; mA: 0 to 24mA; V: 0 to 10V',
      'Accuracy': '±0.05% of reading',
      'Loop Power': '24 VDC ±10%',
      'Battery Life': '15 hours continuous',
      'Dimensions': '190 x 95 x 45 mm',
      'Weight': '450 g'
    },
    image: 'from-orange-500 to-amber-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941268435_atom-14-plus.png',
    datasheetUrl: '/brochures/ATOM-14-Plus_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy (±0.05% RDG)'
  },
  {
    id: 'atom-25',
    name: 'ATOMAKK 25 Universal Calibrator',
    category: 'process',
    shortDescription: 'Advanced process calibrator sourcing mA, V, Frequency and resistance.',
    longDescription: 'The ATOMAKK 25 is a multi-parameter calibration powerhouse. Able to simulate and record current, voltage, frequency, RTD resistance, and thermocouples, it serves as the ultimate troubleshooting tool for instrumentation engineers.',
    features: [
      'Simultaneous source and measure of mA, V, RTD, TC, Ohms, and Frequency',
      'Advanced process calibration',
      'High-accuracy sourcing'
    ],
    specs: {
      'DC Voltage Range': '0 to 30 V (Measure), 0 to 15 V (Source)',
      'DC Current Range': '0 to 24 mA (Measure & Source)',
      'Resistance Range': '0 to 4000 Ω',
      'Frequency Range': '1 Hz to 10 kHz',
      'Accuracy': '±0.02% of reading',
      'Interface': 'USB for PC data upload',
      'Bumper Material': 'Drop-resistant ABS and silicone'
    },
    image: 'from-yellow-500 to-amber-800',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941274015_atom-25.png',
    datasheetUrl: '/brochures/ATOM-25_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Superior Accuracy (±0.02% RDG)'
  },
  {
    id: 'atomakk-14',
    name: 'ATOMAKK 14',
    category: 'process',
    shortDescription: 'ATOMAKK Universal Temperature Source & Measure Calibrator 14 is a multifunction calibrator for precise temperature calibration.',
    longDescription: 'ATOMAKK Universal Temperature Source & Measure Calibrator 14 is a multifunction calibrator for precise temperature calibration. Key features include universal temperature source and measure, thermocouple and RTD support, multifunction process calibration.',
    features: [
      'Universal temperature source and measure',
      'Thermocouple and RTD support',
      'Multifunction process calibration'
    ],
    specs: {
      'Accuracy': 'High Accuracy'
    },
    image: 'from-orange-500 to-amber-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1787742410095_ChatGPT_Image_Aug_26__2026__04_36_40_PM.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy'
  },
  {
    id: 'cal-4000',
    name: 'CAL 4000 Multiproduct Calibrator',
    category: 'process',
    shortDescription: 'Advanced multiproduct calibrator for electrical, temperature and pressure signals.',
    longDescription: 'The CAL 4000 is ATOMAKK\'s flagship multiproduct process calibrator. Boasting an ultra-high accuracy of ±0.01% of reading, a vibrant color touch-screen interface, and extensive automated calibration scheduling, it sets a new benchmark in process calibration.',
    features: [
      'Electrical, temperature and pressure calibration',
      'Multiproduct laboratory calibrator',
      'High-accuracy signal sourcing'
    ],
    specs: {
      'Accuracy Class': '0.01%',
      'Display': '4.3-inch Color TFT Capacitive Touch',
      'Signals': 'mA, V, mV, Ohms, Frequency, Pulse, RTD, TC, Pressure',
      'Pressure Modules': 'Supports external modules (up to 1000 bar)',
      'Memory': '8 GB Internal Flash',
      'Ports': 'LAN, USB, Wi-Fi connectivity',
      'Certification': 'ISO 17025 accredited certificate included'
    },
    image: 'from-orange-600 to-red-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941278467_cal-4000.png',
    datasheetUrl: '/brochures/CAL-4000_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Laboratory Standard (±0.01%)'
  },
  {
    id: 'dl-20xx',
    name: 'DL-20XX Multi-Channel Temperature Data Logger',
    category: 'logger',
    shortDescription: '8-channel standard temperature data logger with LCD screen.',
    longDescription: '8-channel standard temperature data logger with LCD screen. Key features include 8-channel temperature logging, lCD display, multi-channel data recording.',
    features: [
      '8-channel temperature logging',
      'LCD display',
      'Multi-channel data recording'
    ],
    specs: {
      'Accuracy': 'Logger Std (±0.5°C)'
    },
    image: 'from-violet-600 to-purple-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941287569_dl-20xx.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Logger Std (±0.5°C)'
  },
  {
    id: 'dl-20xx-r',
    name: 'DL-30XX Series Wireless Data Logger',
    category: 'logger',
    shortDescription: 'Wireless temperature logger with telemetry and cloud upload.',
    longDescription: 'Wireless temperature logger with telemetry and cloud upload. Key features include wireless telemetry, cloud upload, temperature data logging.',
    features: [
      'Wireless telemetry',
      'Cloud upload',
      'Temperature data logging'
    ],
    specs: {
      'Accuracy': 'Wireless Telemetry (±0.3°C)'
    },
    image: 'from-violet-600 to-purple-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941292061_dl-20xx-r.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Wireless Telemetry (±0.3°C)'
  },
  {
    id: 'dl-40xx',
    name: 'DL-40XX Multi-Channel Temperature Data Logger',
    category: 'logger',
    shortDescription: 'High-channel count data logger supporting up to 32 sensors.',
    longDescription: 'High-channel count data logger supporting up to 32 sensors. Key features include up to 32 sensors, multi-channel temperature logging, high channel count.',
    features: [
      'Up to 32 sensors',
      'Multi-channel temperature logging',
      'High channel count'
    ],
    specs: {
      'Accuracy': 'High Channel (±0.05% FS)'
    },
    image: 'from-violet-600 to-purple-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941296779_dl-40xx.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Channel (±0.05% FS)'
  },
  {
    id: 'dpi-1000-m',
    name: 'ATM-100 Low Temperature Calibrator',
    category: 'temperature',
    shortDescription: 'Sub-zero dry block calibrator with stability up to ±0.03°C.',
    longDescription: 'The ATM-100 is a premium low-temperature dry block calibrator designed for rapid, stable, and accurate calibration of RTDs, thermocouples, and liquid-in-glass thermometers in laboratory and industrial settings. It features advanced thermoelectric cooling technology for deep sub-zero testing.',
    features: [
      'Sub-zero dry block calibration',
      'High stability',
      'Low-temperature RTD/thermocouple calibration'
    ],
    specs: {
      'Temperature Range': '-35°C to 150°C',
      'Accuracy': '±0.15°C',
      'Stability': '±0.03°C',
      'Well Depth': '150 mm',
      'Well Diameter': '30 mm',
      'Heating Time': '-35°C to 150°C in 25 mins',
      'Cooling Time': '25°C to -30°C in 30 mins',
      'Weight': '8.5 kg',
      'Power Supply': '230 VAC, 50 Hz'
    },
    image: 'from-blue-600 to-indigo-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941237184_dpi-1000-m.png',
    datasheetUrl: '/brochures/DPI-1000-M_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy (±0.15°C)'
  },
  {
    id: 'dpi-1100-m',
    name: 'ATM-600 M Mini Dry Temperature Calibrator',
    category: 'temperature',
    shortDescription: 'Ultra-portable dry block calibrator for field use, up to 350°C.',
    longDescription: 'The ATM-600 M is an ultra-lightweight and compact dry block calibrator engineered specifically for field calibration. Despite its miniature size, it delivers high speed, stability, and ruggedness required for harsh industrial process environments.',
    features: [
      'Ultra-portable mini dry block',
      'Field use',
      'Fast heating'
    ],
    specs: {
      'Temperature Range': '50°C to 350°C',
      'Accuracy': '±0.3°C',
      'Stability': '±0.05°C',
      'Well Depth': '110 mm',
      'Well Diameter': '20 mm',
      'Heating Time': '50°C to 350°C in 15 mins',
      'Cooling Time': '350°C to 100°C in 20 mins',
      'Weight': '3.2 kg',
      'Dimensions': '180 x 120 x 220 mm'
    },
    image: 'from-indigo-600 to-purple-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941242440_dpi-1100-m.png',
    datasheetUrl: '/brochures/DPI-1100-M_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Standard Accuracy (±0.3°C)'
  },
  {
    id: 'dpi-1200',
    name: 'ATM-1000 High Temperature Calibrator',
    category: 'temperature',
    shortDescription: 'Ceramic dry block calibrator for extreme heat up to 1000°C.',
    longDescription: 'The ATM-1000 is a high-temperature industrial calibrator that uses a heavy-duty ceramic block structure to provide safe and reliable calibration of high-temperature thermocouples. It is standard equipment for power plants, steel mills, and glass manufacturing processes.',
    features: [
      'Ceramic dry block',
      'Extreme high-temperature calibration',
      'Industrial use'
    ],
    specs: {
      'Temperature Range': '300°C to 1200°C',
      'Accuracy': '±2.0°C',
      'Stability': '±0.2°C',
      'Well Depth': '160 mm',
      'Well Diameter': '32 mm',
      'Heating Time': 'Ambient to 1200°C in 60 mins',
      'Cooling Time': '1200°C to 300°C in 90 mins (with air)',
      'Weight': '12.0 kg',
      'Safety': 'Overheat alarm & thermal shield'
    },
    image: 'from-orange-600 to-red-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941247528_dpi-1200.png',
    datasheetUrl: '/brochures/DPI-1200_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Industrial High Temp (±2.0°C)'
  },
  {
    id: 'dpi-2100',
    name: '1000-T Table Top Pressure Comparator',
    category: 'pressure',
    shortDescription: 'Laboratory table-top comparator for calibrating gauges up to 700 bar.',
    longDescription: 'The 1000-T is a high-quality table-top pressure comparator engineered for clean laboratory calibration of pressure transmitters, digital gauges, and switches. Equipped with dual ports and a fine adjustment volume controller, it enables exact pressure generation.',
    features: [
      'Table-top pressure comparison',
      'Gauge calibration to 700 bar',
      'Laboratory use'
    ],
    specs: {
      'Pressure Range': '0 to 700 bar (10,000 psi)',
      'Media': 'Distilled water or Sebacate oil',
      'Fine Adjustment': '0.1 mbar sensitivity',
      'Connections': '2x 1/4" BSP Female (Quick-fit)',
      'Base Dimensions': '350 x 280 x 180 mm',
      'Weight': '6.4 kg',
      'Materials': 'Stainless Steel / Aluminum'
    },
    image: 'from-cyan-600 to-blue-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941256089_dpi-2100.png',
    datasheetUrl: '/brochures/DPI-2100_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Gauge Comparison'
  },
  {
    id: 'dpi-2200-a',
    name: 'ATM-30 H Hand Operated Pressure Cum Vacuum Pump',
    category: 'pressure',
    shortDescription: 'Pneumatic hand pump generating vacuum up to 40 bar pressure.',
    longDescription: 'The ATM-30 H is a dual-function pneumatic hand pump capable of generating both vacuum and positive pressure. Ergonomically designed, it is the ideal tool for testing transmitters, dials, and pressure switches in the field.',
    features: [
      'Hand-operated pneumatic pump',
      'Pressure and vacuum generation',
      'Field calibration'
    ],
    specs: {
      'Pressure Range': '-0.95 bar to 40 bar (-28 inHg to 600 psi)',
      'Media': 'Air',
      'Adjustment': 'Fine vernier volume control',
      'Connection': '1/4" BSP Female / Quick-connect hose',
      'Weight': '1.1 kg',
      'Dimensions': '240 x 140 x 80 mm'
    },
    image: 'from-teal-600 to-emerald-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941260713_dpi-2200-a.png',
    datasheetUrl: '/brochures/DPI-2200-A_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Pneumatic Field Cal'
  },
  {
    id: 'dpi-2300',
    name: 'ATM-1000 H High Pressure Hand Pump',
    category: 'pressure',
    shortDescription: 'Hydraulic high-pressure hand pump generating up to 1000 bar.',
    longDescription: 'The ATM-1000 H is a high-pressure scissor-action hydraulic hand pump engineered to generate pressures up to 1000 bar. Using oil or distilled water, it is ideal for high-pressure safety valves and heavy manufacturing transmitters.',
    features: [
      'Hydraulic high-pressure generation',
      'Hand pump',
      'Lab/field pressure calibration'
    ],
    specs: {
      'Pressure Range': '0 to 1000 bar (15,000 psi)',
      'Media': 'Oil or Distilled Water',
      'Reservoir Capacity': '200 ml',
      'Connections': '2x 1/4" BSP Female / High-pressure hose',
      'Weight': '1.6 kg',
      'Material': 'Stainless steel & anodized aluminum'
    },
    image: 'from-emerald-700 to-sky-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941264528_dpi-2300.png',
    datasheetUrl: '/brochures/DPI-2300_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Pressure Lab/Field'
  },
  {
    id: 'portable-pressure-comparator-1000-p',
    name: 'PORTABLE PRESSURE COMPARATOR. 1000-P',
    category: 'pressure',
    shortDescription: 'The Portable Pressure Comparator is a compact, high-precision instrument for generating pressure up to 1000 bar.',
    longDescription: 'The Portable Pressure Comparator is a compact, high-precision instrument for generating pressure up to 1000 bar. Key features include compact portable pressure comparator, high-precision pressure generation, gauge/transmitter calibration.',
    features: [
      'Compact portable pressure comparator',
      'High-precision pressure generation',
      'Gauge/transmitter calibration'
    ],
    specs: {
      'Accuracy': 'High Accuracy'
    },
    image: 'from-cyan-600 to-blue-900',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1787741131310_ChatGPT_Image_Aug_26__2026__04_04_07_PM.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy'
  },
  {
    id: 'process-calibrator-atomakk-10',
    name: 'PROCESS CALIBRATOR. ATOMAKK 10+',
    category: 'process',
    shortDescription: 'A compact, high-accuracy multi-function calibrator for voltage, current, frequency, resistance, millivolt and temperature signals.',
    longDescription: 'A compact, high-accuracy multi-function calibrator for voltage, current, frequency, resistance, millivolt and temperature signals. Key features include multi-function source/measure for voltage, current, frequency, resistance and temperature, compact high-accuracy design.',
    features: [
      'Multi-function source/measure for voltage, current, frequency, resistance and temperature',
      'Compact high-accuracy design'
    ],
    specs: {
      'Accuracy': 'High Accuracy'
    },
    image: 'from-orange-600 to-red-950',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1787741592176_ChatGPT_Image_Aug_26__2026__04_22_50_PM.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy'
  },
  {
    id: 'standard-weight-box-e1-class-e2-class',
    name: 'STANDARD WEIGHT BOX. E1- CLASS E2- CLASS',
    category: 'mass-weights',
    shortDescription: 'E1 Complete Set | E2 Complete Set These two photos give the strongest product + professional calibration presentation.',
    longDescription: 'E1 Complete Set | E2 Complete Set These two photos give the strongest product + professional calibration presentation. Key features include e1 class complete set, e2 class complete set, standard weight box for balance calibration.',
    features: [
      'E1 class complete set',
      'E2 class complete set',
      'Standard weight box for balance calibration'
    ],
    specs: {
      'Accuracy': 'High Accuracy'
    },
    image: 'from-blue-500 to-teal-850',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1787741736123_ChatGPT_Image_Aug_26__2026__04_25_24_PM.png',
    datasheetUrl: '',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'High Accuracy'
  },
  {
    id: 'ultrasonic-flow-meter',
    name: 'Handheld Ultrasonic Flow Meter',
    category: 'flow',
    shortDescription: 'Non-invasive transit-time clamp-on flow meter for pipes.',
    longDescription: 'The Handheld Ultrasonic Flow Meter utilizes transit-time ultrasonic technology to measure liquid flow rates through pipes non-invasively. Simply clamp the external transducers onto the pipe; no cutting or shutdown is required.',
    features: [
      'Non-invasive clamp-on measurement',
      'Transit-time ultrasonic',
      'Handheld pipe flow measurement'
    ],
    specs: {
      'Flow Velocity Range': '±0.01 to ±32 m/s',
      'Pipe Sizes': 'DN15 to DN6000 mm (options dependent)',
      'Accuracy': '±1% of reading (>0.2 m/s)',
      'Fluid Types': 'Water, chemicals, oils, and other acoustic-permeable liquids',
      'Battery': 'Rechargeable Ni-MH battery (12 hours battery life)',
      'Enclosure': 'IP67 dust-proof/waterproof handset',
      'Transducer Temp': 'Standard: -30°C to 90°C; High-temp option up to 160°C'
    },
    image: 'from-blue-500 to-teal-850',
    photo: 'https://qctmmdczczptgqqsdhhq.supabase.co/storage/v1/object/public/atom-catalog/images/1785941301492_ultrasonic-flow-meter.png',
    datasheetUrl: '/brochures/Ultrasonic-Flow-Meter_datasheet.pdf',
    warranty: '1 Year Warranty',
    inStock: true,
    accuracy: 'Flow Precision (±1.0%)'
  }
];

export const industries: Industry[] = [
  { id: 'pharma', name: 'Pharmaceutical', description: 'Assuring strict FDA and WHO compliance with autoclaves, deep-freezers, and cleanroom calibration standards.', iconName: 'Pill' },
  { id: 'oil-gas', name: 'Oil & Gas', description: 'ATEX-certified pressure pumps and temperature blocks engineered for safety and reliability in hazardous areas.', iconName: 'Flame' },
  { id: 'power', name: 'Power Plants', description: 'Robust, heavy-duty dry block systems for calibrating ultra-high temperature boilers and turbine sensors.', iconName: 'Zap' },
  { id: 'cement', name: 'Cement', description: 'Thermal profiling and high-temperature calibration kits designed to withstand abrasive, dusty kiln environments.', iconName: 'Building' },
  { id: 'automotive', name: 'Automotive', description: 'High-speed, multi-channel data logging setups for engine test beds and vehicle climate testing.', iconName: 'Car' },
  { id: 'chemical', name: 'Chemical', description: 'Corrosion-resistant pressure sensors and temperature calibrators ensuring continuous chemical process safety.', iconName: 'FlaskConical' },
  { id: 'food', name: 'Food Processing', description: 'HACCP-compliant temperature probes and logging solutions providing sterile production tracking.', iconName: 'Apple' },
  { id: 'labs', name: 'Laboratories', description: 'Metrology-grade reference calibrators offering ultra-low uncertainties and traceability to national standards.', iconName: 'Beaker' },
  { id: 'hvac', name: 'HVAC', description: 'Handy flow meters and logger kits for measuring building energy efficiency and air distribution loops.', iconName: 'Wind' },
  { id: 'water', name: 'Water Treatment', description: 'Clamp-on flow measurement tools for checking flow rates in steel and concrete pipes without disrupting supply.', iconName: 'Droplet' }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Dr. Ramesh Mehta',
    role: 'Head of Quality Assurance',
    company: 'Apex Bio-Pharma Ltd.',
    rating: 5,
    text: 'ATOMAKK India\'s ATM-100 sub-zero dry block calibrator revolutionized our vaccine warehouse validation. The calibration stability of ±0.03°C is phenomenal, and it has easily met all FDA audit inspections.',
    logoText: 'APEX'
  },
  {
    id: '2',
    name: 'Vikram Singh',
    role: 'Lead Instrumentation Engineer',
    company: 'Western Power Grid Corporation',
    rating: 5,
    text: 'The CAL 4000 multiproduct calibrator is a masterpiece. Sourcing mA while simultaneously reading thermocouple values on the touch-screen saves us hours during start-up testing. The build quality is exceptional.',
    logoText: 'WEST-GRID'
  },
  {
    id: '3',
    name: 'Siddharth Roy',
    role: 'Operations Director',
    company: 'Indo-Chemicals Processing',
    rating: 4,
    text: 'We bought the Handheld Ultrasonic Flow Meter for water loop audits. Not having to cut into pipes and halt production has saved us lakhs of rupees. Truly a Made-in-India solution that is on par with global brands.',
    logoText: 'ICP'
  }
];

export const initialQuoteRequests: QuoteRequest[] = [
  {
    id: 'q-101',
    productName: 'CAL 4000 Multiproduct Calibrator',
    customerName: 'Anil Deshmukh',
    company: 'Tata Heavy Industries',
    email: 'a.deshmukh@tataheavy.com',
    phone: '+91 98220 12345',
    quantity: 2,
    message: 'Please send us a quote including calibration certificate and delivery to our factory.',
    status: 'Pending',
    createdAt: '2026-07-08T09:30:00Z'
  },
  {
    id: 'q-102',
    productName: 'ATM-100 Low Temperature Calibrator',
    customerName: 'Priya Sharma',
    company: 'Sun Research Labs',
    email: 'priya.sharma@sunlabs.org',
    phone: '+91 99123 45678',
    quantity: 1,
    message: 'Need urgent shipment for NABL laboratory inspection.',
    status: 'Contacted',
    createdAt: '2026-07-09T04:15:00Z'
  }
];

export const initialContactInquiries: ContactInquiry[] = [
  {
    id: 'c-201',
    name: 'Rajesh K.',
    email: 'rajesh.k@rediffmail.com',
    subject: 'Dealership Query',
    message: 'We are distributors of process instruments in Gujarat and would like to register as an authorized dealer for ATOMAKK India.',
    status: 'Unread',
    createdAt: '2026-07-08T14:22:00Z'
  }
];

export const mockCertificates: Certificate[] = [
  {
    certificateNo: 'AI-2026-9041',
    modelNo: 'ATM-100',
    serialNo: 'SN-1000-2490',
    customerName: 'Apex Bio-Pharma Ltd.',
    calibrationDate: '2026-04-15',
    dueDate: '2027-04-14',
    status: 'Valid'
  },
  {
    certificateNo: 'AI-2026-8812',
    modelNo: 'CAL 4000',
    serialNo: 'SN-30G-7741',
    customerName: 'Western Power Grid Corporation',
    calibrationDate: '2026-02-10',
    dueDate: '2027-02-09',
    status: 'Valid'
  },
  {
    certificateNo: 'AI-2025-1049',
    modelNo: 'ATOMAKK-25',
    serialNo: 'SN-25-1102',
    customerName: 'Indo-Chemicals Processing',
    calibrationDate: '2025-06-01',
    dueDate: '2026-06-01',
    status: 'Expired'
  }
];

export const initialCatalogItems: CatalogItem[] = [
  {
    id: 'atom-complete-catalogue',
    name: 'ATOMAKK Instruments Complete Product Catalogue 2026',
    desc: 'Master product catalogue featuring temperature block calibrators, pressure pumps, data acquisition loggers, and ultrasonic flow meters.',
    type: 'PDF Corporate Catalogue (9.2 MB)',
    category: 'corporate',
    url: '/brochures/ATOMAKK_Product_Catalogue_2026.pdf',
    createdAt: '2026-08-24T10:00:00Z'
  }
];

