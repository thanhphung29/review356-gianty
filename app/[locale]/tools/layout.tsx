import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/sections/Header';
import Fab from '@/components/sections/Fab';
import Footer from '@/components/sections/Footer';
import TermsModal from '@/components/sections/TermsModal';
import { TermsProvider } from '@/components/terms/TermsContext';
import ScrollToTop from '@/components/ui/ScrollToTop';

/** Shell for /tools pages: same header, floating support cluster and footer as the home page. */
export default async function ToolsLayout({ children, params }: LayoutProps<'/[locale]/tools'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <TermsProvider>
      <ScrollToTop />
      <Header />
      <main className="tw:mx-auto tw:w-full tw:max-w-[1180px] tw:px-5 tw:pt-12 tw:pb-24 tw:md:pt-16">{children}</main>
      <Fab />
      <Footer />
      <TermsModal />
    </TermsProvider>
  );
}
