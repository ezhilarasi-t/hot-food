import { createSlice } from "@reduxjs/toolkit";

const DataList = createSlice({
  name: "productfooddata",

  initialState: {},

  reducers: {
    updatefooddata: (state, action) => {},
  },
});

export const { updatefooddata } = DataList.actions;

export default DataList;
