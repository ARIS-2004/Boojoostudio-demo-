import WhatWeDo from '@/components/WhatWeDo';
import Process from '@/components/Process';
import Stats from '@/components/Stats';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'What We Do — BooJoo Studios',
  description: 'End-to-end creative solutions: original IP, animation, gaming, VFX, music, AI-assisted production, and global distribution.',
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title={<>End-to-end <em className="gradient-text-luxe not-italic">creative solutions.</em></>}
        sub="From a spark of an idea to global distribution — we deliver across every medium audiences love."
      />
      <WhatWeDo />
      <Process />
      <Stats />
    </>
  );
}
