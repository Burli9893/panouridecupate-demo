import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import rawCatalog from './modelsCatalogTypesHelper';
import { FINISH_SWATCHES } from '../data/panouriData';
import { useReveal } from '../hooks/useReveal';

export interface ModelItem {
  id: string;
  code: string;
  file: string;
  width: number;
  height: number;
  orientation: 'vertical' | 'compact';
}

type ModelFilter = 'toate' | 'vertical' | 'compact';

const INITIAL_COUNT = 12;
const STEP_COUNT = 24;

export default function ModelsCatalogSection({
  selectedModelCode,
  onChooseModel,
}: {
  selectedModelCode: string;
  onChooseModel: (code: string) => void;
}) {
  const [filter, setFilter] = useState<ModelFilter>('toate');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_COUNT);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [previewFrameColor, setPreviewFrameColor] = useState(FINISH_SWATCHES[0].frameHex);
  const { ref, visible } = useReveal<HTMLElement>();

  const models = rawCatalog as ModelItem[];

  const counts = useMemo(() => {
    const vertical = models.filter((m) => m.orientation === 'vertical').length;
    const compact = models.filter((m) => m.orientation === 'compact').length;
    return { all: models.length, vertical, compact };
  }, [models]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace('#', '');
    return models.filter((m) => {
      if (filter !== 'toate' && m.orientation !== filter) return false;
      if (q && !m.id.includes(q) && !m.code.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [models, filter, query]);

  const shown = query.trim() ? filtered : filtered.slice(0, visibleLimit);

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeLightbox = lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  const FILTER_TABS: Array<{ id: ModelFilter; label: string }> = [
    { id: 'toate', label: `Toate (${counts.all})` },
    { id: 'vertical', label: `Pereți despărțitori (${counts.vertical})` },
    { id: 'compact', label: `Panouri perete (${counts.compact})` },
  ];

  return (
    <section
      id="modele"
      ref={ref}
      className="border-b border-border-timber bg-plaster py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-border-timber pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Catalog complet: {counts.all} modele de panouri traforate
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Caută rapid după numărul modelului sau filtrează între formate verticale înalte și
              panouri compacte. Apasă pe orice model pentru previzualizare și cerere de ofertă.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează modelele de panouri CNC"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {FILTER_TABS.map((t) => {
              const active = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(t.id);
                    setVisibleLimit(INITIAL_COUNT);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-forge text-white'
                      : 'border border-border-timber bg-sheet text-ink-muted hover:text-ink-main'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Quick Status Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLightboxIdx(null);
              }}
              placeholder="Caută cod model (ex. 015, 108, 240)..."
              aria-label="Caută model după număr"
              className="min-h-[44px] w-full rounded-xl border border-border-timber bg-sheet pl-10 pr-4 text-sm text-ink-main placeholder:text-ink-muted focus:border-walnut focus:outline-none"
            />
          </div>

          <p className="tabular-data text-xs text-ink-muted">
            Afișate {shown.length} din {filtered.length} modele disponibile
          </p>
        </div>

        {/* Catalog Grid */}
        {shown.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border-timber bg-sheet p-8 text-center text-sm text-ink-muted">
            Nu am găsit niciun model cu codul căutat. Șterge căutarea pentru a explora toate cele{' '}
            {counts.all} modele.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-5">
            {shown.map((model, idx) => {
              const isSelected = selectedModelCode === model.code;
              return (
                <article
                  key={model.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-sheet p-2.5 transition-all hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-walnut ring-1 ring-walnut'
                      : 'border-border-timber hover:border-walnut/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Deschide ${model.code}`}
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-plaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
                  >
                    <img
                      src={model.file}
                      alt={`${model.code} — panou decorativ traforat CNC Woodwork Decor Iași`}
                      width={model.width}
                      height={model.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-forge/80 text-white opacity-80 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <div>
                      <p className="tabular-data font-display text-sm font-bold text-ink-main">
                        {model.code}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {model.orientation === 'vertical' ? 'Vertical înalt' : 'Compact / Perete'}
                      </p>
                    </div>
                    <a
                      href="#formular-oferta"
                      onClick={() => onChooseModel(model.code)}
                      aria-label={`Cere ofertă pentru ${model.code}`}
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSelected
                          ? 'border-walnut bg-walnut text-white'
                          : 'border-border-timber bg-plaster text-ink-main hover:border-walnut hover:bg-walnut hover:text-white'
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Load More / Collapse Controls */}
        {!query.trim() && filtered.length > INITIAL_COUNT ? (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {visibleLimit < filtered.length ? (
              <>
                <button
                  type="button"
                  onClick={() => setVisibleLimit((v) => Math.min(filtered.length, v + STEP_COUNT))}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-forge px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forge-soft"
                >
                  Încarcă încă {Math.min(STEP_COUNT, filtered.length - visibleLimit)} modele
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filtered.length)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-border-timber bg-sheet px-5 py-2.5 text-sm font-semibold text-ink-main transition-colors hover:border-walnut hover:text-walnut"
                >
                  Afișează toate ({filtered.length})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleLimit(INITIAL_COUNT)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-border-timber bg-sheet px-6 py-2.5 text-sm font-semibold text-ink-main transition-colors hover:border-walnut"
              >
                Restrânge catalogul
              </button>
            )}
          </div>
        ) : null}
      </div>

      {/* Model Lightbox + Finish Frame Switcher + 1-Click Quote Pre-fill */}
      {activeLightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.code}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forge/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-forge-soft text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="tabular-data font-display text-base font-bold">
                  {activeLightbox.code}
                </p>
                <p className="text-xs text-stone-300">
                  MDF de mare densitate · Debitare CNC personalizată la dimensiune
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Închide previzualizarea"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 bg-forge p-5">
              <div
                className="rounded-xl p-3 shadow-lg transition-colors"
                style={{ backgroundColor: previewFrameColor }}
              >
                <img
                  src={activeLightbox.file}
                  alt={activeLightbox.code}
                  className="max-h-[54vh] w-auto rounded bg-white object-contain p-2"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="text-stone-300">Simulare ramă:</span>
                {FINISH_SWATCHES.slice(0, 4).map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setPreviewFrameColor(sw.panelHex)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-forge-soft px-2.5 py-1 text-xs text-white hover:border-white/40"
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/30"
                      style={{ backgroundColor: sw.panelHex }}
                      aria-hidden="true"
                    />
                    {sw.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null ? 0 : (i - 1 + filtered.length) % filtered.length
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Înapoi
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i === null ? 0 : (i + 1) % filtered.length))
                  }
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
                >
                  Înainte
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href="#formular-oferta"
                onClick={() => {
                  onChooseModel(activeLightbox.code);
                  setLightboxIdx(null);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-walnut px-4 py-2 font-semibold text-white hover:bg-walnut-hover"
              >
                <span>Solicită ofertă pentru {activeLightbox.code}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
