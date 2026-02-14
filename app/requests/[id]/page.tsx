"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { ArrowLeft, FileQuestion, ShieldAlert, Loader2 } from "lucide-react";
import type { RootState } from "@/store";
import { useGetRequestByIdQuery } from "@/store/api/requestsApi";
import { getTranslations } from "@/lib/translations";
import { RequireAuth } from "@/components/RequireAuth";
import { RequestDetail } from "@/components/RequestDetail";

export default function RequestDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: request, isLoading, isError } = useGetRequestByIdQuery(id, {
    skip: !id,
  });
  const t = getTranslations(useSelector((state: RootState) => state.locale.language));

  const canAccess =
    request && user && (user.role === "admin" || request.userId === user.id);

  return (
    <RequireAuth>
      <div className="min-h-screen bg-slate-100 px-4 py-8 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.backToList}
          </Link>
          {isLoading && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-700 dark:bg-slate-800">
              <Loader2 className="h-10 w-10 animate-spin text-slate-400" />
              <p className="text-slate-500 dark:text-slate-400">{t.loading}</p>
            </div>
          )}
          {!isLoading && (isError || !id) && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-800">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-600">
                <FileQuestion className="h-7 w-7 text-slate-500 dark:text-slate-400" />
              </span>
              <p className="text-slate-600 dark:text-slate-400">{t.requestNotFound}</p>
            </div>
          )}
          {request && !canAccess && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-800">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
                <ShieldAlert className="h-7 w-7 text-red-600 dark:text-red-400" />
              </span>
              <p className="text-slate-600 dark:text-slate-400">{t.accessDenied}</p>
            </div>
          )}
          {request && canAccess && <RequestDetail request={request} />}
        </div>
      </div>
    </RequireAuth>
  );
}
