import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../redux/formSlice/FormSlice";
import moment from "moment/moment";

const useTravelInfo = (form) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);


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
        showAdditionalInputs,
        additionalInputs,
        showTelecodeInputs,
        telecodeInputs,
      })
    );
  }, [
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    dispatch,
  ]);

 

  const handleRadioChange = (e) => {
    setShowAdditionalInputs(e.target.value === "yeshandleRadioChange");
  };

  const handleTelecodeRadioChange = (e) => {
    setShowTelecodeInputs(e.target.value === "yeshandleTelecodeRadioChange");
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

  

  const handleRadioChangeInfo2 = (e) => {
    setShowAdditionalInputsInfo2(e.target.value === "yeshandleRadioChangeInfo2");
  };
  const handleRadioChangeFurtherInputInfo2 = (e) => {
    setShowAdditionalInputsFurtherMoreInfo2(e.target.value === "yesFurtherMore");
  };

  const handleTelecodeRadioChangeInfo2 = (e) => {
    setShowTelecodeInputsInfo2(e.target.value === "yeshandleTelecodeRadioChangeInfo2");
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
        showNoOptionInputsTravel,
        noOptionSelected,
      })
    );
  }, [
    showAdditionalInputsTravel,
    additionalInputsTravel,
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



//   const addInput = () => {
//     setAdditionalInputsTravel([
//       ...additionalInputsTravel,
//       { id: additionalInputsTravel.length + 1 },
//     ]);
//   };

//   const removeInput = (id) => {
//     setAdditionalInputsTravel(additionalInputsTravel.filter((input) => input.id !== id));
//   };

  const addLocations = () => {
    setLocations([...locations, { id: locations.length + 1 }]);
  };

  const removeLocations = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  };


  return {
   

    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    handleRadioChange,
    handleTelecodeRadioChange,
    addInput,
    removeInput,
    addTelecodeInput,
    removeTelecodeInput,



    // 22222
    showAdditionalInputsInfo2,
    additionalInputsInfo2,
    showTelecodeInputsInfo2,
    telecodeInputsInfo2,
    handleRadioChangeInfo2,
    handleTelecodeRadioChangeInfo2,
    addInputInfo2,
    removeInputInfo2,
    addTelecodeInputInfo2,
    removeTelecodeInputInfo2,
    showAdditionalInputsFurtherMoreInfo2,
    handleRadioChangeFurtherInputInfo2,
    

    showAdditionalInputsTravel,
    additionalInputsTravel,
    handleRadioChangeTravel,
    locations,
    addLocations,
    removeLocations,
    showNoOptionInputsTravel,
    handleNoOptionChange,
    noOptionSelected,
  };
};

export default useTravelInfo;
