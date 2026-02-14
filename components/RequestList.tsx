"use client";

import Link from "next/link";
import { useMemo } from "react";
import { MessageCircle, Tag, Calendar, FileText, ChevronRight, Loader2 } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import type { Request } from "@/types";
import { useGetRequestsQuery } from "@/store/api/requestsApi";
import { getTranslations } from "@/lib/translations";
import { getCategoryLabel, getStatusLabel } from "@/lib/requestLabels";

function filterRequests(
  items: Request[],
  userId: string,
  isAdmin: boolean,
  name: string,
  category: string,
  status: string
): Request[] {
  let list = isAdmin ? items : items.filter((r) => r.userId === userId);
  const nameLower = name.trim().toLowerCase();
  if (nameLower) {
    list = list.filter(
      (r) =>
        r.title.toLowerCase().includes(nameLower) ||
        r.description.toLowerCase().includes(nameLower)
    );
  }
  if (category) list = list.filter((r) => r.category === category);
  if (status) list = list.filter((r) => r.status === status);
  return list;
}

function formatDate(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleDateString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function RequestList() {
  const language = useSelector((state: RootState) => state.locale.language);
  const user = useSelector((state: RootState) => state.auth.user);
  const filters = useSelector((state: RootState) => state.requests.filters);
  const { data: items = [], isLoading, isError } = useGetRequestsQuery();
  const t = getTranslations(language);
  const locale = language === "tr" ? "tr-TR" : "en-GB";

  const filtered = useMemo(() => {
    if (!user) return [];
    return filterRequests(
      items,
      user.id,
      user.role === "admin",
      filters.name,
      filters.category,
      filters.status
    );
  }, [items, user, filters.name, filters.category, filters.status]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16 dark:border-slate-700 dark:bg-slate-800">
        <Loader2 className="mb-4 h-12 w-12 animate-spin text-slate-400" />
        <p className="text-slate-500 dark:text-slate-400">{t.loading}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 py-16 dark:border-red-900/30 dark:bg-red-950/20">
        <p className="text-red-600 dark:text-red-400">{t.apiError}</p>
      </div>
    );
  }

  const formatCommentCount = (n: number) =>
    n === 1 ? t.commentCountOne : t.commentCount.replace("{{n}}", String(n));

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16 dark:border-slate-700 dark:bg-slate-800">
        <FileText className="mb-4 h-12 w-12 text-slate-300 dark:text-slate-500" />
        <p className="text-slate-500 dark:text-slate-400">{t.noRequests}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {filtered.map((req) => {
        const commentCount = req.comments?.length ?? 0;
        return (
          <li key={req.id}>
            <Link
              href={`/requests/${req.id}`}
              className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700">
                <FileText className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-semibold text-slate-900 group-hover:text-slate-700 dark:text-slate-100 dark:group-hover:text-slate-200">
                    {req.title}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      req.status === "resolved"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200"
                        : req.status === "rejected"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200"
                          : req.status === "in_progress"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200"
                            : "bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100"
                    }`}
                  >
                    {getStatusLabel(req.status, language)}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                  {req.description || "—"}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" />
                    {getCategoryLabel(req.category, language)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5" />
                    {formatCommentCount(commentCount)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(req.createdAt, locale)}
                  </span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-slate-600 dark:group-hover:text-slate-300" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
