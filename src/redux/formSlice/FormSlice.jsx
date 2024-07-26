// src/reduxSlice/formSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    passportType: '',
    passportNumber: '',
    isDoesNotApply: false,
    country: '',
    city: '',
    state: '',
    region: '',
    issuanceDate: null,
    expirationDate: null,
    noExpiration: false,
    lostPassport: 'no',
    lostPassportDetails: [{
      id: 1,
      number: '',
      doNotKnow: false,
      country: '',
      explanation: ''
    }]
  }
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    saveFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    clearFormData: (state) => {
      state.formData = initialState.formData;
    }
  }
});

export const { saveFormData, clearFormData } = formSlice.actions;
export default formSlice.reducer;
