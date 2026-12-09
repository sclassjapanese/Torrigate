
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
        <Link href="/" className="brand" aria-label="Torrigate Beranda">
          <Image
            src="/images/logo-torrigate.png"
            alt="Torrigate - Your Gateway to Japan"
            width={180}
            height={60}
            priority
            className="brand-logo"
            style={{
              width: '180px',
              height: 'auto',
              objectFit: 'contain',
            }}
          />
        </Link>

        <nav>
          {links.map((x) => (
            <Link key={x.href} href={x.href}>
              {x.label}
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
