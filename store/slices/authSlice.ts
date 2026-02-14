import { createSlice } from "@reduxjs/toolkit";
import type { User } from "@/types";

const AUTH_KEY = "customer-request-auth";

function loadUserFromStorage(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

interface AuthSliceState {
  user: User | null;
  isAuthenticated: boolean;
  /** localStorage'dan yükleme tamamlandı mı? Redirect öncesi beklemek için. */
  initialized: boolean;
}

const initialState: AuthSliceState = {
  user: null,
  isAuthenticated: false,
  initialized: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    initFromStorage(state) {
      const user = loadUserFromStorage();
      if (user) {
        state.user = user;
        state.isAuthenticated = true;
      }
      state.initialized = true;
    },
    setUser(state, action: { payload: User | null }) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      if (typeof window !== "undefined") {
        if (action.payload) {
          localStorage.setItem(AUTH_KEY, JSON.stringify(action.payload));
        } else {
          localStorage.removeItem(AUTH_KEY);
        }
      }
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      if (typeof window !== "undefined") {
        localStorage.removeItem(AUTH_KEY);
      }
    },
  },
});

export const { setUser, logout, initFromStorage } = authSlice.actions;
export default authSlice.reducer;
