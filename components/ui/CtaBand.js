import Button from './Button';
import { contact } from '../../lib/siteContent';

export default function CtaBand({ title, description, action, href = '/contact', children }) {
  return (
    <section className="section-space border-y border-line-dark bg-ink text-paper">
      <div className="work-container">
        <h2 className="display-heading lit-heading max-w-4xl">{title}</h2>
        <p className="my-6 max-w-2xl text-lg">{description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button href={href} arrow>{action}</Button>
          <Button variant="outline" href={contact.tel}>{contact.phone}</Button>
          {children}
        </div>
      </div>
    </section>
  );
}
