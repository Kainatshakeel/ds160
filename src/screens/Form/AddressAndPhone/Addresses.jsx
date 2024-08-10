import React, { useState } from "react";
import { Form, Input, Select, DatePicker, Button } from "antd";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { countries, stayOfLength, usStates } from "../../../assets/StaticData";
import "../../Form/Travelcompanions/TravelCompanionsnew.scss";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../../../redux/formSlice/FormSlice";
import TextArea from "antd/es/input/TextArea";

const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only alphabetic characters are allowed"));
};

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only numeric characters are allowed"));
};

const Addresses = ({ radioStatePrevious }) => {
  const { t } = useTranslation();
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
  const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([
    { id: 1 },
  ]);
  const [locations, setLocations] = useState([{ id: 1 }]);
  const [ssnDisabled, setSsnDisabled] = useState(false);
  const [tinDisabled, setTinDisabled] = useState(false);

  const addTelecodeInput = () => {
    setTelecodeInputs([...telecodeInputs, { id: Date.now() }]);
  };

  const removeTelecodeInput = (id) => {
    setTelecodeInputs(telecodeInputs.filter((input) => input.id !== id));
  };

  const addInputInfo2 = () => {
    setAdditionalInputsInfo2([...additionalInputsInfo2, { id: Date.now() }]);
  };

  const removeInputInfo2 = (id) => {
    setAdditionalInputsInfo2(
      additionalInputsInfo2.filter((input) => input.id !== id)
    );
  };

  const addLocation = () => {
    setLocations([...locations, { id: Date.now() }]);
  };

  const removeLocation = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  };

  const [phoneNumbers, setPhoneNumbers] = useState([""]);
  const [disabledInputs, setDisabledInputs] = useState({});
  

  const addPhoneNumber = () => {
    setPhoneNumbers([...phoneNumbers, ""]);
  };

  const removePhoneNumber = (index) => {
    setPhoneNumbers(phoneNumbers.filter((_, i) => i !== index));
  };

  const handlePhoneNumberChange = (index, value) => {
    const newPhoneNumbers = phoneNumbers.slice();
    newPhoneNumbers[index] = value;
    setPhoneNumbers(newPhoneNumbers);
  };

  const toggleDisabled = (fieldName) => {
    setDisabledInputs({
      ...disabledInputs,
      [fieldName]: !disabledInputs[fieldName],
    });
  };
  const disabledButtonStyle = {
    backgroundColor: "red",
    borderColor: "red",
    color: "white",
    height: "40px",
    width: "80px",
  };

  const buttonStyle = {
    marginLeft: "10px",
    height: "40px",
    width: "80px",
  };

  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  const [isDisabledDriverLicense, setIsDisabledDriverLicense] = useState(
    formData.isDisabled || false
  );
  const [isDisabledVisa, setIsDisabledVisa] = useState(
    formData.isDisabledVisa || false
  );

  const handleDisableClickDriverLicense = () => {
    setIsDisabledDriverLicense(!isDisabledDriverLicense);
    dispatch(
      saveFormData({
        ...formData,
        isDisabledDriverLicense: !isDisabledDriverLicense,
      })
    );
  };
  const handleDisableVisa = () => {
    setIsDisabledVisa(!isDisabledVisa);
    dispatch(saveFormData({ ...formData, isDisabledState: !isDisabledVisa }));
  };

  const [isDisabledZipCode, setIsDisabledZipCode] = useState(
    formData.isDisabledZipCode || false
  );
  const handleDisableZipCode = () => {
    setIsDisabledZipCode(!isDisabledVisa);
    dispatch(saveFormData({ ...formData, isDisabledZipCode: !isDisabledZipCode }));
  };
  const [isDisabledMailingState, setIsDisabledMailingState] = useState(
    formData.isDisabledMailingState || false
  );
  const handleDisableMailingState = () => {
    setIsDisabledMailingState(!isDisabledVisa);
    dispatch(saveFormData({ ...formData, isDisabledMailingState: !isDisabledMailingState }));
  };

  return (
    <>
      {/* 1st  */}
      {radioStatePrevious.everBeenInUs === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
            <Form.Item
              label="Date Arrived"
              name="everBeenInUsDateArrived"
              className="travel-input"
              rules={[{ required: true, message: "Date Arrived is required" }]}
            >
              <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
            </Form.Item>
            <Form.Item
              label="Length of Stay"
              name="everBeenInUsLengthOfStay"
              className="travel-input"
              rules={[
                { required: true, message: "Length of Stay is required" },
              ]}
            >
              <Select placeholder="-SELECT ONE-" style={{ height: "40px" }}>
                <Option value="less_than_a_month">Less than a month</Option>
                <Option value="1-3_months">1-3 months</Option>
                <Option value="3-6_months">3-6 months</Option>
                <Option value="more_than_6_months">More than 6 months</Option>
              </Select>
            </Form.Item>
          </div>
        ))}
      {/* 2nd */}
      {radioStatePrevious.usDriverLicense === "yes" &&
        telecodeInputs.map(() => (
            <>
            <div className="address-info-form-row">
        <div className="address-info-form-row-disabled">
          <Form.Item
           label="Driver's License Number" 
                name="driversLicenseNumber"
                rules={[{ validator: validateNumbers,  message: "Driver's License Number is required" }]}
                >          
            <Input
             placeholder="Driver's License Number"
              disabled={isDisabledDriverLicense}
              style={{
                backgroundColor: isDisabledDriverLicense ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
        </div>
        <div className="address-info-form-row-disabled">
          <Button
            className="address-info-disable-button"
            type="primary"
            onClick={handleDisableClickDriverLicense}
            style={{
              backgroundColor: isDisabledDriverLicense ? "#f5222d" : "#1890ff",
              borderColor: isDisabledDriverLicense ? "#f5222d" : "#1890ff",
              marginTop:"30px",
              marginBottom:"30px",
              height: "40px",
            }}
          >
            {isDisabledDriverLicense ? t("I Have Driver's License Number") : t("I Don't Have Driver's License Number")}
          </Button>
        </div>
        </div>
        <div  style={{gap:"0px"}}>
        <Form.Item 
                label="State of Driver's License" 
                name="stateOfDriversLicense"
                style={{width:"100%", gap:"0px"}}
                    //  className='travel-input'
                rules={[{ required: true, message: "State of Driver's License is required" }]}
              >
                <Select placeholder="-SELECT ONE-" style={{height:"40px"}}>
                  <Option value="california">California</Option>
                  <Option value="texas">Texas</Option>
                </Select>
              </Form.Item>
      </div>
      </>     
      ))}

      {/* 3nd */}
      {radioStatePrevious.issuedUSVisa === "yes" &&
        telecodeInputs.map(() => (
            <>
            <div className="address-info-form-row">
        <div className="address-info-form-row-disabled">
          <Form.Item
            name="visaNumber"
            label="Visa Number" 
                rules={[{ validator: validateNumbers, message: "Visa Number is required" }]}
              >        
            <Input
             placeholder="Enter Visa Number"
              disabled={setIsDisabledVisa}
              style={{
                backgroundColor: isDisabledVisa ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
        </div>
        <div className="address-info-form-row-disabled">
          <Button
            className="address-info-disable-button"
            type="primary"
            onClick={handleDisableVisa}
            style={{
              backgroundColor: isDisabledVisa ? "#f5222d" : "#1890ff",
              borderColor: isDisabledVisa ? "#f5222d" : "#1890ff",
              marginTop:"30px",
              marginBottom:"30px",
              height: "40px",
            }}
          >
            {isDisabledVisa ? t("I Have Visa Number") : t("I Don't Have Visa Number")}
          </Button>
        </div>
        </div>
        <div  style={{gap:"0px"}}>
        <Form.Item 
                label="Date Last Visa Was Issued" 
                name="dateLastVisaIssued"
                     className='travel-input'
                rules={[{ required: true, message: "Date Last Visa Was Issued is required" }]}
              >
                <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
              </Form.Item>
      </div>
      </> 
      ))}


      {/* 4th */}
      {radioStatePrevious.usViseLost === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
          <Form.Item 
                label="Enter year visa was lost or stolen" 
                name="yearVisaLostOrStolen"
                     className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: "Year Visa Lost or Stolen is required" }]}
              >
                <Input placeholder="Enter year visa was lost or stolen:" />
              </Form.Item>
              <Form.Item 
                label="Lost Visa" 
                name="explainLostVisa"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation is required" }]}
              >
                <Input placeholder="Lost Visa Details " />
              </Form.Item>
          </div>
        ))}



         {/* 5 */}
      {radioStatePrevious.revokedVisa === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
          <Form.Item 
                label="Explain Revoked U.S. Visa Information" 
                name="explainRevokedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Revoked U.S. Visa Information is required" }]}
              >
                <TextArea placeholder="Explain Revoked U.S. Visa Information" />
              </Form.Item>
              <Form.Item 
                label="Explain Refused U.S. Visa Information" 
                name="explainRefusedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Refused U.S. Visa Information is required" }]}
              >
                <TextArea placeholder="Explain Refused U.S. Visa Information" />
              </Form.Item>
          </div>
        ))}
           {/* 6 */}
      {radioStatePrevious.revokedVisa === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
          <Form.Item 
                label="Explain Refused U.S. Visa Information" 
                name="explainRefusedVisa"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation of Refused U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Revoked U.S. Visa Information" 
                name="explainRevokedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Revoked U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
       
        ))}
        {/* 7 */}
          
      {radioStatePrevious.permanentResident === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
          <Form.Item 
                label="Explain Permanent Resident Information" 
                name="explainPermanentResident"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation of Permanent Resident Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Immigrant Petition Information" 
                name="explainImmigrantPetition"
                 className='travel-input'
                rules={[{ required: true, message: "Explanation of Immigrant Petition Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
          </div>
        ))}

           {/* 8 */}
      {radioStatePrevious.immigrantPetition === "yes" &&
        telecodeInputs.map(() => (
          <div className="travel-info-form-row">
          <Form.Item 
                label="Explain Immigrant Petition Information" 
                name="explainImmigrantPetition"
                className='travel-input'
                rules={[{ required: true, message: "Explanation of Immigrant Petition Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Permanent Resident Information" 
                name="explainPermanentResident"
                 className='travel-input'
                rules={[{ required: true, message: "Explanation of Permanent Resident Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
          </div>
        ))}
           {/* 9 */}
      {radioStatePrevious.mailingAddressSame === "yes" &&
        telecodeInputs.map(() => (
            <div>
          <div className='travel-info-form-row' >
          <Form.Item 
                label="Primary Phone Number" 
                name="primaryPhone"
                 className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: "Primary Phone Number is required" }]}
              >
                <Input placeholder="Primary Phone Number" />
              </Form.Item>
              <Form.Item 
                label="Secondary Phone Number" 
                name="secondaryPhone"
                 className='travel-input'
                 rules={[{ validator: validateNumbers,  message: "Secondary Phone Number is required" }]}
                 >
                <Input placeholder="Secondary Phone Number" />
              </Form.Item>
             
             
            </div>
            <div className='travel-info-form-row' >
              <Form.Item 
                label="Working Phone Number" 
                name="workingPhone"
                 className='travel-input'
                rules={[{ validator: validateNumbers,  message: "Work Phone Number is required" }]}
              >
                  <Input
                    placeholder="Working Phone Number"
                  />
                 
              </Form.Item>
            </div>
        </div>
        ))}


        {/* 9th noooo */}
        {radioStatePrevious.mailingAddressSame === "no" &&
        telecodeInputs.map(() => (
            <div className="additional-input-row" >
          <div className="travel-info-form-row">
          <Form.Item 
                label="Street Address (Line 1)" 
                name="mailingStreetAddress1"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: "Street Address (Line 1) is required" }]}
              >
                <Input placeholder="Street Address (Line 1)" />
              </Form.Item>
              <Form.Item 
                label="Street Address (Line 2) *Optional" 
                name="mailingStreetAddress2"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, message: "Street Address (Line 2) is required" }]}
              >
                <Input placeholder="Street Address (Line 2)" />
              </Form.Item>
          </div>
          <div className="travel-info-form-row">
          <Form.Item 
                label="City" 
                name="mailingCity"
                className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: "City is required" }]}
              >
                <Input placeholder="City" />
              </Form.Item>
              <Form.Item 
                label="Country/Region" 
                name="mailingCountryRegion"
                style={{ flex: 1 }}
                rules={[{ required: true, message: "Country/Region is required" }]}
              >
                <Select defaultValue="PAKISTAN">
                  <Option value="PAKISTAN">PAKISTAN</Option>
                  {/* Add more options as needed */}
                </Select>
              </Form.Item>
          </div>
          <div className="personal-info-form-row">
        <div className="personal-info-form-row-disabled">
          <Form.Item
           label="Postal Zone/ZIP Code" 
                name="mailingPostalCode"
                 className='travel-input'
                 rules={[{ validator: validateNumbers,  message: "Postal Zone/ZIP Code is required" }]}
                 >
          
            <Input
              placeholder={t("(e.g 55555 or 55555)")}
              disabled={isDisabledZipCode}
              style={{
                backgroundColor: isDisabledZipCode ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
        </div>
        <div className="personal-info-form-row-disabled">
          <Button
            className="personal-info-disable-button"
            type="primary"
            onClick={handleDisableZipCode}
            style={{
              backgroundColor: isDisabledZipCode ? "#f5222d" : "#1890ff",
              borderColor: isDisabledZipCode ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledZipCode ? t("I Have Full Name") : t("I Don't Have Full Name")}
          </Button>
        </div>
      </div>

      <div className="personal-info-form-row">
        <div className="personal-info-form-row-disabled">
          <Form.Item
            label="State/Province" 
                name="stateProvince"
                className='travel-input'
                rules={[{ validator: validateAlphabets, message: "State/Province is required" }]}
              >
            <Input
              placeholder={t("(e.g John Doe in Native Alphabet)")}
              disabled={isDisabledMailingState}
              style={{
                backgroundColor: isDisabledMailingState ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
        </div>
        <div className="personal-info-form-row-disabled">
          <Button
            className="personal-info-disable-button"
            type="primary"
            onClick={handleDisableMailingState}
            style={{
              backgroundColor: isDisabledMailingState ? "#f5222d" : "#1890ff",
              borderColor: isDisabledMailingState ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledMailingState ? t("I Have State/Region") : t("I Don't Know State/Region")}
          </Button>
        </div>
      </div>
          </div>
          
          
        ))}
           {/* 10 */}
      {radioStatePrevious.otherPhoneNumbersFiveYears === "yes" &&
        telecodeInputs.map(() => (
            <div>
          <Form layout="vertical">
            {phoneNumbers.map((phoneNumber, index) => (
              <div className='travel-info-form-row' >
                <Form.Item
                  name={`additionalPhoneNumber${index}`}
                label="Add Additional Phone Number"
                  rules={[{ validator: validateNumbers,  message: "Additional Phone Number is required" }]}
                >
                  <Input
                    value={phoneNumber}
                    onChange={(e) => handlePhoneNumberChange(index, e.target.value)}
                    placeholder="Additional Phone Number"
                    // style={{ width: "calc(100% - 89px)", marginRight: 8 }}
                  />
                </Form.Item>
                <Button
                  className="add-another-button"
                  onClick={addPhoneNumber}
                  style={{height:"40px", marginTop:"30px" }}
                >
                  <PlusOutlined className="add-another-button-icon" />
                  Add Another
                </Button>
                {phoneNumbers.length > 1 && (
                  <Button  style={{height:"40px", margin:"30px 0" }} onClick={() => removePhoneNumber(index)}>
                    Remove
                  </Button>
                )}
              </div>
            ))}
          </Form>
        </div>
        ))}
    </>
  );
};

export default Addresses;
