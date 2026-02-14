"use client";

import { useDispatch, useSelector } from "react-redux";
import { Search, Tag, Filter, RotateCcw } from "lucide-react";
import type { RootState } from "@/store";
import { setFilters, resetFilters } from "@/store/slices/requestsSlice";
import type { RequestCategory, RequestStatus } from "@/types";
import { getTranslations } from "@/lib/translations";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

export function RequestFilters() {
  const dispatch = useDispatch();
  const language = useSelector((state: RootState) => state.locale.language);
  const filters = useSelector((state: RootState) => state.requests.filters);
  const t = getTranslations(language);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/50">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
        <Filter className="h-4 w-4 text-slate-600 dark:text-slate-400" />
        {t.filter}
      </div>
      <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="filter-name" className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Search className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            {t.filterByName}
          </Label>
          <Input
            id="filter-name"
            type="search"
            placeholder={t.title}
            value={filters.name}
            onChange={(e) => dispatch(setFilters({ name: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="filter-category" className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Tag className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            {t.filterByCategory}
          </Label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => dispatch(setFilters({ category: e.target.value as RequestCategory | "" }))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">—</option>
            <option value="technical">{t.categoryTechnical}</option>
            <option value="billing">{t.categoryBilling}</option>
            <option value="support">{t.categorySupport}</option>
            <option value="other">{t.categoryOther}</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="filter-status" className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Filter className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            {t.filterByStatus}
          </Label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) => dispatch(setFilters({ status: e.target.value as RequestStatus | "" }))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">—</option>
            <option value="pending">{t.statusPending}</option>
            <option value="in_progress">{t.statusInProgress}</option>
            <option value="resolved">{t.statusResolved}</option>
            <option value="rejected">{t.statusRejected}</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => dispatch(resetFilters())}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-4 w-4" />
            {t.resetFilters}
          </button>
        </div>
      </div>
    </div>
  );
}
