import { FOOTER_LINKS, SITE_BRAND } from '../data/coffeeSiteData';

interface SiteFooterProps {
  onQuoteClick: () => void;
}

export function SiteFooter({ onQuoteClick }: SiteFooterProps) {
  return (
    <footer className="border-t border-[hsl(var(--line))] bg-[hsl(var(--paper))] pt-16 pb-10">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[hsl(var(--line))]">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 no-underline">
              <span className="h-10 w-10 rounded-full overflow-hidden bg-black shrink-0 border border-[hsl(var(--crema)/0.5)]">
                <img
                  src={SITE_BRAND.logo}
                  alt="Logótipo Coffee Líria"
                  className="w-full h-full object-cover scale-110"
                />
              </span>
              <span className="font-display text-[1.5rem] font-medium leading-none text-[hsl(var(--espresso))]">
                {SITE_BRAND.name}
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted))] max-w-[38ch]">
              {SITE_BRAND.tagline}
            </p>

            <button
              type="button"
              onClick={onQuoteClick}
              className="mt-6 min-h-[42px] px-6 py-2 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors cursor-pointer"
            >
              Pedir Orçamento
            </button>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-lg font-medium text-[hsl(var(--espresso))]">
              Contactos &amp; Localização
            </p>
            <div className="mt-3 space-y-1.5 text-sm text-[hsl(var(--muted))]">
              <p className="text-[hsl(var(--espresso))] font-medium">
                {SITE_BRAND.coverage}
              </p>
              <p className="tabular-nums">
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${SITE_BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[hsl(var(--espresso))] transition-colors"
                >
                  {SITE_BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="hover:text-[hsl(var(--espresso))] transition-colors"
                >
                  {SITE_BRAND.email}
                </a>
              </p>
              <p>
                Instagram:{' '}
                <a
                  href={SITE_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[hsl(var(--espresso))] transition-colors"
                >
                  {SITE_BRAND.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-lg font-medium text-[hsl(var(--espresso))]">
              Explorar
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--muted))]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[hsl(var(--espresso))] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[hsl(var(--muted))]">
          <p>{SITE_BRAND.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#parcerias" className="hover:text-[hsl(var(--espresso))] transition-colors">
              Parcerias
            </a>
            <a href="#faq" className="hover:text-[hsl(var(--espresso))] transition-colors">
              Perguntas Frequentes
            </a>
            <a href="#orcamento" className="hover:text-[hsl(var(--espresso))] transition-colors">
              Reservas
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
