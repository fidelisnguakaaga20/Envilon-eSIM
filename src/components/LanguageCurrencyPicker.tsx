import { TfiWorld } from "react-icons/tfi";
import { CgDollar } from "react-icons/cg";
import { useAppSettings } from "../context/SettingsProvider";
import { LANGUAGES, CURRENCIES } from "../data";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "./ui/select";

type Props = {
  showLanguage?: boolean;
  showCurrency?: boolean;
  className?: string;
};

export default function LanguageCurrencyPicker({
  showLanguage = true,
  showCurrency = true,
  className,
}: Props) {
  const { settings, setLanguage, setCurrency } = useAppSettings();

  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      {showLanguage && (
        <Select value={settings.language} onValueChange={(v) => setLanguage(v as any)}>
          <SelectTrigger className="flex items-center gap-2 hover:bg-white/25 py-2 px-3 rounded-2xl border-0 bg-transparent">
            <TfiWorld />
            <SelectValue placeholder="Language" />
          </SelectTrigger>

          <SelectContent className="max-h-72 overflow-y-auto">
            {LANGUAGES.map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {showCurrency && (
        <Select value={settings.currency} onValueChange={(v) => setCurrency(v as any)}>
          <SelectTrigger className="flex items-center gap-2 hover:bg-white/25 py-2 px-3 rounded-2xl border-0 bg-transparent">
            <CgDollar />
            <SelectValue placeholder="Currency" />
          </SelectTrigger>

          <SelectContent className="max-h-72 overflow-y-auto">
            {CURRENCIES.map((cur) => (
              <SelectItem key={cur.code} value={cur.code}>
                {cur.symbol} {cur.label} ({cur.code}) - {cur.country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
