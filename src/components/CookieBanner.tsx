import { Settings2, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';

export interface CookiePreferences {
  necessary: boolean;
  maps: boolean;
  analytics: boolean;
  savedAt: string;
}

interface CookieBannerProps {
  openBanner: boolean;
  openSettings: boolean;
  preferences: CookiePreferences;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onCloseSettings: () => void;
  onOpenSettings: () => void;
  onOpenPrivacy: () => void;
}

export default function CookieBanner({
  openBanner,
  openSettings,
  preferences,
  onSavePreferences,
  onCloseSettings,
  onOpenSettings,
  onOpenPrivacy,
}: CookieBannerProps) {
  const [mapsEnabled, setMapsEnabled] = useState(preferences.maps);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(preferences.analytics);

  function save(maps: boolean, analytics: boolean) {
    onSavePreferences({
      necessary: true,
      maps,
      analytics,
      savedAt: new Date().toISOString(),
    });
    onCloseSettings();
  }

  if (!openBanner && !openSettings) return null;

  return (
    <>
      {openBanner && !openSettings ? (
        <aside
          aria-label="Preferințe cookie-uri"
          className="fixed inset-x-3 bottom-[76px] z-50 mx-auto max-w-4xl rounded-2xl border border-white/15 bg-forge/95 p-4 text-white shadow-2xl backdrop-blur-md sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-walnut-soft" aria-hidden="true" />
                Respectăm confidențialitatea (GDPR)
              </p>
              <p className="text-xs leading-relaxed text-stone-300">
                Folosim exclusiv stocare locală pentru preferințe. Harta Google Maps se încarcă doar
                cu acordul tău.{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="font-semibold text-white underline underline-offset-2"
                >
                  Detalii GDPR
                </button>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:border-white/40"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Setări
              </button>
              <button
                type="button"
                onClick={() => save(false, false)}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-white/40"
              >
                Doar necesare
              </button>
              <button
                type="button"
                onClick={() => save(true, false)}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-walnut px-4 py-1.5 text-xs font-semibold text-white hover:bg-walnut-hover"
              >
                Acceptă tot
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {openSettings ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Setări cookie-uri"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forge/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-border-timber bg-sheet p-5 text-ink-main shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-border-timber pb-3">
              <h2 className="font-display text-lg font-bold">Preferințe cookie-uri</h2>
              <button
                type="button"
                onClick={onCloseSettings}
                aria-label="Închide setările"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-timber hover:bg-plaster"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3 rounded-xl border border-border-timber bg-plaster p-3.5">
                <div>
                  <p className="font-semibold">Necesare (activ)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Păstrează selecțiile modelului și acordul GDPR.
                  </p>
                </div>
                <input type="checkbox" checked readOnly className="mt-1 h-4 w-4 accent-walnut" />
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-border-timber bg-plaster p-3.5">
                <div>
                  <p className="font-semibold">Google Maps Valea Lupului</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Permite afișarea hărții pentru showroom-ul din Str. Privighetoarea nr. 5.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={mapsEnabled}
                  onChange={(e) => setMapsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-walnut"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-border-timber bg-plaster p-3.5">
                <div>
                  <p className="font-semibold">Statistici trafic (inactiv în demo)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Acest demo nu încarcă scripturi externe de tracking.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-walnut"
                />
              </label>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={onCloseSettings}
                className="min-h-[42px] rounded-xl border border-border-timber px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink-main"
              >
                Anulează
              </button>
              <button
                type="button"
                onClick={() => save(mapsEnabled, analyticsEnabled)}
                className="min-h-[42px] rounded-xl bg-walnut px-4 py-2 text-xs font-semibold text-white hover:bg-walnut-hover"
              >
                Salvează preferințele
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
