import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { EVENTS_WE_SERVE, SITE_BRAND } from '../data/coffeeSiteData';

interface SiteHeaderProps {
  onQuoteClick: () => void;
  onSelectEvent: (eventTitle: string) => void;
}

export function SiteHeader({ onQuoteClick, onSelectEvent }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const pickEvent = (title: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectEvent(title);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[hsl(var(--line))] bg-[hsl(var(--cream)/0.96)] backdrop-blur-md'
          : 'border-b border-transparent bg-[hsl(var(--cream)/0.82)] backdrop-blur-sm'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-[hsl(var(--espresso))] focus:px-4 focus:py-2 focus:text-sm focus:text-[hsl(var(--cream))]"
      >
        Ir para o conteúdo
      </a>

      <div className="wrap flex h-[74px] items-center justify-between gap-6">
        <a
          href="#top"
          className="group flex items-center gap-3 no-underline whitespace-nowrap shrink-0"
        >
          <span className="h-10 w-10 rounded-full overflow-hidden bg-black shrink-0 border border-[hsl(var(--crema)/0.5)]">
            <img
              src={SITE_BRAND.logo}
              alt="Logótipo Coffee Líria"
              className="w-full h-full object-cover scale-110"
            />
          </span>
          <span className="font-display text-[1.45rem] font-medium leading-none text-[hsl(var(--espresso))]">
            {SITE_BRAND.name}
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[0.9rem] font-medium text-[hsl(var(--espresso))]"
        >
          <a href="#como-funciona" className="link-u whitespace-nowrap shrink-0">
            Como funciona
          </a>
          <a href="#pacotes" className="link-u whitespace-nowrap shrink-0">
            Pacotes
          </a>
          <a href="#parcerias" className="link-u whitespace-nowrap shrink-0">
            Parcerias
          </a>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-[hsl(var(--crema))] transition-colors"
            >
              Eventos
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[320px] rounded-xl border border-[hsl(var(--line))] bg-[hsl(var(--paper))] p-2 shadow-xl">
                <ul className="max-h-[420px] overflow-y-auto divide-y divide-[hsl(var(--line)/0.35)]">
                  {EVENTS_WE_SERVE.map((ev) => (
                    <li key={ev.slug}>
                      <button
                        type="button"
                        onClick={() => pickEvent(ev.title)}
                        className="w-full px-3.5 py-2.5 text-left rounded-lg hover:bg-[hsl(var(--cream-deep)/0.7)] transition-colors flex items-baseline gap-3 cursor-pointer"
                      >
                        <span className="text-xs text-[hsl(var(--crema))] tabular-nums">
                          {ev.num}
                        </span>
                        <span className="text-sm font-medium text-[hsl(var(--espresso))]">
                          {ev.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <a href="#galeria" className="link-u whitespace-nowrap shrink-0">
            Galeria
          </a>
          <a href="#faq" className="link-u whitespace-nowrap shrink-0">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onQuoteClick}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-[0.88rem] font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pedir Orçamento
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[hsl(var(--espresso))] hover:bg-[hsl(var(--cream-deep))] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[hsl(var(--line))] bg-[hsl(var(--paper))]">
          <nav
            aria-label="Navegação móvel"
            className="wrap py-4 flex flex-col max-h-[80vh] overflow-y-auto"
          >
            {[
              { label: 'Como funciona', href: '#como-funciona' },
              { label: 'Pacotes', href: '#pacotes' },
              { label: 'Parcerias', href: '#parcerias' },
              { label: 'Eventos', href: '#eventos' },
              { label: 'Galeria', href: '#galeria' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[hsl(var(--espresso))] border-b border-[hsl(var(--line)/0.5)]"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="mt-4 min-h-[44px] w-full rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors cursor-pointer"
            >
              Pedir Orçamento
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
