import { contact } from '../../lib/siteContent';

export default function ContactDetails({ footer = false }) {
  return (
    <dl className={`contact-details ${footer ? 'on-dark' : ''}`}>
      <div><dt>Adres</dt><dd><a href={contact.maps}>{contact.address}</a></dd></div>
      <div><dt>Telefon</dt><dd><a href={contact.tel}>{contact.phone}</a></dd></div>
      <div><dt>{footer ? 'Email' : 'E-posta'}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
      <div><dt>Çalışma Saatleri</dt><dd>{footer ? contact.footerHours : contact.hours}<br />{contact.sunday}</dd></div>
    </dl>
  );
}
