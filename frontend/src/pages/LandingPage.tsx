import React from "react";
import { ArrowRight, MessageCircle, Mic, Search } from "lucide-react";
import {
  BenefitsIcon,
  DocumentsIcon,
  EligibilityIcon,
  MobileAccessIcon,
  MultilingualIcon,
  OfficialTrustIcon,
  PlainBookIcon,
  ProcessIcon,
  VoiceMicIcon,
} from "../components/CivicIcons";
import { useLanguage } from "../context/LanguageContext";
import { EXAMPLE_QUESTIONS, SUPPORTED_LANGUAGES } from "../i18n/translations";
import { AppRoute, SupportedLanguageCode } from "../types/api";

interface LandingPageProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onAskWithLanguage: (lang: SupportedLanguageCode, prefillQuery?: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onAskWithLanguage,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const discoverIcons = [
    EligibilityIcon,
    BenefitsIcon,
    DocumentsIcon,
    ProcessIcon,
  ];

  const whyIcons = [
    PlainBookIcon,
    VoiceMicIcon,
    OfficialTrustIcon,
    MobileAccessIcon,
  ];

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white border-b border-civic-border">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 88% 18%, rgba(29, 78, 137, 0.08), transparent 45%), radial-gradient(circle at 12% 85%, rgba(224, 109, 27, 0.06), transparent 40%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-navy-100 bg-navy-50 px-3 py-1.5 text-xs sm:text-sm font-semibold text-navy-900">
                <OfficialTrustIcon className="h-4 w-4 shrink-0" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl lg:leading-[1.18]">
                {t.hero.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-lg text-civic-secondary leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate("assistant")}
                  className="civic-btn-saffron px-6 py-3.5 text-base"
                >
                  <MessageCircle
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate("schemes")}
                  className="civic-btn-secondary px-6 py-3.5 text-base"
                >
                  <Search
                    className="h-5 w-5 text-navy-900"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>

              {/* Tri-language Accessibility Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-2.5 pt-6 border-t border-civic-border/80">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-civic-secondary mr-1">
                  <MultilingualIcon className="h-4 w-4 shrink-0" />
                  <span>{t.hero.languageStripLabel}</span>
                </span>
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const active = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLanguage(lang.code)}
                      lang={lang.code}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                        active
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-civic-border bg-civic-bg text-navy-900 hover:bg-navy-50"
                      }`}
                    >
                      <span>{lang.nativeName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Government-Service Inspired Visual Preview Card */}
            <div className="lg:col-span-5">
              <div className="civic-card overflow-hidden border-civic-border shadow-elevated">
                <div className="bg-navy-900 px-5 py-3.5 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/logo-symbol-light.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                    <span className="text-sm font-semibold">
                      {t.hero.previewHeader}
                    </span>
                  </div>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90">
                    {t.hero.previewBadge}
                  </span>
                </div>

                <div className="p-5 space-y-4 bg-white">
                  {/* Simulated Citizen Question */}
                  <div className="rounded-md border border-navy-100 bg-navy-50/70 p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-navy-700">
                      <span>{t.hero.previewQuestionLabel}</span>
                      <span className="inline-flex items-center gap-1 text-saffron-700">
                        <Mic
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>
                          {
                            SUPPORTED_LANGUAGES.find((l) => l.code === language)
                              ?.nativeName
                          }
                        </span>
                      </span>
                    </div>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-navy-950">
                      “{t.hero.previewSampleQuestion}”
                    </p>
                  </div>

                  {/* Structured Info Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-md border border-civic-border bg-civic-bg p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
                        <EligibilityIcon className="h-5 w-5 shrink-0" />
                        <span>{t.hero.previewEligibilityTitle}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-civic-secondary leading-relaxed">
                        {t.hero.previewEligibilityText}
                      </p>
                    </div>

                    <div className="rounded-md border border-civic-border bg-civic-bg p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
                        <DocumentsIcon className="h-5 w-5 shrink-0" />
                        <span>{t.hero.previewDocsTitle}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-civic-secondary leading-relaxed">
                        {t.hero.previewDocsText}
                      </p>
                    </div>
                  </div>

                  {/* Official Source Footer Strip */}
                  <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900">
                    <div className="flex items-center gap-2 font-medium">
                      <OfficialTrustIcon className="h-5 w-5 shrink-0" />
                      <span>{t.hero.previewSourceText}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: HOW IT WORKS */}
      <section
        id="how-it-works-section"
        className="py-14 sm:py-16 bg-civic-bg border-b border-civic-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
              {t.howItWorks.title}
            </h2>
            <p className="mt-2.5 text-base text-civic-secondary">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="civic-card p-6 flex flex-col justify-between transition-shadow hover:shadow-elevated"
              >
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy-900 text-sm font-bold text-white">
                    {step.stepNumber}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-civic-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT YOU CAN DISCOVER */}
      <section className="py-14 sm:py-16 bg-white border-b border-civic-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-700">
              {t.discover.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
              {t.discover.title}
            </h2>
            <p className="mt-2.5 text-base text-civic-secondary">
              {t.discover.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.discover.items.map((item, idx) => {
              const Icon = discoverIcons[idx] ?? EligibilityIcon;
              return (
                <div
                  key={item.title}
                  className="civic-card p-5 border-t-4 border-t-navy-900 transition-shadow hover:shadow-elevated"
                >
                  <Icon className="h-7 w-7" />
                  <h3 className="mt-3.5 text-base font-bold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-civic-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: LANGUAGE ACCESSIBILITY */}
      <section className="py-14 sm:py-16 bg-civic-bg border-b border-civic-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">
              {t.languagesSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
              {t.languagesSection.title}
            </h2>
            <p className="mt-2.5 text-base text-civic-secondary">
              {t.languagesSection.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const sampleQ = EXAMPLE_QUESTIONS[lang.code][0];
              const isSelected = language === lang.code;
              return (
                <div
                  key={lang.code}
                  className={`civic-card p-6 flex flex-col justify-between transition-all ${
                    isSelected
                      ? "border-navy-700 ring-1 ring-navy-700/30"
                      : "hover:border-navy-700/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        lang={lang.code}
                        className="text-xl font-bold text-navy-950"
                      >
                        {lang.nativeName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded bg-navy-50 px-2.5 py-1 text-xs font-semibold text-navy-800">
                        <MultilingualIcon className="h-4 w-4 shrink-0" />
                        <span>{lang.name}</span>
                      </span>
                    </div>

                    <div className="mt-4 rounded-md border border-civic-border bg-civic-bg p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-civic-secondary">
                        {t.languagesSection.sampleLabel}
                      </p>
                      <p
                        lang={lang.code}
                        className="mt-1 text-sm font-medium text-navy-900"
                      >
                        “{sampleQ}”
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAskWithLanguage(lang.code, sampleQ)}
                    className="mt-5 civic-btn-secondary w-full py-2.5 text-sm justify-between"
                  >
                    <span>{t.languagesSection.tryInLanguage}</span>
                    <ArrowRight
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY THIS PLATFORM */}
      <section className="py-14 sm:py-16 bg-white border-b border-civic-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-700">
              {t.whyPlatform.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
              {t.whyPlatform.title}
            </h2>
            <p className="mt-2.5 text-base text-civic-secondary">
              {t.whyPlatform.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {t.whyPlatform.points.map((point, idx) => {
              const Icon = whyIcons[idx] ?? OfficialTrustIcon;
              return (
                <div
                  key={point.title}
                  className="civic-card p-6 flex items-start gap-4"
                >
                  <Icon className="h-7 w-7 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-navy-950">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-civic-secondary leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: CALL-TO-ACTION BANNER */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.ctaBanner.title}
            </h2>
            <p className="mt-2 text-base text-slate-200">
              {t.ctaBanner.subtitle}
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("assistant")}
              className="civic-btn-saffron px-6 py-3.5 text-base w-full md:w-auto"
            >
              <MessageCircle
                className="h-5 w-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.ctaBanner.button}</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
