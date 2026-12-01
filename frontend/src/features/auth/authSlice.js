
import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("campusmate_user");
const savedToken = localStorage.getItem("campusmate_token");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  isAuthenticated: Boolean(savedToken)
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;

      state.user = user;
      state.token = token;
      state.isAuthenticated = true;

      localStorage.setItem(
        "campusmate_user",
        JSON.stringify(user)
      );

      localStorage.setItem("campusmate_token", token);
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem("campusmate_user");
      localStorage.removeItem("campusmate_token");
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
