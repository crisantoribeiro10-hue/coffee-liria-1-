import { useState } from 'react';
import { ArrowRight, Eye, X } from 'lucide-react';
import { PACKAGES, PackageItem } from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

interface PackagesGridSectionProps {
  onSelectPackage: (packageTitle: string) => void;
}

export function PackagesGridSection({ onSelectPackage }: PackagesGridSectionProps) {
  const [flyerModal, setFlyerModal] = useState<PackageItem | null>(null);

  return (
    <section id="pacotes" className="bg-[hsl(var(--cream-deep))] py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[hsl(var(--line))]">
          <div>
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Pacotes Coffee Líria</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))] text-balance">
              Quantidades claras. Serviço cuidadoso.
            </h2>
          </div>

          <a
            href="#orcamento"
            className="link-u text-sm font-medium text-[hsl(var(--espresso))] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Pedir orçamento personalizado
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl p-6 border transition-colors ${
                pkg.popular
                  ? 'bg-[hsl(var(--paper))] border-[hsl(var(--espresso))]'
                  : 'bg-[hsl(var(--paper)/0.9)] border-[hsl(var(--line))] hover:border-[hsl(var(--espresso)/0.45)]'
              }`}
            >
              <div>
                <p className="text-xs text-[hsl(var(--muted))] tabular-nums">
                  {pkg.popular && (
                    <span className="font-semibold text-[hsl(var(--crema))] mr-1.5">
                      Mais requisitado ·
                    </span>
                  )}
                  {pkg.guestsMeta}
                </p>

                <h3 className="mt-2.5 font-display text-[1.75rem] leading-[1.15] font-medium text-[hsl(var(--espresso))]">
                  {pkg.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted))]">
                  {pkg.subtitle}
                </p>

                <ul className="mt-5 pt-4 border-t border-[hsl(var(--line))] space-y-2 text-sm text-[hsl(var(--espresso))]">
                  {pkg.items.map((line) => (
                    <li
                      key={`${pkg.id}-${line.label}`}
                      className="flex items-baseline gap-2.5"
                    >
                      <span className="font-medium text-[hsl(var(--crema))] tabular-nums min-w-[2.1rem]">
                        {line.qty}
                      </span>
                      <span>{line.label}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-[hsl(var(--line)/0.6)] text-xs font-medium text-[hsl(var(--espresso-soft))]">
                  {pkg.obs}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.title)}
                  className={`min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    pkg.popular
                      ? 'bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] hover:bg-[hsl(var(--espresso-soft))]'
                      : 'border border-[hsl(var(--espresso)/0.25)] text-[hsl(var(--espresso))] hover:bg-[hsl(var(--espresso))] hover:text-[hsl(var(--cream))]'
                  }`}
                >
                  Solicitar este pacote
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                {pkg.flyerImage && (
                  <button
                    type="button"
                    onClick={() => setFlyerModal(pkg)}
                    className="min-h-[36px] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[hsl(var(--muted))] hover:text-[hsl(var(--espresso))] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Ver arte oficial
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-[hsl(var(--muted))]">
          Os valores são confirmados de forma rápida pelo WhatsApp (<strong className="text-[hsl(var(--espresso))] tabular-nums">927 332 893</strong>) ou e-mail conforme a data, cidade e necessidades específicas do evento.
        </p>
      </div>

      {flyerModal && flyerModal.flyerImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Arte oficial — ${flyerModal.title}`}
          className="fixed inset-0 z-50 bg-[hsl(var(--night)/0.9)] flex items-center justify-center p-4 md:p-8"
          onClick={() => setFlyerModal(null)}
        >
          <div
            className="relative max-w-[540px] w-full flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[hsl(var(--cream))]">
              <p className="font-display text-xl">{flyerModal.title}</p>
              <button
                type="button"
                onClick={() => setFlyerModal(null)}
                aria-label="Fechar imagem"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[hsl(var(--cream)/0.14)] hover:bg-[hsl(var(--cream)/0.24)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-black max-h-[80vh]">
              <ResilientImage
                src={flyerModal.flyerImage}
                alt={`Arte promocional oficial ${flyerModal.title} Coffee Líria`}
                fallbackTitle={flyerModal.title}
                className="w-full h-full max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
