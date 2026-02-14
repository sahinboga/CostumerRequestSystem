import { createSlice } from "@reduxjs/toolkit";

const THEME_KEY = "customer-request-theme";

export type ThemeMode = "light" | "dark" | "system";

function loadThemeFromStorage(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    // ignore
  }
  return "dark";
}

export const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: "dark" as ThemeMode },
  reducers: {
    setTheme(_, action: { payload: ThemeMode }) {
      if (typeof window !== "undefined") {
        localStorage.setItem(THEME_KEY, action.payload);
      }
      return { mode: action.payload };
    },
    initFromStorage(state) {
      state.mode = loadThemeFromStorage();
    },
  },
});

export const { setTheme, initFromStorage } = themeSlice.actions;
export default themeSlice.reducer;
