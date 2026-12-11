import Image from 'next/image';
import SectionHeading from './SectionHeading';

export default function PageHeader({ title, description, label = 'Metropol Reklam', image }) {
  return (
    <section className="page-header relative isolate flex items-center overflow-hidden bg-ink text-paper">
      {image && <div className="header-photo" aria-hidden="true">
        <Image src={image} fill priority alt="" sizes="(min-width: 768px) 55vw, 64vw" className="object-cover" />
      </div>}
      <div className="work-container"><SectionHeading as="h1" dark {...{ title, label, description }} /></div>
    </section>
  );
}
