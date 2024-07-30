import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from '../redux/formSlice/FormSlice';

const useContactForm = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [showAdditionalFields, setShowAdditionalFields] = useState(
    formData.showAdditionalFields || false
  );
  const [disableSurname, setDisableSurname] = useState(
    formData.disableSurname || false
  );
  const [disableGivenNames, setDisableGivenNames] = useState(
    formData.disableGivenNames || false
  );
  const [disableOrganizationName, setDisableOrganizationName] = useState(
    formData.disableOrganizationName || false
  );
  const [disableEmailAddress, setDisableEmailAddress] = useState(
    formData.disableEmailAddress || false
  );

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [form, formData]);

  useEffect(() => {
    dispatch(
      saveFormData({
        ...formData,
        showAdditionalFields,
        disableSurname,
        disableGivenNames,
        disableOrganizationName,
        disableEmailAddress,
      })
    );
  }, [
    showAdditionalFields,
    disableSurname,
    disableGivenNames,
    disableOrganizationName,
    disableEmailAddress,
    dispatch,
  ]);

  const handleRelationshipChange = (value) => {
    setShowAdditionalFields(value !== '- SELECT ONE -');
  };

  const onFormValuesChange = (changedValues, allValues) => {
    dispatch(saveFormData(allValues));
  };

  return {
    showAdditionalFields,
    handleRelationshipChange,
    disableSurname,
    setDisableSurname,
    disableGivenNames,
    setDisableGivenNames,
    disableOrganizationName,
    setDisableOrganizationName,
    disableEmailAddress,
    setDisableEmailAddress,
    onFormValuesChange,
  };
};

export default useContactForm;
