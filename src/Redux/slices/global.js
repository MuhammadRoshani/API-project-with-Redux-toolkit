import { createSlice } from "@reduxjs/toolkit";

export const globalSlice = createSlice({
  name: "global",
  initialState: { theme: "light" },
  reducers: {
    // switch between dark and light mode :
    // actionCreator:
    toggleTheme: (state, action) => {
      return action.payload === "light"
        ? { theme: "dark" }
        : { theme: "light" };
    },
  },
});

export const { toggleTheme } = globalSlice.actions;
export default globalSlice.reducer;
