import { createSlice } from "@reduxjs/toolkit";
import { dummyData } from "../data/dummyData";

const tableSlice = createSlice({
  name: "table",
  initialState: {
    data: dummyData, // original data
    filteredData: dummyData, // filter/sort ke baad ka data
  },
  reducers: {
    setFilteredData: (state, action) => {
      state.filteredData = action.payload;
    },
  },
});

export const { setFilteredData } = tableSlice.actions;
export default tableSlice.reducer;
