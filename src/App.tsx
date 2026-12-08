import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  ASSETS,
  BRANCHES,
  CUSTOMER_REVIEWS,
  ENGINEERING_ADVANTAGES,
  MODELS,
  TRUST_PILLARS,
  t,
  type Language,
} from './data/flovixData';
import { SafeImage } from './components/SafeImage';
import { WaterFlowSimulator } from './components/WaterFlowSimulator';
import { BookingSection } from './components/BookingSection';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedModel, setSelectedModel] = useState<string>(
    'Model 1: FLOVIX Sump-to-Tank'
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSelectModel = (modelValue: string) => {
    setSelectedModel(modelValue);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Subtle 3px Karnataka Heritage Accent Line (non-sticky) */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-red-700 via-amber-500 to-yellow-400"
      />

      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#"
            className="text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            FLOVIX
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#models"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Models' : 'ಮಾಡೆಲ್‌ಗಳು'}
            </a>
            <a
              href="#simulator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Live Demo' : 'ಲೈವ್ ಡೆಮೊ'}
            </a>
            <a
              href="#why-flovix"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Why FLOVIX' : 'FLOVIX ಏಕೆ?'}
            </a>
            <a
              href="#branches"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Branches' : 'ಬ್ರಾಂಚ್‌ಗಳು'}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="#booking"
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'en' ? 'Book Now' : 'ಬುಕ್ ಮಾಡಿ'}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#0B1D35] text-white border-b border-slate-800">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-8 lg:pb-20">
            {/* Hero Utility Row: Mysuru Kannadiga Provenance + Bilingual Switch */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
              <div className="text-xs sm:text-sm text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-amber-300">
                  Manufacturing &amp; Assembly: ಮೈಸೂರು ಕನ್ನಡಿಗ
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span>Head Office: ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರು (Hootagalli, Mysuru)</span>
              </div>

              {/* Tactile Bilingual Toggle */}
              <div
                role="group"
                aria-label="Language selection"
                className="inline-flex items-center p-1 bg-slate-900/90 border border-slate-700 rounded-lg self-start sm:self-auto shrink-0"
              >
                <Globe
                  className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1.5 shrink-0"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('kn')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'kn'
                      ? 'bg-white text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  ಕನ್ನಡ
                </button>
              </div>
            </div>

            {/* 2-Column Hero Split (items-stretch for balanced geometry) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-sky-300 tracking-wide mb-4">
                  {lang === 'en'
                    ? 'Zero Motherboard · All Standard Spare Parts · Easy 5-Min Repair'
                    : 'ಮದರ್‌ಬೋರ್ಡ್ ಇಲ್ಲ · ಎಲ್ಲಾ ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಲಭ್ಯ · 5 ನಿಮಿಷದಲ್ಲಿ ಸುಲಭ ರಿಪೇರಿ'}
                </p>

                <h1 className="text-[clamp(2.1rem,3.9vw,3.35rem)] leading-[1.12] font-extrabold text-white tracking-tight max-w-2xl">
                  {lang === 'en'
                    ? '100% Shock-Proof Automatic Water Controller for Karnataka Homes'
                    : 'ಕರ್ನಾಟಕದ ಮನೆಗಳಿಗೆ 100% ಶಾಕ್-ಪ್ರೂಫ್ ಆಟೋಮ್ಯಾಟಿಕ್ ವಾಟರ್ ಕಂಟ್ರೋಲರ್'}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                  {lang === 'en'
                    ? 'No fragile circuit board. Built with industrial Mean Well 24V power supply, plug-in relay, and hard-water proof float switches — proudly manufactured and assembled in Mysuru.'
                    : 'ಬೇಗ ಹಾಳಾಗುವ ಮದರ್‌ಬೋರ್ಡ್ ಇಲ್ಲ! ಇಂಡಸ್ಟ್ರಿಯಲ್ Mean Well 24V ಪವರ್ ಸಪ್ಲೈ, ಪ್ಲಗ್-ಇನ್ ರಿಲೇ ಮತ್ತು ಗಡಸು ನೀರಿಗೂ ಹಾಳಾಗದ ಫ್ಲೋಟ್ ಸ್ವಿಚ್‌ಗಳೊಂದಿಗೆ ಮೈಸೂರು ಕನ್ನಡಿಗರಿಂದ ತಯಾರಿಕೆ ಮತ್ತು ಅಸೆಂಬ್ಲಿ.'}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#models"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Choose Your Home Model'
                        : 'ನಿಮ್ಮ ಮನೆಯ ಮಾಡೆಲ್ ಆಯ್ಕೆ ಮಾಡಿ'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#why-flovix"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm sm:text-base font-semibold text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {lang === 'en' ? 'Why Buy FLOVIX?' : 'FLOVIX ಏಕೆ ಬೆಸ್ಟ್?'}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Hero Product Photography */}
              <div className="lg:col-span-5">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-white/15 bg-slate-900">
                  <SafeImage
                    src={ASSETS.heroController}
                    alt="FLOVIX wall-mounted heavy-duty automatic water level controller with LED indicators, manual bypass toggle switch, and external fuse"
                    fallbackTitle="FLOVIX Industrial Water Level Controller"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-5">
                    <p className="text-xs font-mono text-sky-300">
                      24V DC ISOLATED · MEAN WELL SMPS · MANUAL BYPASS
                    </p>
                    <p className="text-sm font-medium text-slate-100 mt-1">
                      {lang === 'en'
                        ? 'Heavy-duty ABS enclosure assembled in Hootagalli, Mysuru'
                        : 'ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರಿನಲ್ಲಿ ಅಸೆಂಬ್ಲಿ ಮಾಡಿದ ಹೆವಿ-ಡ್ಯೂಟಿ ಕಂಟ್ರೋಲರ್ ಬಾಕ್ಸ್'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Engineering Proof Strip */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {TRUST_PILLARS.map((item) => (
                <div key={item.metric} className="space-y-1">
                  <div className="text-xl sm:text-2xl font-mono tabular-nums font-bold text-sky-400">
                    {item.metric}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-snug">
                    {t(item.label, lang)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Models & Pricing Section */}
        <section id="models" className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono tracking-wide text-sky-700 mb-2">
                {lang === 'en'
                  ? 'Two Dedicated Heavy-Duty Configurations'
                  : 'ಎರಡು ಪ್ರತ್ಯೇಕ ಹೆವಿ-ಡ್ಯೂಟಿ ಮಾಡೆಲ್‌ಗಳು'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {lang === 'en'
                  ? 'Select the Right Model for Your Home'
                  : 'ನಿಮ್ಮ ಮನೆಯ ಸೆಟಪ್‌ಗೆ ಸರಿಯಾದ ಮಾಡೆಲ್ ಆಯ್ಕೆ ಮಾಡಿ'}
              </h2>
              <p className="mt-3 text-base text-slate-600">
                {lang === 'en'
                  ? 'Whether you have only a Sump or both Borewell and Sump, FLOVIX offers a purpose-built industrial controller with transparent installation pricing.'
                  : 'ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಕೇವಲ ಸಂಪ್ ಇದ್ದರೂ, ಅಥವಾ ಬೋರ್‌ವೆಲ್ + ಸಂಪ್ ಎರಡೂ ಇದ್ದರೂ FLOVIX ನಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಮಾಡೆಲ್ ಲಭ್ಯವಿದೆ.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {MODELS.map((model) => (
                <article
                  key={model.id}
                  className={`rounded-xl bg-white p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                    model.featured
                      ? 'border-2 border-sky-600 shadow-sm'
                      : 'border border-slate-200'
                  }`}
                >
                  <div>
                    {/* Clean Unboxed Kicker Metadata */}
                    <p
                      className={`text-xs font-mono font-semibold mb-2 ${
                        model.featured ? 'text-sky-700' : 'text-slate-500'
                      }`}
                    >
                      {t(model.kicker, lang)}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      {t(model.title, lang)}
                    </h3>

                    {/* Clean Horizontal Flow Sequence (No thick left accent border) */}
                    <div className="mt-5 mb-6 py-3 px-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                      {model.flowSteps.map((step, idx) => (
                        <span
                          key={step.en}
                          className="inline-flex items-center gap-2"
                        >
                          <span>{t(step, lang)}</span>
                          {idx < model.flowSteps.length - 1 && (
                            <ArrowRight
                              className="w-3.5 h-3.5 text-sky-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Feature List */}
                    <ul className="space-y-3 mb-8">
                      {model.features.map((feat) => (
                        <li
                          key={feat.en}
                          className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-sky-600 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{t(feat, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing Footer & Selection CTA */}
                  <div className="pt-6 border-t border-slate-200 space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="text-slate-600">
                          {t(model.boxLabel, lang)}
                        </span>
                        <span className="font-mono tabular-nums font-bold text-base text-slate-900 whitespace-nowrap">
                          {model.boxPrice}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="font-semibold text-slate-900">
                          {t(model.completeLabel, lang)}
                        </span>
                        <span className="font-mono tabular-nums font-extrabold text-xl text-emerald-700 whitespace-nowrap">
                          {model.completePrice}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectModel(model.selectValue)}
                      className={`w-full py-3.5 px-5 rounded-lg text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                        model.featured
                          ? 'bg-sky-600 hover:bg-sky-700 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {t(model.ctaLabel, lang)}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Mechanism Proof Simulator */}
        <WaterFlowSimulator lang={lang} onChooseModel={handleSelectModel} />

        {/* Why Buy FLOVIX — Asymmetric Hardware Bento */}
        <section id="why-flovix" className="bg-white py-16 lg:py-24 border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono tracking-wide text-sky-700 mb-2">
                {lang === 'en'
                  ? 'Built for Lifelong Serviceability'
                  : 'ಜೀವನಪೂರ್ತಿ ಸುಲಭ ನಿರ್ವಹಣೆಗಾಗಿ ವಿನ್ಯಾಸ'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {lang === 'en'
                  ? 'Why Buy FLOVIX? Six Engineering Advantages'
                  : 'FLOVIX ಏಕೆ ಖರೀದಿಸಬೇಕು? (6 ಪ್ರಮುಖ ಕಾರಣಗಳು)'}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Other controllers use cheap motherboards that become scrap after a single voltage spike. FLOVIX uses independent industrial DIN-rail parts built for lifelong, 5-minute maintenance.'
                  : 'ಬೇರೆ ಕಂಪನಿಗಳ ಕಂಟ್ರೋಲರ್‌ಗಳಲ್ಲಿ ಸಣ್ಣ ಮದರ್‌ಬೋರ್ಡ್ ಇರುತ್ತದೆ, ಹಾಳಾದರೆ ಪೂರ್ತಿ ಬಾಕ್ಸ್ ಬಿಸಾಡಬೇಕು. ಆದರೆ FLOVIX ಜೀವನಪೂರ್ತಿ ಸುಲಭವಾಗಿ ರಿಪೇರಿ ಮಾಡಿಕೊಳ್ಳುವಂತೆ ತಯಾರಿಸಲಾಗಿದೆ.'}
              </p>
            </div>

            {/* Asymmetric Bento Row 1: Internals Photo (7 cols) + Reasons 01 & 02 (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-stretch">
              <div className="lg:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 flex flex-col">
                <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
                  <SafeImage
                    src={ASSETS.internalComponents}
                    alt="Inside view of industrial DIN-rail Mean Well 24V power supply, transparent plug-in relay socket, and terminal blocks with zero motherboard"
                    fallbackTitle="Mean Well 24V SMPS + Plug-In Relay Architecture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-slate-950 text-slate-200 px-5 py-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-sky-300">
                    MEAN WELL 24V SMPS · PLUG-IN RELAY · ZERO PCB
                  </span>
                  <span className="text-slate-400">
                    {lang === 'en'
                      ? 'Every part swaps out without soldering'
                      : 'ಸಾಲ್ಡರಿಂಗ್ ಇಲ್ಲದೆ ಪ್ರತಿ ಭಾಗವನ್ನೂ ಬದಲಾಯಿಸಬಹುದು'}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                {ENGINEERING_ADVANTAGES.slice(0, 2).map((adv) => (
                  <div
                    key={adv.index}
                    className="flex-1 rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-mono font-semibold text-emerald-800 mb-2">
                        {adv.index}. {t(adv.specNote, lang)}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900">
                        {t(adv.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                        {t(adv.description, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Asymmetric Bento Row 2: Float Switch Photo + Reason 04 (5 cols) + Reasons 03 & 05 (7 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-stretch">
              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
                <div className="h-52 sm:h-60 overflow-hidden bg-slate-200">
                  <SafeImage
                    src={ASSETS.floatSwitch}
                    alt="Sealed heavy-duty rubber-cable float level switch with counterweight on stone surface"
                    fallbackTitle="Hard-Water Proof Sealed Float Switch"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono font-semibold text-sky-700 mb-2">
                      {ENGINEERING_ADVANTAGES[3].index}.{' '}
                      {t(ENGINEERING_ADVANTAGES[3].specNote, lang)}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900">
                      {t(ENGINEERING_ADVANTAGES[3].title, lang)}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {t(ENGINEERING_ADVANTAGES[3].description, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                {[ENGINEERING_ADVANTAGES[2], ENGINEERING_ADVANTAGES[4]].map(
                  (adv) => (
                    <div
                      key={adv.index}
                      className="flex-1 rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-7 flex flex-col justify-center"
                    >
                      <p className="text-xs font-mono font-semibold text-sky-700 mb-2">
                        {adv.index}. {t(adv.specNote, lang)}
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {t(adv.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {t(adv.description, lang)}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Asymmetric Bento Row 3: Reason 06 Mysuru Heritage + Local Home Photo */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-mono font-semibold text-amber-700 mb-2">
                  {ENGINEERING_ADVANTAGES[5].index}.{' '}
                  {t(ENGINEERING_ADVANTAGES[5].specNote, lang)}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t(ENGINEERING_ADVANTAGES[5].title, lang)}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {t(ENGINEERING_ADVANTAGES[5].description, lang)}
                </p>
              </div>
              <div className="lg:col-span-5 min-h-[220px] bg-slate-200">
                <SafeImage
                  src={ASSETS.mysuruHome}
                  alt="Clean residential water pump and overhead tank piping installation in a Mysuru home"
                  fallbackTitle="Mysuru Home Water Automation Installation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Reviews Section (Adjacent Proof) */}
        <section id="reviews" className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono tracking-wide text-sky-700 mb-2">
                {lang === 'en'
                  ? 'Verified Karnataka Homeowners'
                  : 'ಕರ್ನಾಟಕದ ಗ್ರಾಹಕರ ನಂಬಿಕೆ'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {lang === 'en'
                  ? 'What Our Happy Customers Say'
                  : 'ನಮ್ಮ ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು'}
              </h2>
              <p className="mt-3 text-base text-slate-600">
                {lang === 'en'
                  ? 'Trusted by families across Mysuru, Bengaluru, and Hassan for trouble-free daily water automation.'
                  : 'ಮೈಸೂರು, ಬೆಂಗಳೂರು ಮತ್ತು ಹಾಸನದ ಮನೆಗಳಲ್ಲಿ ಯಶಸ್ವಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿರುವ FLOVIX ಬಗ್ಗೆ ಗ್ರಾಹಕರ ಮಾತುಗಳು.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CUSTOMER_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-amber-500 mb-4"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-400 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-sm sm:text-base text-slate-800 leading-relaxed">
                      “{t(review.quote, lang)}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 pt-4 border-t border-slate-100">
                    <div className="font-bold text-slate-900 text-sm">
                      {review.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-1.5">
                      <span>{review.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.model}</span>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Direct WhatsApp Booking Section */}
        <BookingSection
          lang={lang}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />

        {/* Head Office & Service Branches */}
        <section id="branches" className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono tracking-wide text-sky-700 mb-2">
                {lang === 'en'
                  ? 'Direct Sales, Demo & Spare Parts'
                  : 'ನೇರ ಖರೀದಿ, ಡೆಮೋ ಮತ್ತು ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {lang === 'en'
                  ? 'Head Office & Service Branches'
                  : 'ಹೆಡ್ ಆಫೀಸ್ ಮತ್ತು ಸರ್ವಿಸ್ ಬ್ರಾಂಚ್‌ಗಳು'}
              </h2>
              <p className="mt-3 text-base text-slate-600">
                {lang === 'en'
                  ? 'Call or WhatsApp your nearest FLOVIX branch for sales, demo, ready spare parts, and fast installation.'
                  : 'ಖರೀದಿ, ಡೆಮೋ, ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಲೇಷನ್‌ಗಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ಬ್ರಾಂಚ್‌ಗೆ ನೇರವಾಗಿ ಕರೆ ಅಥವಾ WhatsApp ಮಾಡಿ.'}
              </p>
            </div>

            {/* Head Office Anchor Block */}
            <div className="rounded-xl bg-[#0B1D35] text-white p-6 sm:p-8 mb-8 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-mono text-amber-300 font-semibold mb-2">
                  HEAD OFFICE · ಹೆಡ್ ಆಫೀಸ್
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  FLOVIX Controls — Hootagalli, Mysuru (ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರು)
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  <strong className="text-white">
                    Manufacturing &amp; Assembly: ಮೈಸೂರು ಕನ್ನಡಿಗ
                  </strong>{' '}
                  ·{' '}
                  {lang === 'en'
                    ? 'Direct Factory Support · Ready Spare Parts · All Karnataka Delivery'
                    : 'ನೇರ ಫ್ಯಾಕ್ಟರಿ ಸಪೋರ್ಟ್ · ರೆಡಿ ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ · ಕರ್ನಾಟಕದಾದ್ಯಂತ ಸೇವೆ'}
                </p>
              </div>
              <a
                href="tel:+917996314224"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono tabular-nums font-bold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 79963 14224</span>
              </a>
            </div>

            {/* 3 Regional Branch Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BRANCHES.map((branch) => {
                const waHref = `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
                  branch.whatsappPrefill
                )}`;
                return (
                  <div
                    key={branch.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                        <MapPin
                          className="w-4 h-4 text-sky-600 shrink-0"
                          aria-hidden="true"
                        />
                        <h4>{t(branch.name, lang)}</h4>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {branch.subtitle}
                      </p>
                      <a
                        href={branch.phoneHref}
                        className="mt-4 mb-5 block text-xl font-mono tabular-nums font-bold text-sky-700 hover:text-sky-800 transition-colors"
                      >
                        {branch.phoneDisplay}
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                      <a
                        href={branch.phoneHref}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'en' ? 'Call' : 'ಕರೆ ಮಾಡಿ'}</span>
                      </a>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div
              className="text-lg font-extrabold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              FLOVIX Smart Automatic Water Controllers
            </div>
            <p className="text-sm font-semibold text-amber-300">
              Manufacturing &amp; Assembly: ಮೈಸೂರು ಕನ್ನಡಿಗ
            </p>
            <p className="text-xs text-slate-400">
              Head Office: Hootagalli, Mysuru (ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರು)
            </p>
            <p className="text-xs font-mono tabular-nums text-slate-400">
              Mysuru: 7996314224 · Bengaluru: 8884044448 · Hassan: 9008201036
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'kn' : 'en'))}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>
                {lang === 'en' ? 'ಕನ್ನಡದಲ್ಲಿ ಓದಿ' : 'Switch to English'}
              </span>
            </button>
            <p className="text-xs text-slate-500">
              © 2026 FLOVIX Controls. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
