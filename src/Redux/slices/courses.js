import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// in Redux if we want make async actions we must use createAsyncThunk and in reducers we must replace extraReducers instead of that and get all courses information from db.json that also we made this api with JSON server.

// async Actions : we get all information of courses by using this function below.
export const fetchCourses = createAsyncThunk(
  "courses/fetchCoursesStatus",
  async (arg, { rejectWithValue }) => {
    try {
      // this url below for our information of courses in db.json that make manually in fact is fake api.
      const response = await fetch("http://localhost:9000/courses");
      const courses = await response.json();
      return courses;
    } catch (err) {
      return rejectWithValue("There was an error receiving information");
    }
  }
);

export const coursesSlice = createSlice({
  name: "courses",
  initialState: {
    data: [],
    loading: false,
    errorMessage: null,
  },
  reducers: {
    // getCourses: (state, action) => {},
    // getCourseById: (state, action) => {},
    // deleteCourseById: (state, action) => {},
    // editCourseById: (state, action) => {},
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCourses.fulfilled, (state, action) => {
      // new value of state and this value in fact move to new initialState value :
      state.data = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchCourses.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(fetchCourses.rejected, (state, action) => {
      state.errorMessage = action.payload;
      state.loading = false;
    });
  },
});

// export const { getCourses, getCourseById, deleteCourseById, editCourseById } =
//   coursesSlice.actions;

export default coursesSlice.reducer;
