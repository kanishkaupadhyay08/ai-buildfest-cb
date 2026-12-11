import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SUPPORTED_LANGUAGES } from "../i18n/translations";
import { SupportedLanguageCode } from "../types/api";

interface LanguageSelectorProps {
  variant?: "compact" | "segmented";
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = "segmented",
  className = "",
}) => {
  const { language, setLanguage, t } = useLanguage();

  if (variant === "compact") {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        <Languages
          className="h-4 w-4 text-navy-900 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <label htmlFor="compact-language-select" className="sr-only">
          {t.nav.languageLabel}
        </label>
        <select
          id="compact-language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value as SupportedLanguageCode)}
          className="rounded-md border border-civic-border bg-white px-2.5 py-1.5 text-sm font-medium text-navy-900 shadow-sm focus:border-navy-700"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeName}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-md border border-civic-border bg-civic-muted p-0.5 ${className}`}
    >
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = language === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={isActive}
            lang={lang.code}
            className={`min-h-[36px] rounded px-2.5 py-1 text-xs sm:text-sm font-medium transition-all ${
              isActive
                ? "bg-navy-900 text-white shadow-sm"
                : "text-navy-900/80 hover:bg-white/70 hover:text-navy-900"
            }`}
          >
            {lang.nativeName}
          </button>
        );
      })}
    </div>
  );
};
