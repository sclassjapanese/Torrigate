
import Image from 'next/image';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang Kami' },
  { href: '/fokus-informasi', label: 'Fokus Informasi' },
  { href: '/artikel', label: 'Artikel' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">

        <Link href="/" className="brand">
          <Image
            src="/images/logo-torrigate.png"
            alt="Torrigate"
            width={180}
            height={70}
            priority
            className="header-logo"
          />
        </Link>

        <nav className="header-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          className="nav-cta"
          href="https://www.instagram.com/torrigate.id/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram ↗
        </a>

      </div>
    </header>
  );
}
