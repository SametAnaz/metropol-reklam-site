import ContactDetails from '../ui/ContactDetails';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import ContactForm from './ContactForm';
import { contact } from '../../lib/siteContent';

export default function Contact({ innerPage = false }) {
  return (
    <section id="contact" className="section-space bg-paper-raised border-t border-line">
      <div className="work-container">
        <SectionHeading label="İletişim" title="Bize Ulaşın" description={innerPage ? undefined : "Profesyonel reklam çözümleri için bize ulaşın"} />
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div><h3 className="tile-title mb-4">İletişim Bilgileri</h3><ContactDetails /></div>
          <div className="min-w-0 border border-line bg-paper-raised p-4 md:p-8"><ContactForm /></div>
        </div>
        <Reveal className="mt-12">
          <h3 className="tile-title mb-4">Bizi Ziyaret Edin</h3>
          <iframe src="https://maps.google.com/maps?q=37.73802538464112,27.29327684619427&hl=tr&z=16&output=embed"
            className="aspect-video max-h-[450px] w-full border border-line" allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" title="Metropol Reklam Konum - Kuşadası, Aydın" />
          <Button className="mt-4" href={contact.maps} variant="outline" target="_blank" rel="noopener noreferrer">Google Maps'te Aç</Button>
        </Reveal>
      </div>
    </section>
  );
}
