"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";
import { RequireAuth } from "@/components/RequireAuth";
import { NewRequestForm } from "@/components/NewRequestForm";

export default function NewRequestPage() {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  useEffect(() => {
    if (user?.role === "admin") {
      router.replace("/");
    }
  }, [user?.role, router]);

  if (user?.role === "admin") {
    return (
      <RequireAuth>
        <div className="flex min-h-[40vh] items-center justify-center px-4">
          <p className="text-slate-600 dark:text-slate-400">{t.redirecting}</p>
        </div>
      </RequireAuth>
    );
  }

  return (
    <RequireAuth>
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 px-4 py-8 dark:from-slate-900 dark:to-slate-800">
        <div className="mx-auto max-w-md">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.home}
          </Link>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-800/95">
            <div className="mb-8 flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-700">
                <PlusCircle className="h-7 w-7 text-slate-600 dark:text-slate-300" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {t.newRequestTitle}
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                {t.newRequestSubtitle}
              </p>
            </div>
            <NewRequestForm />
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
