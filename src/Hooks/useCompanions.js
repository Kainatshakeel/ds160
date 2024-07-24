import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const useCompanions = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [isDisabled, setIsDisabled] = useState(formData.isDisabled || false);
  const [isDisabledState, setIsDisabledState] = useState(
    formData.isDisabledState || false
  );
  const [showAdditionalInputs, setShowAdditionalInputs] = useState(
    formData.showAdditionalInputs || false
  );
  const [additionalInputs, setAdditionalInputs] = useState(
    formData.additionalInputs || [{ id: 1 }]
  );
  const [showTelecodeInputs, setShowTelecodeInputs] = useState(
    formData.showTelecodeInputs || false
  );
  const [telecodeInputs, setTelecodeInputs] = useState(
    formData.telecodeInputs || [{ id: 1 }]
  );

  const [showSecondaryQuestion, setShowSecondaryQuestion] = useState(false);
  const [secondaryAnswer, setSecondaryAnswer] = useState(null);

  useEffect(() => {
    const initialValues = { ...formData };
    if (initialValues.dob) {
      initialValues.dob = initialValues.dob ? moment(initialValues.dob) : null;
    }
    form.setFieldsValue(initialValues);
  }, [form, formData]);

  useEffect(() => {
    dispatch(
      saveFormData({
        ...formData,
        isDisabled,
        isDisabledState,
        showAdditionalInputs,
        additionalInputs,
        showTelecodeInputs,
        telecodeInputs,
        showSecondaryQuestion,
        secondaryAnswer,
      })
    );
  }, [
    isDisabled,
    isDisabledState,
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    showSecondaryQuestion,
    secondaryAnswer,
    dispatch,
  ]);

  const handlePrimaryRadioChange = (e) => {
    setShowAdditionalInputs(e.target.value === "yes");
    setShowSecondaryQuestion(e.target.value === "yes");
    if (e.target.value === "no") {
      setSecondaryAnswer(null);
    }
  };

  const handleSecondaryRadioChange = (e) => {
    setSecondaryAnswer(e.target.value);
  };

  return {
    showAdditionalInputs,
    additionalInputs,
    showSecondaryQuestion,
    secondaryAnswer,
    handlePrimaryRadioChange,
    handleSecondaryRadioChange,
  };
};

export default useCompanions;
