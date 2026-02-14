import { createSlice } from "@reduxjs/toolkit";
import type { Language } from "@/types";

const LOCALE_KEY = "customer-request-locale";

function loadLocaleFromStorage(): Language {
  if (typeof window === "undefined") return "tr";
  try {
    const stored = localStorage.getItem(LOCALE_KEY);
    if (stored === "en" || stored === "tr") return stored;
  } catch {
    // ignore
  }
  return "tr";
}

export const localeSlice = createSlice({
  name: "locale",
  initialState: { language: "tr" as Language },
  reducers: {
    setLanguage(_, action: { payload: Language }) {
      if (typeof window !== "undefined") {
        localStorage.setItem(LOCALE_KEY, action.payload);
      }
      return { language: action.payload };
    },
    initFromStorage(state) {
      state.language = loadLocaleFromStorage();
    },
  },
});

export const { setLanguage, initFromStorage } = localeSlice.actions;
export default localeSlice.reducer;
