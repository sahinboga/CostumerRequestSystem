"use client";

import { useSelector } from "react-redux";
import { TicketIcon } from "lucide-react";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";
import { ThemeSelector } from "@/components/ThemeSelector";
import { LoginForm } from "@/components/LoginForm";

export function LoginPageContent() {
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {t.login}
        </span>
        <ThemeSelector variant="icon" />
      </div>
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-700">
          <TicketIcon className="h-7 w-7 text-slate-600 dark:text-slate-300" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {t.loginTitle}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t.loginSubtitle}
        </p>
      </div>
      <LoginForm />
      {/* <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        {t.loginTestHint}
      </p> */}
    </>
  );
}
