import Link from 'next/link';
import Image from 'next/image';
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { contact, navigation } from '../../lib/siteContent';
import ContactDetails from './ContactDetails';

export default function Footer() {
  return (
    <footer className="site-footer border-t-[3px] border-primary bg-ink text-paper">
      <div className="work-container">
        <div className="grid gap-10 py-14 md:grid-cols-[1fr_0.7fr_1.35fr]">
          <div>
            <Link href="/" className="flex items-center gap-3 font-display text-3xl font-bold">
              <Image src="/metropol_logo2_500x500.png" alt="Metropol Reklam Logo" width={1000} height={200} className="h-10 w-auto" />
            </Link>
            <p className="my-4 max-w-xs">Profesyonel tabela, dijital baskı ve reklam çözümleri ile markanızı öne çıkarıyoruz.</p>
            <div className="footer-social flex gap-2">
              <a aria-label="Instagram" href="https://www.instagram.com/metropolreklam2020/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a aria-label="WhatsApp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
              <a aria-label="Email" href={`mailto:${contact.email}`}><FaEnvelope /></a>
            </div>
          </div>
          <div>
            <h2>Sayfalar</h2>
            <ul>{[...navigation, ['/#services', 'Hizmetlerimiz']].map(([href, label]) =>
              <li key={href}><Link href={href}>{label}</Link></li>
            )}</ul>
          </div>
          <div><h2>İletişim Bilgilerimiz</h2><ContactDetails footer /></div>
        </div>
        <div className="border-t border-line-dark py-6 text-sm">
          <p>© {new Date().getFullYear()} Metropol Reklam. Tüm hakları saklıdır.</p>
          <p>Profesyonel reklam çözümleri ile markanızı güçlendiriyoruz.</p>
          <div className="flex flex-wrap gap-x-5"><Link href="/privacy-policy">Gizlilik Politikası</Link><Link href="/privacy-policy-en">Privacy Policy</Link></div>
          <p className="flex flex-wrap items-center gap-x-3 border-t border-line-dark pr-16 pt-2">
            Tasarım ve geliştirme:
            <a href="https://sametanaz.com" target="_blank" rel="noopener noreferrer">Samet Anaz</a> |
            <a href="https://github.com/SametAnaz" target="_blank" rel="noopener noreferrer">GitHub</a> |
            <a href="https://www.linkedin.com/in/samet-anaz-995349291/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
