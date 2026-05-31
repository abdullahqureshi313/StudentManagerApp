import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Abdullah Qureshi",
  email: "student@example.com",
  isLoggedIn: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },
    logoutUser: (state) => {
      state.isLoggedIn = false;
    },
  },
});

export const { updateUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;