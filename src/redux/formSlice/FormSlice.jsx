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
    }],
    // Additional fields
    surnames: '',
    givenNames: '',
    organizationName: '',
    relationship: '',
    streetAddress1: '',
    streetAddress2: '',
    zipCode: '',
    phoneNumber: '',
    email: '',
    disableSurname: false,
    disableGivenNames: false,
    disableOrganizationName: false,
    disableEmailAddress: false,
    showAdditionalFields: false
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
