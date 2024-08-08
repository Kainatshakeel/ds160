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

  // useEffect(() => {
  //   const initialValues = { ...formData };
  //   if (initialValues.dob) {
  //     initialValues.dob = moment(initialValues.dob, "YYYY-MM-DD");
  //   }
  //   form.setFieldsValue(initialValues);
  //   console.log("Initial form values set:", initialValues);
  // }, [form, formData]);

  // useEffect(() => {
  //   dispatch(
  //     saveFormData({
  //       ...formData,
  //       isDisabled,
  //       isDisabledState,
  //     })
  //   );
  //   console.log("Form data updated:", { ...formData, isDisabled, isDisabledState });
  // }, [isDisabled, isDisabledState, dispatch]);

  const handleDisableClick = () => {
    setIsDisabled(!isDisabled);
    dispatch(saveFormData({ ...formData, isDisabled: !isDisabled }));
  };

  const handleDisableStateClick = () => {
    setIsDisabledState(!isDisabledState);
    dispatch(saveFormData({ ...formData, isDisabledState: !isDisabledState }));
  };

  return {
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
  };
};

export default usePersonalInfo;
