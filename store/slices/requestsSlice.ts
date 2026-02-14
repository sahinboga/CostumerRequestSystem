import { createSlice } from "@reduxjs/toolkit";
import type { RequestCategory, RequestStatus } from "@/types";

export interface RequestFiltersState {
  name: string;
  category: RequestCategory | "";
  status: RequestStatus | "";
}

const initialFilters: RequestFiltersState = {
  name: "",
  category: "",
  status: "",
};

export const requestsSlice = createSlice({
  name: "requests",
  initialState: {
    filters: initialFilters,
  },
  reducers: {
    setFilters(state, action: { payload: Partial<RequestFiltersState> }) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = initialFilters;
    },
  },
});

export const { setFilters, resetFilters } = requestsSlice.actions;
export default requestsSlice.reducer;
