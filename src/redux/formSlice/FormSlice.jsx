import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
      // state.formData = action.payload;
    },
    clearFormData: (state) => {
      state.formData = initialState.formData;
    },
  },
});

export const { saveFormData, clearFormData } = formSlice.actions;
export default formSlice.reducer;
