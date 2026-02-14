"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Sun, Moon } from "lucide-react";
import type { RootState } from "@/store";
import { setTheme } from "@/store/slices/themeSlice";
import { getTranslations } from "@/lib/translations";

type ThemeSelectorVariant = "compact" | "dropdown" | "icon";

interface ThemeSelectorProps {
  variant?: ThemeSelectorVariant;
}

function useEffectiveDark(): boolean {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (mode === "dark") {
      setIsDark(true);
      return;
    }
    if (mode === "light") {
      setIsDark(false);
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mq.matches);
    const listener = () => setIsDark(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [mode]);

  return isDark;
}

export function ThemeSelector({ variant = "compact" }: ThemeSelectorProps) {
  const dispatch = useDispatch();
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);
  const isDark = useEffectiveDark();

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => dispatch(setTheme(isDark ? "light" : "dark"))}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
        aria-label={isDark ? t.themeLight : t.themeDark}
        title={isDark ? t.themeLight : t.themeDark}
      >
        {isDark ? (
          <Sun className="h-5 w-5" aria-hidden />
        ) : (
          <Moon className="h-5 w-5" aria-hidden />
        )}
      </button>
    );
  }

  const buttons = (
    <>
      {(["light", "dark", "system"] as const).map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => dispatch(setTheme(mode))}
          className={
            variant === "dropdown"
              ? `rounded px-2 py-1 text-xs font-medium transition ${
                  themeMode === mode
                    ? "bg-slate-700 text-white dark:bg-slate-500"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                }`
              : `rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  themeMode === mode
                    ? "border-slate-700 bg-slate-700 text-white dark:border-slate-500 dark:bg-slate-500"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                }`
          }
        >
          {mode === "light"
            ? t.themeLight
            : mode === "dark"
              ? t.themeDark
              : t.themeSystem}
        </button>
      ))}
    </>
  );

  if (variant === "dropdown") {
    return <div className="flex gap-1">{buttons}</div>;
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {t.theme}
      </span>
      <div className="flex gap-2">{buttons}</div>
    </div>
  );
}
