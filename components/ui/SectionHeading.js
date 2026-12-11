import Reveal from './Reveal';

export default function SectionHeading({ label, title, description, dark, as: Heading = 'h2' }) {
  return (
    <Reveal className="section-heading">
      <header>
        <p className={dark ? 'eyebrow tube-label text-primary' : 'eyebrow tube-label label-on-paper'}>{label}</p>
        <Heading className={dark ? 'display-heading lit-heading' : 'display-heading'}>{title}</Heading>
        <span className="tube-rule" aria-hidden="true" />
        {description && <p className={dark ? 'heading-intro text-paper' : 'heading-intro text-muted'}>{description}</p>}
      </header>
    </Reveal>
  );
}
