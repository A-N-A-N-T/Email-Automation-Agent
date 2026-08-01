import { createSlice } from "@reduxjs/toolkit";

// Load persisted auth state from localStorage (survives page reloads & back navigation)
const loadUser = () => {
  try {
    const stored = localStorage.getItem("authUser");
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const persistedUser = loadUser();

const initialState = {
  user: persistedUser,
  isAuthenticated: persistedUser !== null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;

      // Persist to localStorage so auth survives reloads & back navigation
      localStorage.setItem("authUser", JSON.stringify(action.payload));
    },

    logout(state) {
      state.user = null;
      state.isAuthenticated = false;

      // Clear persisted auth
      localStorage.removeItem("authUser");
    },
  },
});

export const {
  setUser,
  logout,
} = authSlice.actions;

export default authSlice.reducer;