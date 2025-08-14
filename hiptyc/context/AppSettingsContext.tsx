import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AppLanguage = 'es' | 'en';

export type AppSettings = {
  language: AppLanguage;
  isPremium: boolean;
  alertsEnabled: boolean;
  setLanguage: (lang: AppLanguage) => void;
  setIsPremium: (v: boolean) => void;
  setAlertsEnabled: (v: boolean) => void;
};

const DEFAULT_SETTINGS: AppSettings = {
  language: 'es',
  isPremium: false,
  alertsEnabled: false,
  setLanguage: () => {},
  setIsPremium: () => {},
  setAlertsEnabled: () => {},
};

const SETTINGS_KEY = 'hiptyc:settings';

const AppSettingsContext = createContext<AppSettings>(DEFAULT_SETTINGS);

export function AppSettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<AppLanguage>('es');
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [alertsEnabled, setAlertsEnabled] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.language) setLanguage(parsed.language);
          if (typeof parsed.isPremium === 'boolean') setIsPremium(parsed.isPremium);
          if (typeof parsed.alertsEnabled === 'boolean') setAlertsEnabled(parsed.alertsEnabled);
        }
      } catch {}
      setHydrated(true);
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload = JSON.stringify({ language, isPremium, alertsEnabled });
    AsyncStorage.setItem(SETTINGS_KEY, payload).catch(() => {});
  }, [language, isPremium, alertsEnabled, hydrated]);

  const value = useMemo<AppSettings>(() => ({
    language,
    isPremium,
    alertsEnabled,
    setLanguage,
    setIsPremium,
    setAlertsEnabled,
  }), [language, isPremium, alertsEnabled]);

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings() {
  return useContext(AppSettingsContext);
}