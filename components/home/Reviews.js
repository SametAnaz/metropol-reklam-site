import SectionHeading from '../ui/SectionHeading';
import ElfsightGoogleReviews from '../ui/ElfsightGoogleReviews';
import Button from '../ui/Button';

export default function Reviews({ href = "#contact" }) {
  return (
    <section className="work-container section-space">
      <SectionHeading label="Müşteri yorumları" title="Müşterilerimizin Yorumları" />
      <div className="border border-line bg-paper-raised p-4 md:p-8"><ElfsightGoogleReviews /></div>
      <p className="mb-2 mt-6 text-muted">Hizmetlerimiz hakkında daha fazla bilgi almak için bizimle iletişime geçin.</p>
      <Button href={href} variant="outline">Bize Ulaşın</Button>
    </section>
  );
}
