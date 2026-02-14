"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";

/**
 * Giriş yapılmamışsa /login'e yönlendirir.
 * Giriş yapılmışsa ana sayfa içeriğini (talep listesine link) gösterir.
 */
export function RedirectToLogin() {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const user = useSelector((state: RootState) => state.auth.user);
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isAuthenticated && pathname === "/") {
      router.replace("/login");
    }
  }, [isAuthenticated, pathname, router]);

  if (!isAuthenticated) {
    return (
      <main className="flex flex-col items-center gap-4 py-16">
        <p className="text-slate-600 dark:text-slate-400">{t.redirecting}</p>
      </main>
    );
  }

  return (
    <main className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
        {t.welcomePrefix}, {user?.name}
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        {t.role}: {user?.role === "admin" ? t.roleAdmin : t.roleStandard}
      </p>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        {t.welcomeSubtitle}
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-600 dark:hover:bg-slate-500"
      >
        {t.requestsPage} →
      </Link>
    </main>
  );
}
