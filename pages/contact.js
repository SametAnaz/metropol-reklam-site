import CtaBand from '../components/ui/CtaBand';
import Contact from '../components/home/Contact';
import { NextSeo } from 'next-seo';
import MainLayout from "@/components/layouts/MainLayout";
import PageHeader from "@/components/ui/PageHeader";

export default function ContactPage() {
  return (
    <MainLayout>
      <NextSeo
        title="İletişim | Metropol Reklam Kusadasi - Tabelacı ve Reklam Hizmetleri Telefon"
        description="Kuşadası Metropol Reklam iletişim bilgileri. Tabela, dijital baskı ve reklam ihtiyaçlarınız için bize ulaşın. Kuşadası tabelacı telefon ve adres."
        canonical="https://metropolreklam.net/contact"
        openGraph={{
          url: 'https://metropolreklam.net/contact',
          title: 'İletişim - Metropol Reklam Kusadasi',
          description: 'Kuşadası\\\'ndaki tabela ve reklam ihtiyaçlarınız için Metropol Reklam ile iletişime geçin. Adres, telefon ve e-posta bilgileri.',
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'kuşadası tabelacı iletişim, kuşadası reklam telefon, metropol reklam adres, kuşadası tabela firması ulaşım, reklam ajansı kuşadası iletişim'
        }]}
      />
      <PageHeader image="/gallery/isikli-krom2.jpeg"
        title="İletişim"
        description="Profesyonel reklam çözümleri için bize ulaşın"
      />
      <Contact innerPage />
      <CtaBand title="Projeniz İçin Teklif Alın" description="Markanızı öne çıkarmak ve görünürlüğünüzü artırmak için profesyonel çözümlerimizden faydalanın."
        href="#contact" action="Teklif Al" />
    </MainLayout>
  );
}
