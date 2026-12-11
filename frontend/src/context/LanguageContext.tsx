import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { TRANSLATIONS, UITranslations } from "../i18n/translations";
import { fetchBackendConfig, fetchBackendHealth } from "../services/apiClient";
import {
  ConfigResponse,
  HealthResponse,
  SupportedLanguageCode,
} from "../types/api";

interface LanguageContextValue {
  language: SupportedLanguageCode;
  setLanguage: (lang: SupportedLanguageCode) => void;
  t: UITranslations;
  backendConfig: ConfigResponse | null;
  backendHealth: HealthResponse | null;
  backendStatus: "checking" | "connected" | "placeholder" | "offline";
  maxQueryLength: number;
  feedbackEnabled: boolean;
  refreshBackendStatus: () => Promise<void>;
}

const STORAGE_KEY = "yojanasetu_language";

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function getInitialLanguage(): SupportedLanguageCode {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "hi" || saved === "mr") {
    return saved;
  }
  return "en";
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] =
    useState<SupportedLanguageCode>(getInitialLanguage);
  const [backendConfig, setBackendConfig] = useState<ConfigResponse | null>(
    null
  );
  const [backendHealth, setBackendHealth] = useState<HealthResponse | null>(
    null
  );
  const [backendStatus, setBackendStatus] = useState<
    "checking" | "connected" | "placeholder" | "offline"
  >("checking");

  const setLanguage = useCallback((lang: SupportedLanguageCode) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const refreshBackendStatus = useCallback(async () => {
    setBackendStatus("checking");
    try {
      const [configRes, healthRes] = await Promise.all([
        fetchBackendConfig(),
        fetchBackendHealth().catch(() => null),
      ]);
      setBackendConfig(configRes);
      setBackendHealth(healthRes);
      if (configRes.features.ai_pipeline_connected) {
        setBackendStatus("connected");
      } else {
        setBackendStatus("placeholder");
      }
    } catch {
      setBackendConfig(null);
      setBackendHealth(null);
      setBackendStatus("offline");
    }
  }, []);

  useEffect(() => {
    void refreshBackendStatus();
  }, [refreshBackendStatus]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
      backendConfig,
      backendHealth,
      backendStatus,
      maxQueryLength: backendConfig?.max_query_length ?? 1000,
      feedbackEnabled: backendConfig?.features.feedback_enabled ?? true,
      refreshBackendStatus,
    }),
    [
      language,
      setLanguage,
      backendConfig,
      backendHealth,
      backendStatus,
      refreshBackendStatus,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
