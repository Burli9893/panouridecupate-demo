import { ArrowDownRight, Grid, Layers, Palette, Truck } from 'lucide-react';
import { PointerEvent, useState } from 'react';
import { COMPANY_INFO } from '../data/panouriData';
import { LiveScheduleStatus } from '../utils/schedule';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
  totalModels: number;
}

const MARQUEE_SPECS = [
  '282 modele decorative traforate CNC',
  'MDF de mare densitate rezistent în timp',
  'Peste 300 de culori RAL personalizate',
  'Pereți despărțitori lemn & oțel industrial',
  'Transport gratuit peste 3.000 lei în toată țara',
  'Showroom Valea Lupului · Str. Privighetoarea nr. 5',
];

export default function Hero({ scheduleStatus, totalModels }: HeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * 10 * 10) / 10,
      y: Math.round(relY * 7 * 10) / 10,
    });
  }

  function handlePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      id="acasa"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-border-timber bg-plaster text-ink-main"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 65% 60% at 80% 24%, rgba(140, 83, 39, 0.08) 0%, rgba(246, 243, 238, 0) 68%)',
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column (Immediate Paint) */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-timber bg-sheet px-3.5 py-1.5 text-xs text-ink-main">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-walnut'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">{scheduleStatus.statusLabel}</span>
            <span className="text-ink-muted">· Valea Lupului, Iași</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.07] tracking-tight text-ink-main sm:text-5xl">
            {COMPANY_INFO.headline}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:mt-5 sm:text-lg">
            {COMPANY_INFO.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#formular-oferta"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-walnut px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-walnut-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>Solicită ofertă personalizată</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#modele"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border-timber bg-sheet px-5 py-3 text-sm font-semibold text-ink-main transition-colors hover:border-walnut hover:text-walnut sm:w-auto"
            >
              <Grid className="h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
              <span className="tabular-data">Explorează {totalModels} modele</span>
            </a>
          </div>

          {/* Grounded Manufacturing Specs */}
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border-timber pt-6 sm:gap-5">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Layers className="h-3.5 w-3.5 shrink-0 text-walnut" aria-hidden="true" />
                <span>Catalog real</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                {totalModels} Modele
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Palette className="h-3.5 w-3.5 shrink-0 text-walnut" aria-hidden="true" />
                <span>Personalizare</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                300+ Culori
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Truck className="h-3.5 w-3.5 shrink-0 text-walnut" aria-hidden="true" />
                <span>Livrare 0 lei</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-lg font-bold text-ink-main sm:text-xl">
                &gt; 3.000 lei
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Timber + Steel Framed Showcase */}
        <div className="lg:col-span-6">
          <div
            className="rounded-3xl border border-forge/15 bg-forge p-3.5 text-white shadow-2xl sm:p-4"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-forge-soft">
              <img
                src="./images/hero-interior-divider.webp"
                alt="Perete despărțitor decorativ traforat CNC din lemn de stejar cu ramă metalică industrială"
                width={1200}
                height={900}
                fetchPriority="high"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-forge-soft/90 px-4 py-3 text-xs">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  MDF de mare densitate &amp; Rame oțel vopsit
                </p>
                <p className="mt-0.5 text-stone-300">
                  Orice formă și dimensiune · Livrare în toată România
                </p>
              </div>
              <span className="tabular-data rounded-lg border border-white/15 bg-forge px-2.5 py-1 text-stone-200">
                CUI {COMPANY_INFO.cui}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Industrial Timber Marquee Strip */}
      <div className="marquee-wrap overflow-hidden border-t border-border-timber bg-birch py-3">
        <div className="marquee-track flex items-center gap-8 text-xs font-medium text-ink-main sm:text-sm">
          {MARQUEE_SPECS.map((item) => (
            <span
              key={`p1-${item}`}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-walnut" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
          {MARQUEE_SPECS.map((item) => (
            <span
              key={`p2-${item}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-walnut" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
