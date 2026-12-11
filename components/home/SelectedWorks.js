import { selectedWorks } from '../../lib/siteContent';
import Button from '../ui/Button';
import PhotoTile from '../ui/PhotoTile';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const categories = {
  '/portfolio/kutuharf.jpg': 'Tabela',
  '/portfolio/neon_tabela.jpg': 'Tabela',
  '/portfolio/cephe_giydirme.jpg': 'Dijital Baskı',
  '/portfolio/dijital_baski.jpg': 'Dijital Baskı',
  '/portfolio/arac_giydirme.jpg': 'Araç Giydirme',
  '/portfolio/sahne_konsept.jpg': 'Konsept Tasarım',
  '/portfolio/ataturk_kosesi.jpg': 'Okul Tabelaları',
};

export default function SelectedWorks() {
  return (
    <section id="portfolio" className="section-space border-y border-line-dark bg-ink text-paper">
      <div className="work-container">
        <SectionHeading dark label="Portföyümüz" title="Seçilmiş çalışmalar" description="Yılların tecrübesiyle tamamladığımız projeleri inceleyin" />
        <div className="work-grid">
          {selectedWorks.map(({ title, image }, index) => (
            <Reveal key={image} index={index} className={index === 0 ? 'featured-work' : ''}>
              <PhotoTile src={image} title={title} caption category={categories[image]} className="h-full"
                sizes={index === 0 ? '(min-width: 1200px) 450px, (min-width: 768px) 40vw, 94vw' : '(min-width: 1200px) 220px, (min-width: 768px) 20vw, 46vw'} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8"><Button href="/gallery" variant="outline" arrow>Tüm Çalışmalar</Button></div>
      </div>
    </section>
  );
}
