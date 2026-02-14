"use client";

import { useSelector } from "react-redux";
import Link from "next/link";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";
import { RequireAuth } from "@/components/RequireAuth";
import { RequestFilters } from "@/components/RequestFilters";
import { RequestList } from "@/components/RequestList";

export default function RequestsPage() {
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  return (
    <RequireAuth>
      <div className="min-h-screen bg-slate-100 px-4 py-8 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t.requestsTitle}
            </h1>
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              ← {t.home}
            </Link>
          </div>
          <div className="mb-6">
            <RequestFilters />
          </div>
          <RequestList />
        </div>
      </div>
    </RequireAuth>
  );
}
