import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CurrencyCode, LanguageCode } from "../data";
import { RTL_LANGS } from "../data";

export type Settings = {
  language: LanguageCode;
  currency: CurrencyCode;
};

type SettingsContextValue = {
  settings: Settings;
  setLanguage: (language: LanguageCode) => void;
  setCurrency: (currency: CurrencyCode) => void;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);
const STORAGE_KEY = "app_settings_v1";

function readInitial(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { language: "en", currency: "USD" };

    const parsed = JSON.parse(raw) as Partial<Settings>;

    return {
      language: (parsed.language ?? "en") as LanguageCode,
      currency: (parsed.currency ?? "USD") as CurrencyCode,
    };
  } catch {
    return { language: "en", currency: "USD" };
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(readInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    document.documentElement.dir = RTL_LANGS.has(settings.language) ? "rtl" : "ltr";
  }, [settings.language]);

  const value = useMemo<SettingsContextValue>(() => {
    return {
      settings,
      setLanguage: (language) => setSettings((p) => ({ ...p, language })),
      setCurrency: (currency) => setSettings((p) => ({ ...p, currency })),
    };
  }, [settings]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useAppSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useAppSettings must be used inside SettingsProvider");
  return ctx;
}