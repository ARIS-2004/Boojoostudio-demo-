import About from '@/components/About';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'About — BooJoo Studios',
  description: 'Founded by Mani — a passionate storyteller with 20+ years of animation experience across India, Singapore, Malaysia, and Australia.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About BooJoo"
        title={<>A studio. A family. <em className="gradient-text-luxe not-italic">A universe.</em></>}
        sub="We are dreamers, storytellers, and creators who believe in the quiet power of imagination."
      />
      <About />
      <Stats />
      <Testimonials />
    </>
  );
}
