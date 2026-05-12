import Hero from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import About from '@/components/About';
import WhatWeDo from '@/components/WhatWeDo';
import IPCorner from '@/components/IPCorner';
import Process from '@/components/Process';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <About />
      <WhatWeDo />
      <IPCorner />
      <Process />
      <Stats />
      <Testimonials />
      <Contact />
    </>
  );
}
