"use client";

import { useDispatch, useSelector } from "react-redux";
import { Globe } from "lucide-react";
import type { RootState } from "@/store";
import { setLanguage } from "@/store/slices/localeSlice";
import type { Language } from "@/types";
import { getTranslations } from "@/lib/translations";
import { Label } from "@/components/ui/Label";

export function LanguageSelector() {
  const dispatch = useDispatch();
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="language" className="flex items-center gap-2">
        <Globe className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        {t.language}
      </Label>
      <select
        id="language"
        value={language}
        onChange={(e) => dispatch(setLanguage(e.target.value as Language))}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        aria-label={t.selectLanguage}
      >
        <option value="tr">{t.turkish}</option>
        <option value="en">{t.english}</option>
      </select>
    </div>
  );
}
