import React from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../seo/useSeo';

type Product = { name: string; slug: string; price: number; note: string };
type Faq = { q: string; a: string };
type Section = { id: string; h: string; p: string };

const models: Record<string, Product> = {
  atom25: { name: 'ATOMAKK 25 Universal Calibrator', slug: 'atom-25', price: 135000, note: 'Advanced process calibrator sourcing and measuring mA, V, frequency, resistance, RTD and thermocouple signals.' },
  atom14plus: { name: 'ATOMAKK 14+ Universal Thermocouple Calibrator', slug: 'atom-14-plus', price: 50000, note: 'Accuracy ±0.02%. Handheld source/measure calibrator for thermocouple types J, K, T, E, R, S, B, N and RTD sensors.' },
  atom14: { name: 'ATOMAKK 14 Universal Temperature Calibrator', slug: 'atomakk-14', price: 20750, note: 'Universal temperature source and measure calibrator with thermocouple and RTD support for process calibration.' },
  atom10plus: { name: 'ATOMAKK 10+ Process Calibrator', slug: 'process-calibrator-atomakk-10', price: 15000, note: 'Compact handheld process calibrator for voltage, current, frequency, resistance, millivolt and temperature signals.' },
};

const schema = (name: string, products: Product[], faqs: Faq[]) => ([
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: p.name, url: `https://atomakk.com/products/${p.slug}`, description: p.note, brand: { '@type': 'Brand', name: 'ATOMAKK' }, offers: { '@type': 'Offer', priceCurrency: 'INR', price: p.price, url: `https://atomakk.com/products/${p.slug}` } } })) },
]);

const Landing: React.FC<{ h1: string; intro: string; highlight: string; sections: Section[]; products: Product[]; faqs: Faq[] }> = ({ h1, intro, highlight, sections, products, faqs }) => (
  <main className="max-w-5xl mx-auto px-4 py-16 text-white">
    <h1 className="text-4xl font-bold mb-4">{h1}</h1>
    <p className="text-lg leading-relaxed mb-6">{intro}</p>
    <div className="border border-orange-500/60 rounded-xl p-5 mb-10 bg-orange-500/10">
      <p className="font-semibold leading-relaxed">{highlight}</p>
    </div>
    {sections.map(s => (
      <section key={s.id} id={s.id} className="mb-10">
        <h2 className="text-2xl font-bold mb-2">{s.h}</h2>
        <p className="leading-relaxed opacity-90">{s.p}</p>
      </section>
    ))}
    <h2 className="text-2xl font-bold mb-4">Models &amp; Prices (+ GST)</h2>
    <ul className="space-y-3 mb-10">
      {products.map(p => (
        <li key={p.slug}><Link className="underline font-semibold" to={`/products/${p.slug}`}>{p.name}</Link> — ₹{p.price.toLocaleString('en-IN')} + GST. {p.note}</li>
      ))}
    </ul>
    <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
    {faqs.map(f => (
      <div key={f.q} className="mb-5"><h3 className="font-semibold">{f.q}</h3><p className="opacity-90 mt-1">{f.a}</p></div>
    ))}
    <p className="mb-4">
      Also see <Link className="underline font-semibold" to="/multifunction-calibrators">multifunction calibrators</Link>,{' '}
      <Link className="underline font-semibold" to="/process-calibrators">process calibrators</Link> and{' '}
      <Link className="underline font-semibold" to="/thermocouple-calibrators">thermocouple calibrators</Link>.
    </p>
    <p><Link className="underline font-semibold" to="/request-quote">Request a quote</Link> or WhatsApp +91 97898 77567. Need calibration service instead of buying a calibrator? MSIR INDIA, our group calibration laboratory in Chennai, calibrates these instruments.</p>
  </main>
);

const processProducts = [models.atom25, models.atom14plus, models.atom14, models.atom10plus];
const processFaqs: Faq[] = [
  { q: 'Which ATOMAKK process calibrator should I buy?', a: 'ATOMAKK 25 (₹1,35,000 + GST) is the advanced process calibrator for mA, V, frequency, resistance, RTD and thermocouple signals. ATOMAKK 14+ (₹50,000 + GST, accuracy ±0.02%) suits thermocouple and RTD work, ATOMAKK 14 is ₹20,750 + GST and handheld ATOMAKK 10+ is ₹15,000 + GST. Share your signal types and ranges for model selection.' },
  { q: 'What is the price of a process calibrator in India from ATOMAKK?', a: 'ATOMAKK process calibrator prices: ATOMAKK 10+ ₹15,000, ATOMAKK 14 ₹20,750, ATOMAKK 14+ ₹50,000 and ATOMAKK 25 ₹1,35,000. GST is extra.' },
  { q: 'Can ATOMAKK process calibrators calibrate a 4-20 mA loop?', a: 'Yes. ATOMAKK process calibrators source and measure mA signals for 4-20 mA loop calibration of transmitters, indicators, controllers and PLC/DCS inputs. Confirm loop power and range requirements for your application before ordering.' },
  { q: 'Does ATOMAKK sell RTD and thermocouple process calibrators?', a: 'Yes. ATOMAKK 25, ATOMAKK 14+ and ATOMAKK 14 support thermocouple and RTD temperature signal simulation for calibrating temperature indicators, controllers and transmitters. See the thermocouple calibrators page for model details.' },
  { q: 'Where are ATOMAKK process calibrators manufactured?', a: 'ATOMAKK manufactures calibration instruments in Chromepet, Chennai, Tamil Nadu, India and sells across India. Phone/WhatsApp +91 97898 77567, email atomakkindia@gmail.com.' },
];
const processSections: Section[] = [
  { id: 'ma-loop-calibrator', h: 'mA Loop Calibrator (4-20 mA)', p: 'A process calibrator sources and measures 4-20 mA signals to calibrate transmitters, loop indicators, controllers and PLC/DCS analog inputs. ATOMAKK 25, ATOMAKK 14+ and ATOMAKK 10+ are sold for mA loop calibration in process plants and instrumentation workshops across India.' },
  { id: 'voltage-frequency-resistance', h: 'Voltage, Frequency & Resistance Calibrator', p: 'ATOMAKK process calibrators source and measure DC voltage, frequency and resistance for calibrating panel meters, signal conditioners, counters and process instruments. ATOMAKK 25 covers mA, V, frequency, resistance, RTD and thermocouple signals in one universal calibrator.' },
  { id: 'rtd-thermocouple-process', h: 'RTD & Thermocouple Process Calibrator', p: 'For temperature loop calibration, ATOMAKK 14+ and ATOMAKK 14 simulate thermocouple and RTD signals to verify temperature indicators, controllers and transmitters without a temperature bath. ATOMAKK 14+ accuracy is ±0.02%.' },
  { id: 'handheld-process-calibrator', h: 'Handheld Process Calibrator for Field Use', p: 'ATOMAKK 10+ (₹15,000 + GST) is a compact handheld process calibrator for voltage, current, frequency, resistance, millivolt and temperature signals, made for field commissioning and maintenance work.' },
];

export const ProcessCalibrators: React.FC = () => {
  useSeo({
    title: 'Process Calibrator Manufacturer India | mA Loop & RTD Calibrator | ATOMAKK',
    description: 'ATOMAKK sells process calibrators in India for 4-20 mA loop, voltage, frequency, resistance, RTD and thermocouple calibration. ATOMAKK 25 ₹1,35,000 + GST, 14+ ₹50,000, 14 ₹20,750, 10+ ₹15,000. Manufactured in Chennai.',
    path: '/process-calibrators',
    keywords: 'process calibrator manufacturer India, process calibrator price India, mA loop calibrator, 4-20 mA calibrator, handheld process calibrator, RTD calibrator, universal process calibrator, ATOMAKK 25, ATOMAKK 14+, ATOMAKK 10+',
    jsonLd: schema('ATOMAKK Process Calibrators', processProducts, processFaqs),
  });
  return (
    <Landing
      h1="Process Calibrators for mA Loop, RTD, Thermocouple & Process Signal Calibration"
      intro="ATOMAKK is a calibration instrument manufacturer in Chromepet, Chennai, India. We sell process calibrators used to calibrate 4-20 mA loops, transmitters, indicators, controllers and temperature instruments — from handheld ATOMAKK 10+ at ₹15,000 + GST to ATOMAKK 25 universal calibrator at ₹1,35,000 + GST. Call/WhatsApp +91 97898 77567."
      highlight="Main process calibrator models: ATOMAKK 25 (₹1,35,000 + GST) for mA, V, frequency, resistance, RTD and thermocouple; ATOMAKK 14+ (₹50,000 + GST, ±0.02%) for thermocouple/RTD; ATOMAKK 14 (₹20,750 + GST); ATOMAKK 10+ handheld (₹15,000 + GST)."
      sections={processSections}
      products={processProducts}
      faqs={processFaqs}
    />
  );
};

const thermocoupleProducts = [models.atom14plus, models.atom14, models.atom25, models.atom10plus];
const thermocoupleFaqs: Faq[] = [
  { q: 'Which ATOMAKK thermocouple calibrator should I buy?', a: 'ATOMAKK 14+ (₹50,000 + GST, accuracy ±0.02%) is the dedicated universal thermocouple calibrator for types J, K, T, E, R, S, B, N and RTD sensors. ATOMAKK 14 (₹20,750 + GST) is the lower-cost temperature source/measure model, and ATOMAKK 25 (₹1,35,000 + GST) adds mA, V, frequency and resistance process signals.' },
  { q: 'What is the price of a thermocouple calibrator in India from ATOMAKK?', a: 'ATOMAKK thermocouple calibrator prices: ATOMAKK 14 ₹20,750, ATOMAKK 14+ ₹50,000 and ATOMAKK 25 ₹1,35,000. GST is extra. Handheld ATOMAKK 10+ process calibrator with temperature signals is ₹15,000 + GST.' },
  { q: 'Which thermocouple types does ATOMAKK 14+ support?', a: 'ATOMAKK 14+ supports thermocouple types J, K, T, E, R, S, B and N, plus RTD sensors Pt100, Pt500, Pt1000, Cu50 and Cu100, for calibrating temperature indicators, controllers and transmitters.' },
  { q: 'Can a thermocouple calibrator replace a dry block calibrator?', a: 'A thermocouple calibrator simulates the thermocouple millivolt signal electrically, so it checks indicators, controllers and transmitters quickly. To check the sensor itself, use a dry block temperature calibrator such as ATOMAKK ATM-100, ATM-600 M or ATM-1000. Many labs use both.' },
  { q: 'Where are ATOMAKK thermocouple calibrators manufactured?', a: 'ATOMAKK manufactures calibration instruments in Chromepet, Chennai, Tamil Nadu, India and sells across India. Phone/WhatsApp +91 97898 77567, email atomakkindia@gmail.com.' },
];
const thermocoupleSections: Section[] = [
  { id: 'thermocouple-calibrator', h: 'Thermocouple Calibrator (J, K, T, E, R, S, B, N)', p: 'A thermocouple calibrator simulates thermocouple millivolt signals for known temperatures, so temperature indicators, controllers and transmitters can be verified and adjusted. ATOMAKK 14+ universal thermocouple calibrator supports J, K, T, E, R, S, B and N types with ±0.02% accuracy.' },
  { id: 'rtd-calibrator', h: 'RTD Calibrator (Pt100 & More)', p: 'ATOMAKK 14+ also simulates RTD sensors including Pt100, Pt500, Pt1000, Cu50 and Cu100, making one handheld instrument for both thermocouple and RTD temperature loop calibration.' },
  { id: 'temperature-indicator-controller', h: 'Temperature Indicator & Controller Calibration', p: 'Use ATOMAKK 14+, ATOMAKK 14 or ATOMAKK 25 to source simulated temperature signals into indicators, PID controllers, recorders and temperature transmitters during commissioning, maintenance and calibration.' },
  { id: 'handheld-thermocouple-calibrator', h: 'Handheld Thermocouple Calibrator for Field Use', p: 'ATOMAKK 14 (₹20,750 + GST) and ATOMAKK 10+ (₹15,000 + GST) are compact handheld options for field temperature signal checks, while ATOMAKK 14+ (₹50,000 + GST) is the higher-accuracy dedicated thermocouple and RTD model.' },
];

export const ThermocoupleCalibrators: React.FC = () => {
  useSeo({
    title: 'Thermocouple Calibrator Manufacturer India | RTD Calibrator | ATOMAKK',
    description: 'ATOMAKK sells thermocouple calibrators in India for J, K, T, E, R, S, B, N and RTD (Pt100) calibration. ATOMAKK 14+ ₹50,000 + GST (±0.02%), ATOMAKK 14 ₹20,750 + GST, ATOMAKK 25 ₹1,35,000 + GST. Manufactured in Chennai.',
    path: '/thermocouple-calibrators',
    keywords: 'thermocouple calibrator manufacturer India, thermocouple calibrator price India, RTD calibrator, Pt100 calibrator, temperature calibrator handheld, universal thermocouple calibrator, ATOMAKK 14+, ATOMAKK 14',
    jsonLd: schema('ATOMAKK Thermocouple Calibrators', thermocoupleProducts, thermocoupleFaqs),
  });
  return (
    <Landing
      h1="Thermocouple Calibrators for Temperature Indicator, Controller & RTD Calibration"
      intro="ATOMAKK is a calibration instrument manufacturer in Chromepet, Chennai, India. We sell thermocouple and RTD calibrators used to calibrate temperature indicators, controllers, recorders and transmitters — ATOMAKK 14+ at ₹50,000 + GST, ATOMAKK 14 at ₹20,750 + GST and ATOMAKK 25 at ₹1,35,000 + GST. Call/WhatsApp +91 97898 77567."
      highlight="Main thermocouple calibrator: ATOMAKK 14+ (₹50,000 + GST, accuracy ±0.02%) for thermocouple types J, K, T, E, R, S, B, N and RTD Pt100/Pt500/Pt1000. Lower-cost model ATOMAKK 14 is ₹20,750 + GST."
      sections={thermocoupleSections}
      products={thermocoupleProducts}
      faqs={thermocoupleFaqs}
    />
  );
};
