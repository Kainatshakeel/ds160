import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { saveFormData } from "../../../redux/formSlice/FormSlice";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const usePersonalInformation = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [isDisabledInfo2, setIsDisabledInfo2] = useState(formData.isDisabledInfo2 || false);
  const [isDisabledStateInfo2, setIsDisabledStateInfo2] = useState(
    formData.isDisabledStateInfo2 || false
  );
  const [isDisabledIdNumberInfo2, setIsDisabledIdNumberInfo2] = useState(
    formData.isDisabledIdNumberInfo2 || false
  )
  const [showAdditionalInputsInfo2, setShowAdditionalInputsInfo2] = useState(
    formData.showAdditionalInputsInfo2 || false
  );
  const [showAdditionalInputsFurtherMoreInfo2, setShowAdditionalInputsFurtherMoreInfo2] =
    useState(formData.showAdditionalInputsFurtherMoreInfo2 || false);
  const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState(
    formData.additionalInputsInfo2 || [{ id: 1 }]
  );
  const [showTelecodeInputsInfo2, setShowTelecodeInputsInfo2] = useState(
    formData.showTelecodeInputsInfo2 || false
  );
  const [telecodeInputsInfo2, setTelecodeInputsInfo2] = useState(
    formData.telecodeInputsInfo2 || [{ id: 1 }]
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
        isDisabledInfo2,
        isDisabledStateInfo2,
        isDisabledIdNumberInfo2,
        showAdditionalInputsInfo2,
        additionalInputsInfo2,
        showTelecodeInputsInfo2,
        telecodeInputsInfo2,
      })
    );
  }, [
    isDisabledInfo2,
    isDisabledStateInfo2,
    isDisabledIdNumberInfo2,
    showAdditionalInputsInfo2,
    additionalInputsInfo2,
    showTelecodeInputsInfo2,
    telecodeInputsInfo2,
    dispatch,
  ]);

  const handleCheckboxChangeInfo2 = (e) => {
    setIsDisabledInfo2(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabledInfo2: e.target.checked }));
  };

  const handleCheckboxChangeStateInfo2 = (e) => {
    setIsDisabledStateInfo2(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabledStateInfo2: e.target.checked }));
  };
  const handleCheckboxChangeIdNumberInfo2 = (e) => {
    setIsDisabledIdNumberInfo2(e.target.checked);
    dispatch(saveFormData({ ...formData, isDisabledIdNumberInfo2: e.target.checked }));
  };

  const handleRadioChangeInfo2 = (e) => {
    setShowAdditionalInputsInfo2(e.target.value === "yes");
  };
  const handleRadioChangeFurtherInputInfo2 = (e) => {
    setShowAdditionalInputsFurtherMoreInfo2(e.target.value === "yesFurtherMore");
  };

  const handleTelecodeRadioChangeInfo2 = (e) => {
    setShowTelecodeInputsInfo2(e.target.value === "yes");
  };

  const addInputInfo2 = () => {
    setAdditionalInputsInfo2([
      ...additionalInputsInfo2,
      { id: additionalInputsInfo2.length + 1 },
    ]);
  };

  const removeInputInfo2 = (id) => {
    setAdditionalInputsInfo2(additionalInputsInfo2.filter((input) => input.id !== id));
  };

  const addTelecodeInputInfo2 = () => {
    setTelecodeInputsInfo2([...telecodeInputsInfo2, { id: telecodeInputsInfo2.length + 1 }]);
  };

  const removeTelecodeInputInfo2 = (id) => {
    setTelecodeInputsInfo2(telecodeInputsInfo2.filter((input) => input.id !== id));
  };

  return {
    isDisabledInfo2,
    isDisabledStateInfo2,
    isDisabledIdNumberInfo2,
    showAdditionalInputsInfo2,
    additionalInputsInfo2,
    showTelecodeInputsInfo2,
    telecodeInputsInfo2,
    handleCheckboxChangeInfo2,
    handleCheckboxChangeStateInfo2,
    handleCheckboxChangeIdNumberInfo2,
    handleRadioChangeInfo2,
    handleTelecodeRadioChangeInfo2,
    addInputInfo2,
    removeInputInfo2,
    addTelecodeInputInfo2,
    removeTelecodeInputInfo2,
    handleRadioChangeFurtherInputInfo2,
    showAdditionalInputsFurtherMoreInfo2,
  };
};

export default usePersonalInformation;
