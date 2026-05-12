import Contact from '@/components/Contact';
import PageHeader from '@/components/PageHeader';

export const metadata = {
  title: 'Contact — BooJoo Studios',
  description: "Tell us about your project. Let's create worlds together.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title={<>Let's create <em className="gradient-text-luxe not-italic">worlds</em> together.</>}
        sub="Better yet, see us in person — or share a few lines about what you're dreaming up."
      />
      <Contact embedded />
    </>
  );
}
