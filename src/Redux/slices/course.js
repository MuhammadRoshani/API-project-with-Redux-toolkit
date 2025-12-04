import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchCourseById = createAsyncThunk(
  "course/fetchCourseByIdStatus",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`http://localhost:9000/courses/${id}`);
      const course = await response.json();
      return course;
    } catch (err) {
      return rejectWithValue("There was an error receiving information");
    }
  }
);

export const courseSlice = createSlice({
  name: "course",
  initialState: {
    data: [],
    loading: false,
    errorMessage: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCourseById.fulfilled, (state, action) => {
      state.data = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchCourseById.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(fetchCourseById.rejected, (state, action) => {
      state.errorMessage = action.payload;
      state.loading = false;
    });
  },
});

export default courseSlice.reducer;
