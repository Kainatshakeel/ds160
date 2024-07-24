import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { saveFormData } from "../../../redux/formSlice/FormSlice";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const useTravel = (form) => {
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
  const [selectors, setSelectors] = useState(formData.selectors || [{ id: 1 }]);
  const [locations, setLocations] = useState(formData.locations || [{ id: 1 }]);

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
      })
    );
  }, [
    isDisabled,
    isDisabledState,
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    dispatch,
  ]);

  const handleRadioChange = (e) => {
    setShowAdditionalInputs(e.target.value === "yes");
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
  const addSelector = () => {
    setSelectors([...selectors, { id: selectors.length + 1 }]);
  };

  const removeSelector = (id) => {
    setSelectors(selectors.filter((selector) => selector.id !== id));
  };
  const addLocations = () => {
    setLocations([...locations, { id: locations.length + 1 }]);
  };

  const removeLocations = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  }

  return {
    showAdditionalInputs,
    additionalInputs,
    handleRadioChange,
    addInput,
    removeInput,
    selectors,
    removeSelector,
    addSelector,
    locations,
    addLocations,
    removeLocations
  };
};

export default useTravel;
