import React from "react";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import {
  AgricultureIcon,
  CivicIconProps,
  EducationIcon,
  HousingIcon,
  LivelihoodIcon,
  PensionWalletIcon,
  WomenChildIcon,
} from "../components/CivicIcons";
import { useLanguage } from "../context/LanguageContext";
import { SupportedLanguageCode } from "../types/api";

interface ExploreSchemesPageProps {
  onAskWithLanguage: (lang: SupportedLanguageCode, prefillQuery?: string) => void;
}

const CATEGORY_ICONS: Record<string, React.FC<CivicIconProps>> = {
  farmers: AgricultureIcon,
  education: EducationIcon,
  "women-child": WomenChildIcon,
  housing: HousingIcon,
  "social-security": PensionWalletIcon,
  employment: LivelihoodIcon,
};

const OFFICIAL_PORTALS = [
  {
    name: "myScheme — National Portal for Government Schemes",
    url: "https://www.myscheme.gov.in/",
    description:
      "Search central and state welfare schemes by age, state, income, and social category.",
  },
  {
    name: "National Portal of India (india.gov.in)",
    url: "https://www.india.gov.in/",
    description:
      "Official directory of Government of India ministries, citizen services, and portals.",
  },
  {
    name: "Ministry of Women & Child Development",
    url: "https://wcd.gov.in/",
    description:
      "Official schemes and guidelines for women empowerment, nutrition, and child welfare.",
  },
];

export const ExploreSchemesPage: React.FC<ExploreSchemesPageProps> = ({
  onAskWithLanguage,
}) => {
  const { language, t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Page Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">
          {t.schemesPage.eyebrow}
        </p>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
          {t.schemesPage.title}
        </h1>
        <p className="mt-3 text-base text-civic-secondary leading-relaxed">
          {t.schemesPage.subtitle}
        </p>
      </div>

      {/* Verification Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
        <Info
          className="h-5 w-5 text-saffron-700 shrink-0 mt-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <p>{t.schemesPage.notice}</p>
      </div>

      {/* Category Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {t.schemesPage.categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? AgricultureIcon;
          return (
            <div
              key={category.id}
              className="civic-card p-6 flex flex-col justify-between transition-shadow hover:shadow-elevated"
            >
              <div>
                <Icon className="h-7 w-7" />
                <h2 className="mt-3.5 text-lg font-bold text-navy-950">
                  {category.title}
                </h2>
                <p className="mt-2 text-sm text-civic-secondary leading-relaxed">
                  {category.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAskWithLanguage(language, category.samplePrompt)
                }
                className="mt-5 civic-btn-primary w-full py-2.5 text-sm justify-between"
              >
                <span>{t.schemesPage.askAboutTopic}</span>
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

      {/* Official Government Discovery Portals */}
      <div className="mt-12 border-t border-civic-border pt-10">
        <h2 className="text-xl font-bold text-navy-950">
          {t.schemesPage.officialPortalsTitle}
        </h2>
        <p className="mt-1.5 text-sm text-civic-secondary">
          {t.schemesPage.officialPortalsSubtitle}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {OFFICIAL_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="civic-card p-5 flex flex-col justify-between hover:border-navy-700/50 hover:shadow-elevated transition-all group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-navy-900 group-hover:text-navy-700">
                    {portal.name}
                  </h3>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-navy-900"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs text-civic-secondary leading-relaxed">
                  {portal.description}
                </p>
              </div>
              <span className="mt-3 text-xs font-semibold text-navy-700 truncate">
                {portal.url}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
