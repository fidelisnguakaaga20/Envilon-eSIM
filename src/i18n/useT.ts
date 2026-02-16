import { useMemo } from "react";
import { useAppSettings } from "../context/SettingsProvider";
import { dict } from "./index";

function getNested(obj: any, path: string) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

export function useT() {
  const { settings } = useAppSettings();

  return useMemo(() => {
    const langPack = dict[settings.language] ?? dict.en;

    const t = (key: string) => {
      return getNested(langPack, key) ?? getNested(dict.en, key) ?? key;
    };

    return { t };
  }, [settings.language]);
}
