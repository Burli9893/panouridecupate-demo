import { ArrowRight, Check, Palette } from 'lucide-react';
import { useState } from 'react';
import {
  FINISH_SWATCHES,
  PRODUCT_LINES,
  ProductApplication,
} from '../data/panouriData';
import { useReveal } from '../hooks/useReveal';

interface ApplicationsSectionProps {
  selectedProductId: string;
  onSelectProduct: (product: ProductApplication) => void;
  selectedFinishName: string;
  onSelectFinishName: (name: string) => void;
}

export default function ApplicationsSection({
  selectedProductId,
  onSelectProduct,
  selectedFinishName,
  onSelectFinishName,
}: ApplicationsSectionProps) {
  const [activeSwatchId, setActiveSwatchId] = useState<string>(FINISH_SWATCHES[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeSwatch =
    FINISH_SWATCHES.find((s) => s.id === activeSwatchId) ?? FINISH_SWATCHES[0];

  return (
    <section
      id="produse"
      ref={ref}
      className="border-b border-border-timber bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-border-timber pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Panouri decorative traforate din MDF &amp; aplicații
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
            Realizate din MDF de mare densitate pentru rezistență mecanică excelentă în timp,
            personalizabile în orice formă, dimensiune și culoare.
          </p>
        </div>

        {/* 3 Real Product Application Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PRODUCT_LINES.map((prod) => {
            const selected = selectedProductId === prod.id;
            return (
              <article
                key={prod.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  selected
                    ? 'border-walnut bg-walnut-soft/60'
                    : 'border-border-timber bg-plaster/70 hover:border-ink-muted/45 hover:bg-sheet'
                }`}
              >
                <div>
                  <span className="inline-block rounded-full border border-border-timber bg-sheet px-3 py-1 text-xs font-semibold text-walnut-deep">
                    {prod.tag}
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-bold text-ink-main">
                    {prod.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{prod.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-border-timber/80 pt-4 text-xs text-ink-main">
                    {prod.specs.map((sp) => (
                      <li key={sp} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-walnut"
                          aria-hidden="true"
                        />
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="#formular-oferta"
                    onClick={() => onSelectProduct(prod)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-forge text-white'
                        : 'border border-border-timber bg-sheet text-walnut-deep hover:border-walnut hover:bg-walnut hover:text-white'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Selectat în formular</span>
                      </>
                    ) : (
                      <>
                        <span>Solicită ofertă</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Timber & RAL Industrial Finish Simulator */}
        <div className="mt-12 grid items-center gap-8 rounded-3xl border border-border-timber bg-plaster p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-walnut-deep">
              <Palette className="h-4 w-4" aria-hidden="true" />
              <span>Simulator orientativ · Peste 300 de culori RAL disponibile</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink-main">
              Testează combinația de lemn, culoare &amp; ramă metalică
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Alege o nuanță pentru a vedea contrastul panoului traforat față de perete și profilul
              de oțel. Culoarea selectată se poate prelua direct în cererea ta de ofertă.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {FINISH_SWATCHES.map((sw) => {
                const active = sw.id === activeSwatch.id;
                const chosenForForm = selectedFinishName === `${sw.name} (${sw.code})`;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => {
                      setActiveSwatchId(sw.id);
                      onSelectFinishName(`${sw.name} (${sw.code})`);
                    }}
                    className={`flex min-h-[52px] items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                      active || chosenForForm
                        ? 'border-walnut bg-sheet shadow-sm'
                        : 'border-border-timber bg-sheet/65 hover:border-ink-muted/50'
                    }`}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-lg border border-black/15"
                      style={{ backgroundColor: sw.panelHex }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-xs font-bold text-ink-main">
                        {sw.name}
                      </span>
                      <span className="tabular-data block truncate text-xs text-ink-muted">
                        {sw.code}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Framed Sample Mockup (uses real panel geometry preview) */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl border border-border-timber p-5 transition-colors duration-300"
              style={{ backgroundColor: activeSwatch.backingHex }}
            >
              <div
                className="mx-auto max-w-[260px] rounded-xl p-3 shadow-lg transition-colors duration-300"
                style={{ backgroundColor: activeSwatch.frameHex }}
              >
                <div
                  className="overflow-hidden rounded-lg p-3 transition-colors duration-300"
                  style={{ backgroundColor: activeSwatch.panelHex }}
                >
                  <img
                    src="./images/models/model-005.webp"
                    alt={`Simulare model traforat în nuanța ${activeSwatch.name}`}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded object-cover mix-blend-multiply opacity-85"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-main">
                <span className="font-semibold">
                  {activeSwatch.name} · <span className="tabular-data">{activeSwatch.code}</span>
                </span>
                <span className="text-ink-muted">{activeSwatch.note}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
