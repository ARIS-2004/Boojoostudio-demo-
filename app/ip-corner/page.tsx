import PageHeader from '@/components/PageHeader';
import IPCorner from '@/components/IPCorner';
import IPGrid from '@/components/IPGrid';

export const metadata = {
  title: 'IP Corner — BooJoo Studios',
  description: 'Featuring Rhythora, Funny Monsters, Little Pops and more original IPs from BooJoo Studios.',
};

export default function IPCornerPage() {
  return (
    <>
      <PageHeader
        eyebrow="The IP Corner"
        title={<>Original worlds. <em className="gradient-text-luxe not-italic">Unforgettable</em> characters.</>}
        sub="Step inside the BooJoo universe — where every story begins with heart and every character has a song to sing."
      />
      <IPCorner />
      <IPGrid />
    </>
  );
}
