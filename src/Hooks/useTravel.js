import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const useTravel = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [showAdditionalInputsTravel, setShowAdditionalInputsTravel] = useState(
    formData.showAdditionalInputsTravel || false
  );
  const [additionalInputsTravel, setAdditionalInputsTravel] = useState(
    formData.additionalInputsTravel || [{ id: 1 }]
  );
  const [showNoOptionInputsTravel, setShowNoOptionInputsTravel] = useState(
    formData.showNoOptionInputs || false
  );
  const [noOptionSelected, setNoOptionSelected] = useState(null);
  const [selectors, setSelectors] = useState(formData.selectors || [{ id: 1, selectedPurpose: null }]);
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
        showAdditionalInputsTravel,
        additionalInputsTravel,
        selectors,
        locations,
        showNoOptionInputsTravel,
        noOptionSelected,
      })
    );
  }, [
    showAdditionalInputsTravel,
    additionalInputsTravel,
    selectors,
    locations,
    showNoOptionInputsTravel,
    noOptionSelected,
    dispatch,
  ]);

  const handleRadioChangeTravel = (e) => {
    setShowAdditionalInputsTravel(e.target.value === "yesTravel");
    setShowNoOptionInputsTravel(e.target.value === "noTravel");
  };

  const handleNoOptionChange = (value) => {
    setNoOptionSelected(value);
  };

  const handlePurposeChange = (value, id) => {
    setSelectors(selectors.map(selector => selector.id === id ? { ...selector, selectedPurpose: value } : selector));
  };

  const addSelector = () => {
    setSelectors([...selectors, { id: selectors.length + 1, selectedPurpose: null }]);
  };

  const removeSelector = (id) => {
    setSelectors(selectors.filter((selector) => selector.id !== id));
  };

  const addInput = () => {
    setAdditionalInputsTravel([
      ...additionalInputsTravel,
      { id: additionalInputsTravel.length + 1 },
    ]);
  };

  const removeInput = (id) => {
    setAdditionalInputsTravel(additionalInputsTravel.filter((input) => input.id !== id));
  };

  const addLocations = () => {
    setLocations([...locations, { id: locations.length + 1 }]);
  };

  const removeLocations = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  };

  return {
    showAdditionalInputsTravel,
    additionalInputsTravel,
    handleRadioChangeTravel,
    addInput,
    removeInput,
    selectors,
    removeSelector,
    addSelector,
    locations,
    addLocations,
    removeLocations,
    handlePurposeChange,
    showNoOptionInputsTravel,
    handleNoOptionChange,
    noOptionSelected,
  };
};

export default useTravel;
