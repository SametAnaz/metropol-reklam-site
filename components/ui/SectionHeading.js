export default function SectionHeading({ label, title, description, dark, as: Heading = 'h2' }) {
  return (
    <header className="mb-8">
      <p className={`eyebrow ${dark ? 'text-primary' : 'text-muted'}`}>{label}</p>
      <Heading className={`display-heading mt-3 border-b border-primary pb-4 ${dark ? 'lit-heading' : ''}`}>{title}</Heading>
      {description && <p className={`mt-4 max-w-2xl text-lg ${dark ? 'text-paper' : 'text-muted'}`}>{description}</p>}
    </header>
  );
}
