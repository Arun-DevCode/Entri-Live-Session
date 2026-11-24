import { createSlice } from "@reduxjs/toolkit";

// State
const initialState = {
  credentials: {
    name: "",
    email: "",
    password: "",
  },
};

// Reducer : Action Creator
const reducers = {
  createUser: (state, action) => {},
};

// Config Slice
const UserSlice = createSlice({
  name: "User",
  initialState,
  reducers,
});

// Export
export const UserReducer = UserSlice.reducer; // Reducers
export const UserActions = UserSlice.actions; // Actions