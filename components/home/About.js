import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const values = [
  ['Kalite', 'Her işimizde en yüksek kalite standartlarını uygular, müşterilerimize dayanıklı ve etkileyici ürünler sunarız.'],
  ['Yenilikçilik', 'Sektördeki son trendleri ve teknolojileri takip ederek yenilikçi çözümler sunar, her zaman bir adım önde olmayı hedefleriz.'],
  ['Müşteri Odaklılık', 'Müşterilerimizin ihtiyaçlarını ve beklentilerini anlamak için zaman ayırır, en uygun çözümleri sunmak için çalışırız.'],
  ['Zamanında Teslimat', 'Projelerimizi planlandığı şekilde zamanında teslim etmeyi taahhüt eder, müşterilerimizi asla bekletmeyiz.'],
];

export function Values() {
  return (
    <ul className="mb-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
      {values.map(([title, detail], index) => <li key={title} className="border-t border-line-dark py-5">
        <Reveal index={index}><h3 className="tile-title mb-2">{title}</h3><p>{detail}</p></Reveal>
      </li>)}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="section-space bg-ink text-paper">
      <div className="work-container">
        <SectionHeading dark label="Hakkımızda" title="Neden Metropol" description="Metropol Reklam olarak, 15 yılı aşkın tecrübemizle reklam ve tanıtım sektöründe hizmet vermekteyiz." />
        <Values />
        <Button href="/about" variant="outline" arrow>Hakkımızda</Button>
      </div>
    </section>
  );
}
