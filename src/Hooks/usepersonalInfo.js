import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment";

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
 
  // const [dob, setDob] = useState(
  //   formData.dob ? moment(formData.dob) : null
  // );

  // useEffect(() => {
  //   // Check if dob exists in local storage
  //   const storedDob = localStorage.getItem('dob');
  //   if (storedDob) {
  //     setDob(moment(JSON.parse(storedDob)));
  //   }
  // }, []);

  const handleDobChange = (date, dateString) => {
      localStorage.setItem('dob', JSON.stringify(date.toISOString()));
      dispatch(saveFormData({ ...formData, dob: date.toISOString() }));
     
  };



  return {
    handleDobChange,
    // dob,
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
  };
};

export default usePersonalInfo;
