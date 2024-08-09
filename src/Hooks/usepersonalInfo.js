import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../redux/formSlice/FormSlice";

const usePersonalInfo = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [isDisabled, setIsDisabled] = useState(formData.isDisabled || false);
  const [isDisabledState, setIsDisabledState] = useState(
    formData.isDisabledState || false
  );

  const handleDisableClick = () => {
    setIsDisabled(!isDisabled);
    dispatch(saveFormData({ ...formData, isDisabled: !isDisabled }));
  };

  const handleDisableStateClick = () => {
    setIsDisabledState(!isDisabledState);
    dispatch(saveFormData({ ...formData, isDisabledState: !isDisabledState }));
  };
 


  const [dob, setDob] = useState(formData.dob || "");

  const handleDobChange = ( dateString) => {
    const serializedDate = JSON.stringify(dateString);
    setDob(dateString);
    console.log(serializedDate)
    dispatch(saveFormData({ ...formData, dob: serializedDate }));
  };

  return {
    handleDobChange,
    dob,
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
  };
};

export default usePersonalInfo;
