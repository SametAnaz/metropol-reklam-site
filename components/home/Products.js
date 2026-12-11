import Link from 'next/link';
import { productCategories } from '../../lib/siteContent';
import Button from '../ui/Button';
import PhotoTile from '../ui/PhotoTile';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const services = [
  ['Ücretsiz Keşif ve Danışmanlık', 'Projeleriniz için yerinde inceleme ve profesyonel tavsiyeler'],
  ['Özel Tasarım', 'Kurumsal kimliğinize uygun yaratıcı ve özgün tasarımlar'],
  ['Anahtar Teslim Hizmet', 'Tasarımdan üretime, montajdan bakıma tam kapsamlı hizmet'],
];

export default function Products() {
  return (
    <section id="products" className="section-space work-container">
      <div id="services"><SectionHeading label="Ürünler" title="Ürünlerimiz" description="Reklam ve tabela ihtiyaçlarınız için kaliteli ve profesyonel ürün yelpazemiz" /></div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
        {productCategories.map((item, index) => (
          <Reveal key={item.id} index={index}>
            <Link href={`/products#${item.id}`} className="product-card photo-link block h-full border border-line bg-paper-raised p-3 md:p-4">
              <PhotoTile src={item.image} title={item.title} sizes="(min-width: 1200px) 368px, (min-width: 768px) 32vw, 48vw" />
              <span className="card-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="tile-title my-2">{item.title}</h3>
              <p className="line-clamp-2 text-sm text-muted" title={item.description}>{item.description}</p>
              <span className="inspect-link" aria-hidden="true">→ İNCELE</span>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14 grid items-center gap-6 border-t border-line pt-8 md:grid-cols-2 md:gap-12">
        <PhotoTile feature src="/gallery/ataturk-kosesi8.jpeg" title="Özel Üretim Çözümler - Metropol Reklam" sizes="(min-width: 1200px) 544px, (min-width: 768px) 48vw, 94vw" />
        <div>
          <h3 className="display-heading text-4xl">Özel Üretim Çözümler</h3>
          <p className="my-4 text-muted">Katalogda yer almayan, size özel tasarım ve üretim gerektiren projeleriniz için uzman ekibimizle çözüm sunuyoruz.</p>
          <ul className="mb-6 divide-y divide-line">{services.map(([title, detail]) =>
            <li key={title} className="py-2"><strong>{title}</strong><p className="text-sm text-muted">{detail}</p></li>
          )}</ul>
          <Button href="/contact?service=custom" arrow>Özel Teklif Alın</Button>
        </div>
      </Reveal>
    </section>
  );
}
