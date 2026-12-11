import { FaWhatsapp } from 'react-icons/fa';
import { contact } from '../../lib/siteContent';

export default function WhatsAppButton() {
  const message = encodeURIComponent('Merhaba, bilgi almak istiyorum.');
  return (
    <a href={`${contact.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geçin" className="grid h-[52px] w-[52px] place-items-center rounded bg-[#25D366] text-ink">
      <FaWhatsapp size={28} aria-hidden="true" />
    </a>
  );
}
