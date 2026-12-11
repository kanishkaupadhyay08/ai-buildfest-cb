import React from "react";
import {
  CheckCircle2,
  RefreshCw,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { API_BASE_URL } from "../services/apiClient";

export const AboutPage: React.FC = () => {
  const {
    t,
    backendConfig,
    backendHealth,
    backendStatus,
    refreshBackendStatus,
  } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">
          {t.aboutPage.eyebrow}
        </p>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-navy-950">
          {t.aboutPage.title}
        </h1>
        <p className="mt-3 text-base text-civic-secondary leading-relaxed">
          {t.aboutPage.subtitle}
        </p>
      </div>

      {/* Mission Card */}
      <div className="civic-card p-6 sm:p-8 border-l-4 border-l-navy-900">
        <h2 className="text-lg font-bold text-navy-950">
          {t.aboutPage.missionTitle}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-civic-secondary leading-relaxed">
          {t.aboutPage.missionBody}
        </p>
      </div>

      {/* Scope & Trust Standards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="civic-card p-6">
          <h2 className="text-base font-bold text-navy-950">
            {t.aboutPage.scopeTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {t.aboutPage.scopeItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-civic-secondary"
              >
                <CheckCircle2
                  className="h-4 w-4 text-civic-green shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="civic-card p-6">
          <h2 className="text-base font-bold text-navy-950 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-navy-900" aria-hidden="true" />
            <span>{t.aboutPage.standardsTitle}</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {t.aboutPage.standardsItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-civic-secondary"
              >
                <CheckCircle2
                  className="h-4 w-4 text-navy-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Live Backend Status Telemetry */}
      <div className="civic-card p-6 bg-civic-bg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Server className="h-5 w-5 text-navy-900" aria-hidden="true" />
            <h2 className="text-base font-bold text-navy-950">
              {t.aboutPage.systemStatusTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void refreshBackendStatus()}
            className="civic-btn-secondary py-1.5 px-3 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded border border-civic-border bg-white p-3">
            <div className="text-civic-secondary">API Endpoint</div>
            <div className="mt-1 font-semibold text-navy-950 break-all">
              {API_BASE_URL}
            </div>
          </div>

          <div className="rounded border border-civic-border bg-white p-3">
            <div className="text-civic-secondary">Connection State</div>
            <div className="mt-1 font-semibold text-navy-950 capitalize">
              {backendStatus}
            </div>
          </div>

          <div className="rounded border border-civic-border bg-white p-3">
            <div className="text-civic-secondary">AI Pipeline Mode</div>
            <div className="mt-1 font-semibold text-navy-950">
              {backendHealth?.ai_integration_status ??
                (backendConfig?.features.ai_pipeline_connected
                  ? "configured"
                  : "unavailable")}
            </div>
          </div>

          <div className="rounded border border-civic-border bg-white p-3">
            <div className="text-civic-secondary">Max Query Length</div>
            <div className="mt-1 font-semibold text-navy-950">
              {backendConfig?.max_query_length ?? 1000} chars
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
