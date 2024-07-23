import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { saveFormData } from "../../../redux/formSlice/FormSlice";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const usePersonalInformation = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [isDisabled, setIsDisabled] = useState(formData.isDisabled || false);
  const [isDisabledState, setIsDisabledState] = useState(
    formData.isDisabledState || false
  );
  const [isDisabledIdNumber, setIsDisabledIdNumber] = useState(
    formData.isDisabledIdNumber || false
  )
  const [showAdditionalInputs, setShowAdditionalInputs] = useState(
    formData.showAdditionalInputs || false
  );
  const [showAdditionalInputsFurtherMore, setShowAdditionalInputsFurtherMore] =
    useState(formData.showAdditionalInputsFurtherMore || false);
  const [additionalInputs, setAdditionalInputs] = useState(
    formData.additionalInputs || [{ id: 1 }]
  );
  const [showTelecodeInputs, setShowTelecodeInputs] = useState(
    formData.showTelecodeInputs || false
  );
  const [telecodeInputs, setTelecodeInputs] = useState(
    formData.telecodeInputs || [{ id: 1 }]
  );

  useEffect(() => {
    const initialValues = { ...formData };
    if (initialValues.dob) {
      initialValues.dob = moment(initialValues.dob);
    }
    form.setFieldsValue(initialValues);
  }, [form, formData]);

  useEffect(() => {
    dispatch(
      saveFormData({
        ...formData,
        isDisabled,
        isDisabledState,
        isDisabledIdNumber,
        showAdditionalInputs,
        additionalInputs,
        showTelecodeInputs,
        telecodeInputs,
      })
    );
  }, [
    isDisabled,
    isDisabledState,
    isDisabledIdNumber,
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    dispatch,
  ]);

  const handleCheckboxChange = (e) => {
    setIsDisabled(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabled: e.target.checked }));
  };

  const handleCheckboxChangeState = (e) => {
    setIsDisabledState(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabledState: e.target.checked }));
  };
  const handleCheckboxChangeIdNumber = (e) => {
    setIsDisabledIdNumber(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabledIdNumber: e.target.checked }));
  };

  const handleRadioChange = (e) => {
    setShowAdditionalInputs(e.target.value === "yes");
  };
  const handleRadioChangeFurtherInput = (e) => {
    setShowAdditionalInputsFurtherMore(e.target.value === "yesFurtherMore");
  };

  const handleTelecodeRadioChange = (e) => {
    setShowTelecodeInputs(e.target.value === "yes");
  };

  const addInput = () => {
    setAdditionalInputs([
      ...additionalInputs,
      { id: additionalInputs.length + 1 },
    ]);
  };

  const removeInput = (id) => {
    setAdditionalInputs(additionalInputs.filter((input) => input.id !== id));
  };

  const addTelecodeInput = () => {
    setTelecodeInputs([...telecodeInputs, { id: telecodeInputs.length + 1 }]);
  };

  const removeTelecodeInput = (id) => {
    setTelecodeInputs(telecodeInputs.filter((input) => input.id !== id));
  };

  return {
    isDisabled,
    isDisabledState,
    isDisabledIdNumber,
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    handleCheckboxChange,
    handleCheckboxChangeState,
    handleCheckboxChangeIdNumber,
    handleRadioChange,
    handleTelecodeRadioChange,
    addInput,
    removeInput,
    addTelecodeInput,
    removeTelecodeInput,
    handleRadioChangeFurtherInput,
    showAdditionalInputsFurtherMore,
  };
};

export default usePersonalInformation;
