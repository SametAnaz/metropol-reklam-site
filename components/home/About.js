import PhotoTile from '../ui/PhotoTile';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const values = [
  ['Kalite', 'Her işimizde en yüksek kalite standartlarını uygular, müşterilerimize dayanıklı ve etkileyici ürünler sunarız.'],
  ['Yenilikçilik', 'Sektördeki son trendleri ve teknolojileri takip ederek yenilikçi çözümler sunar, her zaman bir adım önde olmayı hedefleriz.'],
  ['Müşteri Odaklılık', 'Müşterilerimizin ihtiyaçlarını ve beklentilerini anlamak için zaman ayırır, en uygun çözümleri sunmak için çalışırız.'],
  ['Zamanında Teslimat', 'Projelerimizi planlandığı şekilde zamanında teslim etmeyi taahhüt eder, müşterilerimizi asla bekletmeyiz.'],
];

export function Values({ numbered = false }) {
  return (
    <ol className={numbered ? 'mb-8' : 'mb-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4'}>
      {values.map(([title, detail], index) => <li key={title} className={numbered ? 'flex gap-4 border-t border-line py-4' : 'border-t border-line-dark py-5'}>
        {numbered && <span aria-hidden="true" className="value-number">{String(index + 1).padStart(2, '0')}</span>}
        <Reveal index={index}><h3 className="tile-title mb-2">{title}</h3><p>{detail}</p></Reveal>
      </li>)}
    </ol>
  );
}

export default function About() {
  return (
    <section id="about" className="section-space bg-paper-raised">
      <div className="work-container grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <PhotoTile feature src="/gallery/random11.jpeg" title="Tabela atölyesinde üretim" sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, 94vw" className="aspect-[4/3] md:aspect-[3/4]" />
        <div>
          <SectionHeading label="Hakkımızda" title="Neden Metropol" description="Metropol Reklam olarak, 15 yılı aşkın tecrübemizle reklam ve tanıtım sektöründe hizmet vermekteyiz." />
          <Values numbered />
          <Button href="/about" variant="outline" arrow>Hakkımızda</Button>
        </div>
      </div>
    </section>
  );
}
