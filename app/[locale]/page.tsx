import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import TrustStrip from '@/components/sections/TrustStrip';
import Problem from '@/components/sections/Problem';
import Solutions from '@/components/sections/Solutions';
import Results from '@/components/sections/Results';
import Marquee from '@/components/sections/Marquee';
import Trusted from '@/components/sections/Trusted';
import Plan from '@/components/sections/Plan';
import Reassure from '@/components/sections/Reassure';
import Contact from '@/components/sections/Contact';
import Partner from '@/components/sections/Partner';
import Faq from '@/components/sections/Faq';
import Fab from '@/components/sections/Fab';
import Footer from '@/components/sections/Footer';
import TermsModal from '@/components/sections/TermsModal';
import { TermsProvider } from '@/components/terms/TermsContext';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <TermsProvider>
      <Header />
      <Hero />
      <TrustStrip />
      <Problem />
      <Solutions />
      <Results />
      <Marquee />
      <Trusted />
      <Plan />
      <Reassure />
      <Contact />
      <Partner />
      <Faq />
      <Fab />
      <Footer />
      <TermsModal />
    </TermsProvider>
  );
}
