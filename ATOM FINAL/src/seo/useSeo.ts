import { useEffect } from 'react';

export const SITE_URL = 'https://atomakk.com';
export const SITE_NAME = 'ATOMAKK';

export interface SeoOptions {
  title: string;
  description: string;
  /** Route path, e.g. "/products" or "/products/dpi-1000-m" */
  path: string;
  keywords?: string;
  /** Absolute or root-relative image URL for Open Graph / Twitter cards */
  image?: string;
  type?: 'website' | 'product' | 'article';
  noIndex?: boolean;
  /** JSON-LD object(s) injected for this page only (removed on unmount) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const CATEGORY_LABELS: Record<string, string> = {
  temperature: 'Temperature Calibration',
  pressure: 'Pressure Calibration',
  process: 'Process Calibrators',
  logger: 'Temperature Data Loggers',
  flow: 'Flow Measurement',
};

export const categoryLabel = (categoryId: string): string =>
  CATEGORY_LABELS[categoryId] ?? categoryId;

/** Descriptive alt text: product name + category + brand. */
export const productAlt = (name: string, categoryId: string): string =>
  `${name} | ${categoryLabel(categoryId)} by ATOMAKK`;

/** Keyword-led SEO per product category (see atomakk-seo-keyword-map.md). */
export const CATEGORY_SEO: Record<string, { title: string; description: string; keywords: string }> = {
  temperature: {
    title: 'Dry Block Calibrator Manufacturer in India (-35°C to 1000°C) | ATOMAKK',
    description:
      'ATOMAKK dry block temperature calibrators manufactured in Chennai, India — low, mini and high temperature models from -35°C to 1000°C for RTD and thermocouple calibration. Request a quote.',
    keywords:
      'dry block calibrator manufacturer India, temperature calibrator supplier Chennai, low temperature dry block calibrator, high temperature dry block calibrator 1000°C, thermocouple calibrator, RTD calibrator',
  },
  pressure: {
    title: 'Pressure Comparator & Hydraulic Calibration Pump up to 1000 Bar | ATOMAKK',
    description:
      'ATOMAKK pressure comparators and hydraulic/pneumatic pressure calibration pumps manufactured in India for pressure gauge, transmitter and switch calibration. Request a quote.',
    keywords:
      'pressure comparator manufacturer India, hydraulic pressure calibration pump, pneumatic pressure calibration pump supplier, pressure gauge calibrator supplier India',
  },
  process: {
    title: 'Multifunction Calibrator Manufacturer India | Multimeter & Clamp Meter Calibrator | ATOMAKK',
    description:
      'ATOMAKK multifunction and multiproduct process calibrators manufactured in Chennai, India for thermocouple, RTD, mA loop and electrical signal calibration. Request a quote.',
    keywords:
      'multifunction calibrator manufacturer India, multimeter calibrator, clamp meter calibrator, ammeter calibrator, voltmeter calibrator, multiproduct calibrator price India, current coil',
  },
  logger: {
    title: 'Multi-Channel Temperature Data Logger for Thermal Mapping | ATOMAKK',
    description:
      'ATOMAKK multi-channel temperature data loggers and data acquisition systems for thermal mapping, temperature mapping validation and industrial monitoring. Request a quote.',
    keywords:
      'multi channel temperature data logger India, thermal mapping data logger, temperature mapping validation pharma, data acquisition system',
  },
  flow: {
    title: 'Clamp-On Ultrasonic Flow Meter Manufacturer in India | ATOMAKK',
    description:
      'ATOMAKK clamp-on, portable and handheld ultrasonic flow meters for non-invasive liquid flow measurement in industrial pipes. Manufactured in Chennai, India. Request a quote.',
    keywords:
      'clamp-on ultrasonic flow meter manufacturer India, portable ultrasonic flow meter supplier, handheld ultrasonic flow meter price India',
  },
  'mass-weights': {
    title: 'E1 & E2 Class Standard Weight Box for Balance Calibration | ATOMAKK',
    description:
      'ATOMAKK E1 and E2 class standard weight boxes for balance and mass calibration in laboratories and industry. Supplied from Chennai, India. Request a quote.',
    keywords:
      'E1 class weight box, E2 class standard weights, standard weight box supplier India, balance calibration weights Chennai, mass calibration weights',
  },
};

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Sets per-page title, meta description/keywords, canonical, Open Graph and
 * Twitter tags, and optional JSON-LD. Client-side only (SPA): Google renders
 * JS, but prerendering/SSR would still be stronger — see SEO report.
 */
export function useSeo(options: SeoOptions) {
  const { title, description, path, keywords, image, type = 'website', noIndex, jsonLd } = options;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : undefined;

  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    if (keywords) setMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    if (image) {
      const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;
      setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    }

    let script: HTMLScriptElement | null = null;
    if (jsonLdText) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'seo-page-jsonld';
      script.textContent = jsonLdText;
      document.head.appendChild(script);
    }
    return () => {
      script?.remove();
    };
  }, [title, description, path, keywords, image, type, noIndex, jsonLdText]);
}
