import CtaBand from '../components/ui/CtaBand';
import { NextSeo } from 'next-seo';
import PhotoTile from '../components/ui/PhotoTile';
import SectionHeading from '../components/ui/SectionHeading';
import { Values } from '../components/home/About';
import MainLayout from '../components/layouts/MainLayout';
import PageHeader from '../components/ui/PageHeader';

const team = [
  {
    "name": "Nurullah Anaz",
    "role": "Kurucu & Genel Müdür",
    "bio": "20 yıllık sektör deneyimiyle Metropol Reklam'ı kurmuş ve büyütmüştür. Vizyoner yaklaşımı ve sektör tecrübesiyle firmanın sürekli büyümesini sağlamıştır."
  },
  {
    "name": "Samet Anaz",
    "role": "Yazılım Mühendisi & Dijital Stratejist",
    "bio": "Modern web teknolojileri konusundaki uzmanlığıyla, işletmelerin dijital dönüşümlerine öncülük ediyor. React ve Next.js ekosisteminde geliştirdiği yenilikçi çözümlerle markaların online varlığını güçlendiriyor ve kullanıcı deneyimini optimize ediyor."
  },
  {
    "name": "Mırtaza Yanaz",
    "role": "Üretim Müdürü",
    "bio": "15+ yıllık üretim tecrübesi ile sektörün inceliklerini bilen, yüksek kalite standartlarını koruyarak müşteri memnuniyetini en üst seviyede tutan üretim süreçlerinin sorumlusu."
  }
];

export default function About() {
  return (
    <MainLayout>
      <NextSeo
        title="Hakkımızda | Metropol Reklam Kusadasi - Tabelacı ve Reklam Ajansı"
        description="Kuşadası Metropol Reklam hakkında: Misyonumuz, vizyonumuz ve değerlerimiz. Kuşadası'nın önde gelen tabelacı ve reklam firması olarak yılların tecrübesiyle hizmetinizdeyiz."
        canonical="https://metropolreklam.net/about"
        openGraph={{
          url: 'https://metropolreklam.net/about',
          title: 'Hakkımızda - Metropol Reklam Kusadasi',
          description: 'Kuşadası reklam ve tabela sektöründe Metropol Reklam\\\'ın deneyimi, vizyonu ve misyonu hakkında daha fazla bilgi edinin.',
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'kuşadası tabelacı hakkımızda, kuşadası reklam firması, metropol reklam vizyon, kuşadası tabela şirketi, reklam ajansı kuşadası tarihçe'
        }]}
      />

      <PageHeader image="/gallery/isikli-kutu-harf1.jpeg"
        title="Hakkımızda"
        description="Profesyonel ve yaratıcı çözümlerle markanızı öne çıkarıyoruz"
      />

      <section className="section-space work-container grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <SectionHeading label="Hakkımızda" title="Biz Kimiz?" />
          <p className="mt-4 text-muted">Metropol Reklam olarak, 15 yılı aşkın tecrübemizle reklam ve tanıtım sektöründe hizmet vermekteyiz. Modern teknolojiler ve yaratıcı çözümlerle müşterilerimizin markalarını güçlendirmeyi ve görünürlüklerini artırmayı hedefliyoruz.</p>
          <p className="mt-4 text-muted">Profesyonel ekibimiz, her projeye özel yaklaşımla müşterilerimizin ihtiyaçlarını anlar ve en uygun çözümleri sunar. Kaliteli malzemeler ve son teknoloji ekipmanlarımızla her işi titizlikle gerçekleştiririz.</p>
          <p className="mt-4 text-muted">Amacımız, müşterilerimizin beklentilerinin ötesine geçerek uzun vadeli iş birlikleri kurmak ve markaların başarı hikayelerinin bir parçası olmaktır.</p>
        </div>
        <PhotoTile feature src="/gallery/isikli-kutu-harf3.jpeg" title="Işıklı Kutu Harf Tabela" sizes="(min-width: 1200px) 544px, (min-width: 768px) 47vw, 94vw" />
      </section>
      <div className="work-container grid gap-4 md:grid-cols-2">
        <section className="border border-line bg-paper-raised p-6 md:p-8">
          <h2 className="tile-title mb-3">Vizyonumuz</h2>
          <p className="text-muted">Türkiye'nin reklam ve tanıtım sektöründe öncü firmalarından biri olarak, yaratıcı ve yenilikçi çözümlerimizle müşterilerimizin markalarını en üst seviyelere taşımak ve sektördeki standartları belirlemek.</p>
        </section>
        <section className="border border-line bg-paper-raised p-6 md:p-8">
          <h2 className="tile-title mb-3">Misyonumuz</h2>
          <p className="text-muted">Müşterilerimizin ihtiyaçlarını en iyi şekilde anlayarak, beklentilerini aşan kaliteli, zamanında ve bütçe dostu çözümler sunmak. Her bir proje için yaratıcı, özgün ve etkileyici ürünler geliştirmek ve müşteri memnuniyetini en üst düzeyde tutmak.</p>
        </section>
      </div>
      <section className="section-space mt-14 bg-ink text-paper">
        <div className="work-container"><SectionHeading dark label="Hakkımızda" title="Değerlerimiz" /><Values /></div>
      </section>
      <section className="section-space work-container">
        <SectionHeading label="Metropol Reklam" title="Ekibimiz" />
        <div className="grid items-start gap-8 md:grid-cols-2">
          <PhotoTile src="/team/samet-anaz.jpg" title="Samet Anaz - Yazılım Mühendisi" caption sizes="(min-width: 1200px) 552px, (min-width: 768px) 47vw, 94vw" />
          <div className="divide-y divide-line">{team.map(person => (
            <article key={person.name} className="pb-5 [&+article]:pt-5">
              <h3 className="tile-title">{person.name}</h3>
              <p className="my-2 font-semibold">{person.role}</p>
              <p className="text-muted">{person.bio}</p>
            </article>
          ))}</div>
        </div>
      </section>
      <CtaBand title="Projeleriniz İçin Hazırız"
        description="Markanızı öne çıkarmak ve görünürlüğünüzü artırmak için profesyonel çözümlerimizden faydalanın."
        action="Bizimle İletişime Geçin" />
    </MainLayout>
  );
}
