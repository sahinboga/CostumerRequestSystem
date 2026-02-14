import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import localeReducer from "./slices/localeSlice";
import requestsReducer from "./slices/requestsSlice";
import themeReducer from "./slices/themeSlice";
import toastReducer from "./slices/toastSlice";
import { requestsApi } from "./api/requestsApi";

export function makeStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      locale: localeReducer,
      requests: requestsReducer,
      theme: themeReducer,
      toast: toastReducer,
      [requestsApi.reducerPath]: requestsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(requestsApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
