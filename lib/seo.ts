// SEO helpers: page metadata (title, description, canonical URL, Open Graph, Twitter/X)
// and schema.org structured data (JSON-LD) for Google rich results.
import type { Metadata } from 'next';
import type { Post } from './blog';
import { company, services, tel, type Service } from './data';

export const SITE_NAME = company.name;

/** Search titles (≤ ~46 characters + " | ConstructXR"), so Google shows them in full.
    The longer headline is still used on the page itself. */
export const serviceTitles: Record<string, string> = {
  'vr-walkthroughs': 'VR Walkthroughs for Real Estate & Architecture',
  propxr: 'PropXR — Interactive 3D Property Experiences',
  'digital-sales-kit': 'Digital Sales Kit for Real Estate Projects',
  'drone-shoots': 'Real Estate Drone Shoots & Aerial Films',
  'video-walkthroughs': '3D Video Walkthroughs for Real Estate',
  'brochure-design': 'Real Estate Brochure Design, Print & Digital',
};
export const LOCALE = 'en_IN';
/** Site-wide search snippet (≤160 characters). */
export const DEFAULT_DESCRIPTION =
  'VR walkthroughs, interactive 3D (PropXR), digital sales kits, drone shoots, video walkthroughs and brochures for real estate developers and architects in India.';
export const abs =(path = '/') => new URL(path, company.url).toString();

export const keywords = [
  'ConstructXR',
  'VR walkthrough',
  'virtual reality real estate',
  'architectural visualization',
  'archviz',
  'interactive 3D property',
  'PropXR',
  'digital sales kit',
  'real estate drone shoot',
  'video walkthrough',
  'real estate brochure design',
  '3D rendering',
  'proptech',
  'real estate marketing India',
  'sales office VR',
  'experience centre',
];

/** Metadata for one page. Open Graph and Twitter are replaced, not merged, per page — so everything is set here. */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  section,
  tags,
  absolute = false,
}: {
  title: string;
  /** Use the title as-is, without the " | ConstructXR" suffix. */
  absolute?: boolean;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  tags?: string[];
}): Metadata {
  const full = absolute ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    // set per page (not site-wide) so the 404 page keeps a clean "noindex"
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: LOCALE,
      type,
      ...(type === 'article' ? { publishedTime, modifiedTime: publishedTime, authors: [company.url], section, tags } : {}),
    },
    twitter: { card: 'summary_large_image', title: full, description },
  };
}

/** Cuts text to a search-snippet length on a word boundary. */
export const snippet = (text: string, max = 158) => (text.length <= max ? text : text.slice(0, max - 1).replace(/\s+\S*$/, '') + '…');

/* ── Structured data ─────────────────────────────────────────── */

const ORG_ID = abs('/#organization');
const SITE_ID = abs('/#website');

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: company.name,
  url: company.url,
  logo: abs('/logo.png'),
  image: abs('/img/building.jpg'),
  slogan: company.tagline,
  description: company.description,
  email: company.email,
  telephone: tel(company.phones[0]),
  areaServed: { '@type': 'Country', name: 'India' },
  knowsAbout: ['Virtual reality', 'Architectural visualization', 'Real estate marketing', 'Drone cinematography', '3D rendering'],
  contactPoint: company.phones.map((p) => ({
    '@type': 'ContactPoint',
    telephone: tel(p),
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Visualization services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}`) },
    })),
  },
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: company.name,
  url: company.url,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

export const breadcrumbLd = (items: [name: string, path: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqLd = (faqs: string[][]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const serviceLd = (s: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': abs(`/services/${s.slug}#service`),
  name: s.name,
  serviceType: s.name,
  description: s.intro,
  url: abs(`/services/${s.slug}`),
  image: abs(`/img/${s.img}`),
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'India' },
  audience: { '@type': 'BusinessAudience', audienceType: s.idealFor.join('; ') },
});

export const blogLd = (list: Post[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': abs('/blog#blog'),
  name: `${company.name} Blog`,
  url: abs('/blog'),
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
  blogPost: list.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })),
});

export const postLd = (p: Post, words: number) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': abs(`/blog/${p.slug}#article`),
  headline: p.title,
  description: p.excerpt,
  image: [abs(`/blog/${p.slug}/opengraph-image`), abs(`/img/${p.img}`)],
  datePublished: p.date,
  dateModified: p.date,
  articleSection: p.category,
  wordCount: words,
  inLanguage: 'en-IN',
  mainEntityOfPage: abs(`/blog/${p.slug}`),
  author: { '@type': 'Organization', name: p.author ?? company.name, url: company.url },
  publisher: { '@id': ORG_ID },
  ...(p.service ? { about: { '@id': abs(`/services/${p.service}#service`) } } : {}),
});
