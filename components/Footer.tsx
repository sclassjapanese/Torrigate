
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link
            href="/"
            className="brand footer-brand"
            aria-label="Torrigate Beranda"
          >
            <Image
              src="/images/logo-torrigate.png"
              alt="Torrigate - Your Gateway to Japan"
              width={180}
              height={60}
              style={{
                width: '180px',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          </Link>

          <p>
            Media informasi dan edukasi seputar Jepang untuk masyarakat
            Indonesia.
          </p>
        </div>

        <div>
          <b>Jelajahi</b>
          <Link href="/tentang">Tentang Kami</Link>
          <Link href="/fokus-informasi">Fokus Informasi</Link>
          <Link href="/artikel">Artikel</Link>
        </div>

        <div>
          <b>Terhubung</b>
          <a
            href="https://www.instagram.com/torrigate.id/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram @torrigate.id ↗
          </a>
          <Link href="/kontak">Kontak</Link>
        </div>
      </div>

      <div className="container disclaimer">
        <p>
          <b>Catatan:</b> Torrigate merupakan media berbagi informasi dan
          edukasi. Torrigate bukan lembaga pelatihan kerja, agen perekrutan,
          penyalur tenaga kerja, maupun penyelenggara pemberangkatan ke Jepang.
          Informasi yang dipublikasikan bukan penawaran pekerjaan atau jaminan
          keberangkatan.
        </p>

        <span>
          © {new Date().getFullYear()} Torrigate. Hak cipta dilindungi.
        </span>
      </div>
    </footer>
  );
}
