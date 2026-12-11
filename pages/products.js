import { NextSeo } from 'next-seo';
import MainLayout from '../components/layouts/MainLayout';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import PhotoTile from '../components/ui/PhotoTile';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import Reveal from '../components/ui/Reveal';
import { catalogue } from '../lib/productCatalogue';

function FeatureList({ items }) {
  return <ul className="feature-list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function ProductsPage() {
  return (
    <MainLayout>
      <NextSeo
        title="Ürünlerimiz | Metropol Reklam Kusadasi - Tabela Çeşitleri ve Reklam Malzemeleri"
        description="Kuşadası Metropol Reklam ürün yelpazesi: Işıklı tabela, totem tabela, kutu harf, dijital baskı ürünleri ve diğer reklam malzemeleri. Kuşadası'nda kaliteli ürünler."
        canonical="https://metropolreklam.net/products"
        openGraph={{
          url: 'https://metropolreklam.net/products',
          title: 'Ürünlerimiz - Metropol Reklam Kusadasi',
          description: 'Metropol Reklam\\\'ın Kuşadası\\\'nda sunduğu tabela çeşitleri, dijital baskı malzemeleri ve reklam ürünlerini inceleyin.',
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'kuşadası tabela ürünleri, kuşadası reklam malzemeleri, ışıklı tabela kuşadası, totem tabela kuşadası, dijital baskı ürünleri kuşadası, metropol reklam ürünler'
        }]}
      />
      <PageHeader image="/gallery/isikli-kutu-harf3.jpeg"
        title="Ürünlerimiz"
        description="Reklam ve tabela ihtiyaçlarınız için kaliteli ve profesyonel ürün yelpazemiz"
      />
      <nav aria-label="Ürün kategorileri" className="sticky top-16 z-20 border-y border-line bg-paper">
        <div className="work-container filter-row flex gap-2 overflow-x-auto py-2">
          {catalogue.map(category => <a key={category.id} href={'#' + category.id} className="filter-chip">{category.title}</a>)}
        </div>
      </nav>
      <div className="work-container">
        {catalogue.map(({ id, image, title, description, features, groups, legacyId }, index) => (
          <section key={id} id={id} className="catalogue-row section-space border-b border-line">
            {legacyId && <span id={legacyId} className="block scroll-mt-16" />}
            <div className="grid items-start gap-6 md:grid-cols-2 md:gap-12">
              <Reveal className={index % 2 ? 'md:order-2' : ''}>
                <PhotoTile src={image} title={title} sizes="(min-width: 1200px) 544px, (min-width: 768px) 47vw, 94vw" />
              </Reveal>
              <div>
                <SectionHeading label="Ürünler" title={title} description={description} />
                <h3 className="tile-title">Ürün Çeşitleri:</h3>
                {features && <FeatureList items={features} />}
                {groups?.map(group => <div key={group.title} className="my-4 border-t border-line pt-4">
                  <h4 className="font-semibold">{group.title}</h4>
                  {group.description && <p className="my-2 text-muted">{group.description}</p>}
                  <FeatureList items={group.features} />
                </div>)}
                <Button href="/contact" arrow>Teklif Al</Button>
              </div>
            </div>
          </section>
        ))}
        <section className="section-space">
          <SectionHeading label="Özel Üretim" title="Özel Üretim Çözümler" description="Katalogda yer almayan, size özel tasarım ve üretim gerektiren projeleriniz için uzman ekibimizle çözüm sunuyoruz." />
          <div className="grid items-center gap-8 md:grid-cols-2">
            <PhotoTile feature src="/gallery/ataturk-kosesi8.jpeg" title="Özel Üretim Çözümler" sizes="(min-width: 1200px) 552px, (min-width: 768px) 47vw, 94vw" />
            <dl className="divide-y divide-line">
              <div className="py-4"><dt className="tile-title">Ücretsiz Keşif ve Danışmanlık</dt><dd>Projeleriniz için yerinde inceleme ve profesyonel tavsiyeler</dd></div>
              <div className="py-4"><dt className="tile-title">Özel Tasarım</dt><dd>Kurumsal kimliğinize uygun yaratıcı ve özgün tasarımlar</dd></div>
              <div className="py-4"><dt className="tile-title">Anahtar Teslim Hizmet</dt><dd>Tasarım aşamasından montaja kadar tüm süreçlerde yanınızdayız.</dd></div>
            </dl>
          </div>
        </section>
      </div>
      <CtaBand title="Hayalinizdeki Projeyi Gerçekleştirelim" description="Akıllı tabela sistemlerinden interaktif yönlendirmelere, büyük ölçekli dijital ekranlardan karmaşık promosyon ürünlerine kadar her türlü özel projeniz için profesyonel ekibimiz yanınızda." action="Ücretsiz Keşif Talep Edin" />
    </MainLayout>
  );
}
