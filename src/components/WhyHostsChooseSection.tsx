import { IMAGES, WHY_HOSTS_CHOOSE_US } from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

export function WhyHostsChooseSection() {
  return (
    <section
      id="diferenciais"
      className="border-y border-[hsl(var(--line))] bg-[hsl(var(--paper))] py-20 md:py-28"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <figure className="h-full flex flex-col">
              <div className="flex-1 min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[hsl(var(--cream-deep))]">
                <ResilientImage
                  src={IMAGES.jarsAndBooklet}
                  alt="Potes de café cremoso Coffee Líria, chávena oficial, saqueta de açúcar e material da marca"
                  fallbackTitle="Coffee Líria — Identidade da marca"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[hsl(var(--muted))]">
                Potes de café cremoso, loiça, açúcar e identidade própria Coffee Líria
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">
              Por que anfitriões e marcas nos escolhem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.95rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))] text-balance">
              Hospitalidade com a credibilidade da Coffee Líria.
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-[hsl(var(--line))] pt-8">
              {WHY_HOSTS_CHOOSE_US.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-xl font-medium text-[hsl(var(--espresso))]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[hsl(var(--muted))]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
