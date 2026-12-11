import SectionHeading from './SectionHeading';

export default function PageHeader({ title, description, label = 'Metropol Reklam' }) {
  return (
    <section className="section-space bg-ink text-paper">
      <div className="work-container"><SectionHeading as="h1" dark {...{ title, label, description }} /></div>
    </section>
  );
}
