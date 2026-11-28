import type { Metadata, Viewport } from 'next';
import { DM_Mono, Instrument_Serif, Manrope, Poppins } from 'next/font/google';
import { Reveal } from '@/components/Client';
import Header from '@/components/Header';
import { Footer } from '@/components/sections';
import { WhatsAppIcon } from '@/components/ui';
import { company, tel } from '@/lib/data';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: 'ConstructXR — VR Walkthroughs, PropXR & Real Estate Visualization Studio',
    template: '%s | ConstructXR',
  },
  description: company.description,
  openGraph: { type: 'website', siteName: 'ConstructXR', images: ['/img/building.jpg'] },
};
export const viewport: Viewport = { themeColor: '#24332c' };

// Runs before paint: enables reveal animations and decides whether to show the intro loader.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(location.hash||sessionStorage.getItem('cxr-loaded'))d.classList.add('skip-loader')}catch(e){}})()`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: company.name,
  url: company.url,
  email: company.email,
  telephone: company.phones.map(tel),
  description: company.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${instrument.variable} ${manrope.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
