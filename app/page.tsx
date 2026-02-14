"use client";

import { useSelector } from "react-redux";
import { ListTodo } from "lucide-react";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";
import { RequireAuth } from "@/components/RequireAuth";
import { RequestFilters } from "@/components/RequestFilters";
import { RequestList } from "@/components/RequestList";

export default function Home() {
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  return (
    <RequireAuth>
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 px-4 py-8 dark:from-slate-900 dark:to-slate-800">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-white dark:bg-slate-600">
              <ListTodo className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t.requestsTitle}
            </h1>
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
