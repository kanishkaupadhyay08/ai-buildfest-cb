import React from "react";
import { useLanguage } from "../context/LanguageContext";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  size?: "sm" | "md";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "dark",
  showTagline = true,
  size = "md",
}) => {
  const { t } = useLanguage();
  const isLight = variant === "light";
  const symbolSrc = isLight
    ? "/assets/logo-symbol-light.svg"
    : "/assets/logo-symbol.svg";
  const imgSize = size === "sm" ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10";

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 text-left">
      <img
        src={symbolSrc}
        alt=""
        aria-hidden="true"
        className={`${imgSize} shrink-0 select-none`}
      />
      <div className="min-w-0">
        <div
          className={`font-bold tracking-tight leading-tight ${
            size === "sm" ? "text-base sm:text-lg" : "text-base sm:text-lg"
          } ${isLight ? "text-white" : "text-navy-900"}`}
        >
          {t.brand.name}
        </div>
        {showTagline && (
          <div
            className={`text-[11px] sm:text-xs font-medium leading-tight truncate ${
              isLight ? "text-slate-300" : "text-civic-secondary"
            }`}
          >
            {t.brand.tagline}
          </div>
        )}
      </div>
    </div>
  );
};
