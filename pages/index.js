import { NextSeo } from 'next-seo';
import MainLayout from '../components/layouts/MainLayout';
import FactsStrip from '../components/home/FactsStrip';
import Hero from '../components/home/Hero';
import Products from '../components/home/Products';
import SelectedWorks from '../components/home/SelectedWorks';
import About from '../components/home/About';
import Reviews from '../components/home/Reviews';
import Contact from '../components/home/Contact';
import CtaBand from '../components/ui/CtaBand';
import Button from '../components/ui/Button';

export default function Home() {
  return (
    <MainLayout>
      <NextSeo
        title="Ana Sayfa | Metropol Reklam Kusadasi - Tabela ve Reklamcılık"
        description="Kuşadası Metropol Reklam: Lider tabelacı ve reklam ajansınız. Işıklı tabela, dijital baskı, araç giydirme, fuar standları ve tüm reklam ihtiyaçlarınız için Kuşadası'nda hizmetinizdeyiz."
        canonical="https://metropolreklam.net/"
        openGraph={{
          url: 'https://metropolreklam.net/',
          title: 'Metropol Reklam Kusadasi | Tabela, Reklam, Dijital Baskı',
          description: 'Kuşadası tabelacı ve reklam ihtiyaçlarınız için Metropol Reklam. Yaratıcı tasarımlar, kaliteli üretim ve profesyonel montaj hizmetleri.',
          images: [
            {
              url: 'https://metropolreklam.net/images/og-home.jpg', // Specific OG image for home
              width: 1200,
              height: 630,
              alt: 'Metropol Reklam Kuşadası Ana Sayfa',
            },
          ],
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'kuşadası tabelacı, kuşadası reklam, ana sayfa metropol reklam, tabela kuşadası, dijital baskı kuşadası, araç giydirme kuşadası, fuar standı kuşadası, reklam ajansı kuşadası, metropol reklam iletişim'
        }]}
      />
      <Hero />
      <FactsStrip />
      <Products />
      <SelectedWorks />
      <About />
      <Reviews />
      <Contact />
      <CtaBand title="Projeleriniz İçin Bizimle İletişime Geçin"
        description="Markanızı güçlendirmek ve görünürlüğünüzü artırmak için profesyonel çözümlerimizden faydalanın."
        href="#contact" action="Hemen İletişime Geçin">
        <Button href="/portfolio" variant="outline">Projelerimizi Görün</Button>
      </CtaBand>
    </MainLayout>
  );
}
