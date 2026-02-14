"use client";

import { useMemo, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store";
import { initFromStorage as initAuth } from "@/store/slices/authSlice";
import { initFromStorage as initLocale } from "@/store/slices/localeSlice";
import { initFromStorage as initTheme } from "@/store/slices/themeSlice";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const store = useMemo(() => makeStore(), []);

  useEffect(() => {
    store.dispatch(initAuth());
    store.dispatch(initLocale());
    store.dispatch(initTheme());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
