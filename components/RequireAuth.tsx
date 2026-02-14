"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { getTranslations } from "@/lib/translations";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, initialized } = useSelector((state: RootState) => ({
    isAuthenticated: state.auth.isAuthenticated,
    initialized: state.auth.initialized,
  }));
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  useEffect(() => {
    if (typeof window === "undefined" || !initialized) return;
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [initialized, isAuthenticated, router]);

  if (!initialized) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-slate-600 dark:text-slate-400">{t.loading}</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-slate-600 dark:text-slate-400">{t.redirecting}</p>
      </div>
    );
  }

  return <>{children}</>;
}
