import type { Metadata, Viewport } from 'next';
import { DM_Mono, Instrument_Serif, Manrope, Poppins } from 'next/font/google';
import { Reveal } from '@/components/Client';
import Header from '@/components/Header';
import { Footer } from '@/components/sections';
import { WhatsAppIcon } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { company } from '@/lib/data';
import { DEFAULT_DESCRIPTION, keywords, LOCALE, organizationLd, websiteLd } from '@/lib/seo';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: 'ConstructXR — VR Walkthroughs & Real Estate Visualization',
    template: '%s | ConstructXR',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: company.name,
  keywords,
  authors: [{ name: company.name, url: company.url }],
  creator: company.name,
  publisher: company.name,
  category: 'Real estate technology',
  referrer: 'origin-when-cross-origin',
  // stop iOS from turning numbers and addresses into its own links; ours are explicit
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: 'website', siteName: company.name, locale: LOCALE, url: '/' },
  twitter: { card: 'summary_large_image' },
  // Search Console / Bing Webmaster verification codes, set in the host's environment variables
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};
export const viewport: Viewport = { themeColor: '#24332c', colorScheme: 'light' };

// Runs before paint: enables reveal animations and decides whether to show the intro loader.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(location.hash||sessionStorage.getItem('cxr-loaded'))d.classList.add('skip-loader')}catch(e){}})()`;


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${instrument.variable} ${manrope.variable} ${dmMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={[organizationLd, websiteLd]} />
      </head>
      <body>
        <a href="#main" className="fixed top-[-60px] left-3 z-[300] rounded-md bg-sand px-3.5 py-2.5 text-forest-d focus:top-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a
          data-wa
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi ConstructXR, I would like to know more about your services.')}`}
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
          className="fixed right-3.5 bottom-3.5 z-[80] grid h-12 w-12 place-items-center rounded-full bg-sand text-forest-d shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] transition duration-300 hover:scale-105 md:right-[18px] md:bottom-[18px] md:h-[54px] md:w-[54px]"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <Reveal />
      </body>
    </html>
  );
}
