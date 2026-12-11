import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { signOut, useSession } from 'next-auth/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from './Button';
import { contact, navigation } from '../../lib/siteContent';

export default function Navbar() {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const toggle = useRef(null);
  const account = useRef(null);

  useEffect(() => {
    const close = () => {
      setOpen(false);
      if (account.current) account.current.open = false;
    };
    const escape = event => {
      if (event.key !== 'Escape') return;
      if (open) toggle.current?.focus();
      else if (account.current?.open) account.current.querySelector('summary').focus();
      close();
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    router.events.on('routeChangeStart', close);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      router.events.off('routeChangeStart', close);
    };
  }, [router.events, open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const header = toggle.current.closest('header');
    const siblings = [...header.parentElement.children].filter(node => node !== header && !node.inert);
    siblings.forEach(node => { node.inert = true; });
    return () => {
      document.body.style.overflow = previous;
      siblings.forEach(node => { node.inert = false; });
    };
  }, [open]);

  const Icon = open ? XMarkIcon : Bars3Icon;
  return (
    <header data-scrolled={scrolled} className="site-bar sticky top-0 z-50 border-b border-transparent bg-ink text-paper">
      <div className="work-container flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Metropol Reklam ana sayfa" onClick={() => setOpen(false)} className="flex min-h-[44px] items-center gap-2">
          <Image src="/metropol_logo2_500x500.png" alt="Metropol Reklam Logo" width={1000} height={200} priority className="h-10 w-auto" />
        </Link>
        <button ref={toggle} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}
          className="flex h-12 items-center gap-2 border border-line-dark px-3 text-sm font-semibold lg:hidden">
          <Icon className="h-5 w-5" />{open ? 'KAPAT' : 'MENÜ'}
        </button>
        <nav id="site-navigation" aria-label="Ana gezinme" className={`site-navigation ${open ? 'mobile-open' : ''}`}>
          {navigation.map(([href, label]) => (
            <Link key={href} href={href} aria-current={router.pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)} className="nav-link">{label}</Link>
          ))}
          {session && <details ref={account} className="account-menu">
            <summary>{session.user.name || session.user.email}</summary>
            <div>
              <Link href="/admin/dashboard">Yönetim Paneli</Link>
              <Link href="/settings">Ayarlar</Link>
              <Link href="/settings/change-password">Şifre Değiştir</Link>
              <button onClick={() => signOut({ callbackUrl: '/' })}>Çıkış Yap</button>
            </div>
          </details>}
          <Button href="/contact" onClick={() => setOpen(false)}>Teklif Al</Button>
          <div className="mobile-contacts lg:hidden">
            <a href={contact.tel}>{contact.phone}</a><a href={contact.whatsapp}>WhatsApp</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
