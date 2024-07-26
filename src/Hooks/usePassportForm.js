import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from '../redux/formSlice/FormSlice';
import moment from 'moment';

const usePassportForm = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [passportType, setPassportType] = useState(formData.passportType || null);
  const [passportNumber, setPassportNumber] = useState(formData.passportNumber || '');
  const [isDoesNotApply, setIsDoesNotApply] = useState(formData.isDoesNotApply || false);
  const [country, setCountry] = useState(formData.country || null);
  const [city, setCity] = useState(formData.city || '');
  const [state, setState] = useState(formData.state || '');
  const [region, setRegion] = useState(formData.region || null);
  const [issuanceDate, setIssuanceDate] = useState(formData.issuanceDate ? moment(formData.issuanceDate) : null);
  const [expirationDate, setExpirationDate] = useState(formData.expirationDate ? moment(formData.expirationDate) : null);
  const [noExpiration, setNoExpiration] = useState(formData.noExpiration || false);
  const [lostPassport, setLostPassport] = useState(formData.lostPassport || 'no');
  const [lostPassportDetails, setLostPassportDetails] = useState(formData.lostPassportDetails || [{
    id: 1,
    number: '',
    doNotKnow: false,
    country: '',
    explanation: ''
  }]);

  useEffect(() => {
    const initialValues = { ...formData };
    if (initialValues.issuanceDate) {
      initialValues.issuanceDate = moment(initialValues.issuanceDate);
    }
    if (initialValues.expirationDate) {
      initialValues.expirationDate = moment(initialValues.expirationDate);
    }
    form.setFieldsValue(initialValues);
  }, [form, formData]);

  useEffect(() => {
    const serializedFormData = {
      passportType,
      passportNumber,
      isDoesNotApply,
      country,
      city,
      state,
      region,
      issuanceDate: issuanceDate ? issuanceDate.toISOString() : null,
      expirationDate: expirationDate ? expirationDate.toISOString() : null,
      noExpiration,
      lostPassport,
      lostPassportDetails
    };

    dispatch(saveFormData(serializedFormData));
  }, [
    passportType,
    passportNumber,
    isDoesNotApply,
    country,
    city,
    state,
    region,
    issuanceDate,
    expirationDate,
    noExpiration,
    lostPassport,
    lostPassportDetails,
    dispatch,
  ]);

  const handleLostPassportChange = (e) => {
    setLostPassport(e.target.value);
  };

  const handleLostPassportDetailsChange = (id, field, value) => {
    setLostPassportDetails(prevDetails =>
      prevDetails.map(detail =>
        detail.id === id ? { ...detail, [field]: value } : detail
      )
    );
  };

  const addLostPassportDetail = () => {
    setLostPassportDetails(prevDetails => [
      ...prevDetails,
      { id: Date.now(), number: '', doNotKnow: false, country: '', explanation: '' }
    ]);
  };

  const removeLostPassportDetail = (id) => {
    setLostPassportDetails(prevDetails =>
      prevDetails.filter(detail => detail.id !== id)
    );
  };

  return {
    passportType, setPassportType,
    passportNumber, setPassportNumber,
    isDoesNotApply, setIsDoesNotApply,
    country, setCountry,
    city, setCity,
    state, setState,
    region, setRegion,
    issuanceDate, setIssuanceDate,
    expirationDate, setExpirationDate,
    noExpiration, setNoExpiration,
    lostPassport, handleLostPassportChange,
    lostPassportDetails, handleLostPassportDetailsChange,
    addLostPassportDetail, removeLostPassportDetail
  };
};

export default usePassportForm;
