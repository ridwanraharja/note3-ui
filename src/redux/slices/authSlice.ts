import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
  hasTokenAccess: boolean;
  isCheckingAccess: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  hasTokenAccess: false,
  isCheckingAccess: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setTokenAccess: (state, action: PayloadAction<boolean>) => {
      state.hasTokenAccess = action.payload;
    },
    setCheckingAccess: (state, action: PayloadAction<boolean>) => {
      state.isCheckingAccess = action.payload;
    },
  },
});

export const { setAuthenticated, setTokenAccess, setCheckingAccess } =
  authSlice.actions;
export default authSlice.reducer;
