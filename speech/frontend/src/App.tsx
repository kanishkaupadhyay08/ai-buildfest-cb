import React, { useCallback, useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { useLanguage } from "./context/LanguageContext";
import { AboutPage } from "./pages/AboutPage";
import { AssistantPage } from "./pages/AssistantPage";
import { ExploreSchemesPage } from "./pages/ExploreSchemesPage";
import { LandingPage } from "./pages/LandingPage";
import { AppRoute, SupportedLanguageCode } from "./types/api";

function routeFromPathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  switch (clean) {
    case "/assistant":
      return "assistant";
    case "/schemes":
      return "schemes";
    case "/about":
      return "about";
    case "/how-it-works":
      return "how-it-works";
    default:
      return "home";
  }
}

function pathnameFromRoute(route: AppRoute): string {
  switch (route) {
    case "assistant":
      return "/assistant";
    case "schemes":
      return "/schemes";
    case "about":
      return "/about";
    case "how-it-works":
      return "/how-it-works";
    default:
      return "/";
  }
}

export const App: React.FC = () => {
  const { setLanguage } = useLanguage();
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== "undefined"
      ? routeFromPathname(window.location.pathname)
      : "home"
  );
  const [prefillQuery, setPrefillQuery] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(routeFromPathname(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((route: AppRoute, sectionId?: string) => {
    setCurrentRoute(route);
    const nextPath = pathnameFromRoute(route);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (currentRoute === "how-it-works") {
      const el = document.getElementById("how-it-works-section");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentRoute]);

  const handleAskWithLanguage = useCallback(
    (lang: SupportedLanguageCode, query?: string) => {
      setLanguage(lang);
      if (query) {
        setPrefillQuery(query);
      }
      navigate("assistant");
    },
    [navigate, setLanguage]
  );

  const handleConsumePrefill = useCallback(() => {
    setPrefillQuery(null);
  }, []);

  const showLanding =
    currentRoute === "home" || currentRoute === "how-it-works";

  return (
    <div className="flex min-h-screen flex-col bg-civic-bg text-civic-text">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex flex-1 flex-col">
        {showLanding && (
          <LandingPage
            onNavigate={navigate}
            onAskWithLanguage={handleAskWithLanguage}
          />
        )}
        {currentRoute === "schemes" && (
          <ExploreSchemesPage onAskWithLanguage={handleAskWithLanguage} />
        )}
        {currentRoute === "about" && <AboutPage />}
        {currentRoute === "assistant" && (
          <AssistantPage
            initialPrefillQuery={prefillQuery}
            onConsumePrefill={handleConsumePrefill}
          />
        )}
      </main>

      {currentRoute !== "assistant" && <Footer onNavigate={navigate} />}
    </div>
  );
};

export default App;
