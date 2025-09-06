import { configureStore } from "@reduxjs/toolkit";

// import { updatefooddata } from "./ProductListSlice";

const store = configureStore({
  reducer: {
    // productfooddata: updatefooddata.reducer,
  },
});

export default store;
