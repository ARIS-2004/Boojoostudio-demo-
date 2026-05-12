import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Cursor from '@/components/Cursor';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BooJoo Studios — Where Human Creativity & AI Intelligence Animate Together',
  description:
    'BooJoo Studios is a creative animation, gaming, music, and VFX studio crafting original IPs and delivering world-class storytelling for global audiences and brands.',
  keywords: ['animation studio', 'VFX', 'gaming', 'AI animation', 'original IP', 'storytelling'],
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream-100 text-ink-900 font-sans antialiased overflow-x-hidden">
        <Loader />
        <Cursor />
        <SmoothScroll>
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
