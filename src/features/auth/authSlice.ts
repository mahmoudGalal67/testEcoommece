import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserInfo {
  id: number;
  name: string;
  email: string;
}

interface AuthState {
  user: UserInfo | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: "null",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ access_token: string; userInfo: UserInfo }>
    ) => {
      state.token = action.payload.access_token;
      state.user = action.payload.userInfo;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
