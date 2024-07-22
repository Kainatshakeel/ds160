// src/reduxSlice/formSlice.js
import { createSlice } from '@reduxjs/toolkit';

const formSlice = createSlice({
  name: 'form',
  initialState: {
    formData: {}
  },
  reducers: {
    saveFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    clearFormData: (state) => {
      state.formData = {};
    }
  }
});

export const { saveFormData, clearFormData } = formSlice.actions;
export default formSlice.reducer;
