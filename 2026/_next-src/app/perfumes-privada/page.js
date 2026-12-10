import PerfumesPrivadaLanding from '@/src/components/PerfumesPrivadaLanding';
import { PRODUCTS } from '@/src/lib/perfumes-privada-data';

const OG_IMAGE = 'https://rositarococo.com/2026/og-perfumes-pp-2026.png';
const CANONICAL = 'https://rositarococo.com/2026/perfumes-privada.html';

const TITLE = 'Perfumes con pago online | Rosita Rococo';
// Página privada: se llega solo por el link del email, no se indexa.
const DESCRIPTION = `${PRODUCTS.length} perfumes. Pagá con tarjeta, MercadoPago o transferencia con 10% OFF. Envío gratis a todo el país.`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Rosita Rococo',
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Perfumes Rosita Rococo con pago online' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function PerfumesPrivadaPage() {
  return (
    <main className="pp-landing-shell">
      <PerfumesPrivadaLanding />
    </main>
  );
}
