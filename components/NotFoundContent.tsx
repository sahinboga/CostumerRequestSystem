"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";

export function NotFoundContent() {
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        {t.notFound}
      </h1>
      <Link
        href="/"
        className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-600 dark:hover:bg-slate-500"
      >
        {t.backToHome}
      </Link>
    </div>
  );
}
