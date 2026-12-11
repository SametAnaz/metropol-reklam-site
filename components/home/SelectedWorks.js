import { selectedWorks } from '../../lib/siteContent';
import Button from '../ui/Button';
import PhotoTile from '../ui/PhotoTile';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function SelectedWorks() {
  return (
    <section id="portfolio" className="section-space border-y border-line bg-paper-raised">
      <div className="work-container">
        <SectionHeading label="Portföyümüz" title="Seçilmiş çalışmalar" description="Yılların tecrübesiyle tamamladığımız projeleri inceleyin" />
        <div className="work-grid">
          {selectedWorks.map(({ title, image }, index) => (
            <Reveal key={image} index={index} className={index === 0 ? 'featured-work' : ''}>
              <PhotoTile src={image} title={title} caption className="h-full"
                sizes={index === 0 ? '(min-width: 1200px) 450px, (min-width: 768px) 40vw, 94vw' : '(min-width: 1200px) 220px, (min-width: 768px) 20vw, 46vw'} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8"><Button href="/gallery" variant="outline" arrow>Tüm Çalışmalar</Button></div>
      </div>
    </section>
  );
}
