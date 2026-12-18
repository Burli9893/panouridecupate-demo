import { useEffect, useState } from 'react';
import AboutShowroomSection from './components/AboutShowroomSection';
import ApplicationsSection from './components/ApplicationsSection';
import ContactSection from './components/ContactSection';
import CookieBanner, { CookiePreferences } from './components/CookieBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import LegalModal, { LegalTab } from './components/LegalModal';
import MobileActionBar from './components/MobileActionBar';
import ModelsCatalogSection from './components/ModelsCatalogSection';
import modelsCatalog from './components/modelsCatalogTypesHelper';
import { COMPANY_INFO, ProductApplication } from './data/panouriData';
import { useScrollProgress } from './hooks/useReveal';
import { getLiveScheduleStatus } from './utils/schedule';

const COOKIE_STORAGE_KEY = 'panouridecupate_cookie_consent_v1';

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  maps: false,
  analytics: false,
  savedAt: '',
};

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedModelCode, setSelectedModelCode] = useState<string>('');
  const [selectedFinishName, setSelectedFinishName] = useState<string>('');
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(DEFAULT_PREFS);
  const [showBanner, setShowBanner] = useState(false);
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState(() => getLiveScheduleStatus());
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        setCookiePrefs({
          necessary: true,
          maps: Boolean(parsed.maps),
          analytics: Boolean(parsed.analytics),
          savedAt: parsed.savedAt || new Date().toISOString(),
        });
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    const timer = window.setInterval(() => {
      setScheduleStatus(getLiveScheduleStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  function savePreferences(next: CookiePreferences) {
    setCookiePrefs(next);
    setShowBanner(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  }

  function handleAllowMaps() {
    savePreferences({
      ...cookiePrefs,
      necessary: true,
      maps: true,
      savedAt: new Date().toISOString(),
    });
  }

  function handleSelectProduct(product: ProductApplication) {
    setSelectedProductId(product.id);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-plaster pb-16 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-walnut focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Sari la conținutul principal
      </a>

      <Header scheduleStatus={scheduleStatus} scrollProgress={scrollProgress} />

      <main id="main-content">
        <Hero scheduleStatus={scheduleStatus} totalModels={modelsCatalog.length} />
        <ApplicationsSection
          selectedProductId={selectedProductId}
          onSelectProduct={handleSelectProduct}
          selectedFinishName={selectedFinishName}
          onSelectFinishName={setSelectedFinishName}
        />
        <ModelsCatalogSection
          selectedModelCode={selectedModelCode}
          onChooseModel={setSelectedModelCode}
        />
        <AboutShowroomSection />
        <ContactSection
          selectedProductId={selectedProductId}
          onSelectProductId={setSelectedProductId}
          selectedModelCode={selectedModelCode}
          onSelectModelCode={setSelectedModelCode}
          selectedFinishName={selectedFinishName}
          onSelectFinishName={setSelectedFinishName}
          mapsAllowed={cookiePrefs.maps}
          onAllowMaps={handleAllowMaps}
          onOpenPrivacy={() => setLegalTab('gdpr')}
          scheduleStatus={scheduleStatus}
        />
      </main>

      <footer className="border-t border-white/10 bg-forge py-10 text-xs text-stone-300">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#acasa"
              aria-label="Înapoi sus — Panouri Decupate"
              className="shrink-0 rounded-xl bg-white px-2.5 py-1.5 shadow-sm"
            >
              <img
                src="./images/logo.png"
                alt="Sigla Metal & Lemn — Panouri Decupate"
                width={26}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </a>
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-white">
                {COMPANY_INFO.legalName} · {COMPANY_INFO.domainDisplay}
              </p>
              <p>
                {COMPANY_INFO.showroomAddress} · CUI {COMPANY_INFO.cui} · Tel.{' '}
                <a href={COMPANY_INFO.phoneMainHref} className="tabular-data hover:text-white">
                  {COMPANY_INFO.phoneMainDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalTab('gdpr')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('termeni')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Termeni &amp; Condiții
            </button>
            <button
              type="button"
              onClick={() => setShowCookieSettings(true)}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Setări cookie-uri
            </button>
            <a
              href="https://anpc.ro/"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              ANPC / SAL
            </a>
          </div>
        </div>
      </footer>

      <MobileActionBar />

      <CookieBanner
        openBanner={showBanner}
        openSettings={showCookieSettings}
        preferences={cookiePrefs}
        onSavePreferences={savePreferences}
        onCloseSettings={() => setShowCookieSettings(false)}
        onOpenSettings={() => setShowCookieSettings(true)}
        onOpenPrivacy={() => setLegalTab('gdpr')}
      />

      <LegalModal tab={legalTab} onChangeTab={setLegalTab} />
    </div>
  );
}
