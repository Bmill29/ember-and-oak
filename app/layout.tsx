import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import CartProvider from '@/components/CartProvider';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import DemoBanner from '@/components/DemoBanner';
import { SITE } from '@/config/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: `${SITE.fullName} — ${SITE.tagline}`,
  description: `${SITE.tagline} in ${SITE.city}. Order ahead, pay online, and pick up without waiting in line.`,
  openGraph: {
    title: `${SITE.fullName} — ${SITE.tagline}`,
    description: `${SITE.tagline} in ${SITE.city}. Order ahead and skip the line.`,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="paper min-h-screen bg-cream font-sans text-espresso antialiased">
        <CartProvider>
          <DemoBanner />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
