// combine all reducers here.
import { combineSlices } from "@reduxjs/toolkit";

import { cartSlice } from "./cart";
import { courseSlice } from "./course";
import { coursesSlice } from "./courses";
import { globalSlice } from "./global";

const rootReducer = combineSlices(
  cartSlice,
  courseSlice,
  coursesSlice,
  globalSlice
);

export default rootReducer;
