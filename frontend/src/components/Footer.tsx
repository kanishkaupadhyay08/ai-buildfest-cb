import React from "react";
import { ExternalLink, Landmark } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SUPPORTED_LANGUAGES } from "../i18n/translations";
import { AppRoute } from "../types/api";

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, setLanguage } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-200 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-navy-800 border border-navy-700">
                <Landmark
                  className="h-5 w-5 text-saffron-500"
                  aria-hidden="true"
                />
              </div>
              <span className="text-lg font-bold text-white">
                {t.brand.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("assistant")}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.hero.primaryCta}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("schemes")}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.exploreSchemes}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("about")}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.about}
                </button>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.languagesTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <li key={lang.code}>
                  <button
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {lang.nativeName} ({lang.name})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Reference Portals */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.portalsTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.myscheme.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>myScheme.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.india.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>india.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://wcd.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>wcd.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 border-t border-navy-800 pt-6 space-y-2 text-xs text-slate-400">
          <p>{t.footer.disclaimer}</p>
          <p className="font-medium text-slate-300">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
