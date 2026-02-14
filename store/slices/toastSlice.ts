import { createSlice } from "@reduxjs/toolkit";

export type ToastType = "success" | "error";

interface ToastState {
  message: string;
  type: ToastType;
  visible: boolean;
}

const initialState: ToastState = {
  message: "",
  type: "success",
  visible: false,
};

export const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast(state, action: { payload: { message: string; type?: ToastType } }) {
      state.message = action.payload.message;
      state.type = action.payload.type ?? "success";
      state.visible = true;
    },
    hideToast(state) {
      state.visible = false;
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
