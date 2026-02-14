"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  ArrowLeft,
  User,
  Mail,
  ShieldCheck,
  BarChart3,
  FileText,
  Inbox,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import type { RootState } from "@/store";
import { useGetRequestsQuery } from "@/store/api/requestsApi";
import { getTranslations } from "@/lib/translations";
import { RequireAuth } from "@/components/RequireAuth";

export default function ProfilePage() {
  const language = useSelector((state: RootState) => state.locale.language);
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: requests = [], isLoading } = useGetRequestsQuery();
  const t = getTranslations(language);

  const stats = useMemo(() => {
    const list =
      user?.role === "admin" ? requests : requests.filter((r) => r.userId === user?.id);
    const total = list.length;
    const open = list.filter(
      (r) => r.status === "pending" || r.status === "in_progress"
    ).length;
    const closed = list.filter(
      (r) => r.status === "resolved" || r.status === "rejected"
    ).length;
    return { total, open, closed };
  }, [requests, user?.id, user?.role]);

  if (isLoading) {
    return (
      <RequireAuth>
        <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-900">
          <Loader2 className="h-12 w-12 animate-spin text-slate-400" />
        </div>
      </RequireAuth>
    );
  }

  return (
    <RequireAuth>
      <div className="min-h-screen bg-slate-100 px-4 py-8 dark:bg-slate-900">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.home}
          </Link>
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-700">
              <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-slate-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-600">
                  <User className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                </span>
                {t.profileTitle}
              </h1>
            </div>
            <div className="p-6">
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <User className="h-4 w-4" />
                  {t.myAccount}
                </h2>
                <dl className="flex flex-col gap-4">
                  <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-600 dark:bg-slate-800/30">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.name}
                      </dt>
                      <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                        {user?.name}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-600 dark:bg-slate-800/30">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.email}
                      </dt>
                      <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                        {user?.email}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-600 dark:bg-slate-800/30">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.role}
                      </dt>
                      <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                        {user?.role === "admin" ? t.roleAdmin : t.roleStandard}
                      </dd>
                    </div>
                  </div>
                </dl>
              </section>
              <section className="mt-8">
                <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <BarChart3 className="h-4 w-4" />
                  {t.statistics}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800/50">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-600">
                      <FileText className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                    </span>
                    <div>
                      <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {stats.total}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                        {t.totalRequests}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800/50">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
                      <Inbox className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </span>
                    <div>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {stats.open}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                        {t.openRequests}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800/50">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/40">
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </span>
                    <div>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {stats.closed}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                        {t.closedRequests}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
