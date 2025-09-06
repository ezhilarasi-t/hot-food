import { createSlice } from "@reduxjs/toolkit";

const SignInSignUP = createSlice({
  name: "SignInSignUpmodalHandler",

  initialState: false,

  reducers: {
    signInModal: (state, action) => {},
  },
});

export const { signInModal } = SignInSignUP.actions;

export default SignInSignUP;
