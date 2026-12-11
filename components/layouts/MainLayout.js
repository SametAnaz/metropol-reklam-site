import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../ui/Navbar';
import Footer from '../ui/Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import ScrollToTopButton from '../ui/ScrollToTopButton';

export default function MainLayout({ children, title, description }) {
  const router = useRouter();
  const is404Page = router.pathname === '/404';

  const pageTitle = title || 'Metropol Reklam Kusadasi | Tabela ve Reklam Çözümleri';
  const pageDescription = description || 'Kuşadası Metropol Reklam - Profesyonel tabela, dijital baskı, araç giydirme ve fuar standı hizmetleri.';

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        {/* Keywords are now primarily managed by next-seo.config.js and individual pages */}
        {/* General keywords can be kept here as a fallback if needed, but prefer page-specific ones */}
        <meta name="keywords" content="kuşadası tabelacı, kuşadası reklam, tabela, dijital baskı, metropol reklam" />
        <meta name="geo.region" content="TR-09" />
        <meta name="geo.placename" content="Kuşadası" />
        <meta name="geo.position" content="37.8579;27.2610" />
        <meta name="ICBM" content="37.8579, 27.2610" />
        <meta name="robots" content="index, follow" />
        <meta name="google" content="notranslate" />
        <link rel="canonical" href={`https://metropolreklam.net${router.asPath}`} />
      </Head>
      <div className="public-site flex min-h-screen flex-col bg-paper font-body text-text">
        <a className="skip-link" href="#main-content">İçeriğe geç</a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
        <Footer />
        {!is404Page && (
          <div className="floating-actions">
            <ScrollToTopButton />
            <WhatsAppButton />
          </div>
        )}
      </div>
    </>
  );
}
