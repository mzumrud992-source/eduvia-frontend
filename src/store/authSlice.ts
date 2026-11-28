import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthResponse, User } from "../types";

interface AuthState {
  token: string | null;
  user: User | null;
}

function loadAuth(): AuthState {
  try {
    const raw = localStorage.getItem("auth");
    if (raw) return JSON.parse(raw) as AuthState;
  } catch {
    // boş saxlanılıb
  }
  return { token: null, user: null };
}

const authSlice = createSlice({
  name: "auth",
  initialState: loadAuth(),
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;