import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {},
    logOut: (state, action) => {},
  },
});

export const { login, logOut } = userSlice.actions;
export default userSlice.reducer;
