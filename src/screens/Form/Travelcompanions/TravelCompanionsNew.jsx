import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, Button } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import {
  countries,
  stayOfLength,
  usStates,
} from "../../../assets/StaticData";
import "./TravelCompanionsnew.scss";
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from '../../../redux/formSlice/FormSlice';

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

const TravelCompanionsNew = ({ radioStateTravel }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
  const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([{ id: 1 }]);
  const [locations, setLocations] = useState([{ id: 1 }]);
  const [ssnDisabled, setSsnDisabled] = useState(formData.ssnDisabled || false);
  const [tinDisabled, setTinDisabled] = useState(formData.tinDisabled ||false);


  const toggleSsnDisabled = () => {
    const newSsnDisabled = !ssnDisabled;
    setSsnDisabled(newSsnDisabled);
    console.log("Dispatching ssnDisabled:", newSsnDisabled);
    dispatch(saveFormData({ ...formData, ssnDisabled: newSsnDisabled }));
  };

  const toggleTinDisabled = () => {
    const newTinDisabled = !tinDisabled;
    setTinDisabled(newTinDisabled);
    console.log("Dispatching tinDisabled:", newTinDisabled);
    dispatch(saveFormData({ ...formData, tinDisabled: newTinDisabled }));
  };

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
    setAdditionalInputsInfo2(additionalInputsInfo2.filter((input) => input.id !== id));
  };

  const addLocation = () => {
    setLocations([...locations, { id: Date.now() }]);
  };

  const removeLocation = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  };

  return (
    <>
      <>
        {radioStateTravel.telecodesurnames === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="travel-form-row">
                <Form.Item
                  label={t("Telecode Surnames")}
                  name={`telecodeSurNames${input.id}`}
                  className='travel-form-row-input'
                  rules={[
                    {
                      required: true,
                      message: t("Telecode surname is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter telecode surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Telecode Given Names")}
                  name={`telecodeGivenNames${input.id}`}
                  className='travel-form-row-input'
                  rules={[
                    {
                      required: true,
                      message: t("Telecode given name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter telecode given names")} />
                </Form.Item>
              </div>
              {index === telecodeInputs.length - 1 && (
                <div className="button-container">
                  <Button type="dashed" icon={<PlusOutlined />} onClick={addTelecodeInput}>
                    {t("Add Another")}
                  </Button>
                  {telecodeInputs.length > 1 && (
                    <Button
                      type="dashed"
                      icon={<MinusOutlined />}
                      onClick={() => removeTelecodeInput(input.id)}
                    >
                      {t("Remove")}
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}

        {radioStateTravel.permanentResident === "yes" && (
          <div>
            <Form.Item
              style={{ marginTop: "50px", width: "100%" }}
              label={t("Permanent resident of a country/region other than your country/region of origin (nationality) indicated above?")}
              name="countryRegion"
              rules={[
                {
                  required: true,
                  message: t("Country/region is required"),
                },
              ]}
            >
              <Select placeholder={t("-SELECT ONE-")} style={{height:"40px"}}>
                {countries.map((country) => (
                  <Option key={country.value} value={country.value}>
                    {country.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        )}

        {radioStateTravel.specificTravel === 'yes' && (
            <div className="form-row" style={{ display: 'block' }}>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t('Date of Arrival in U.S.')}
                  name="arrivalDate"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Date of Arrival is required'),
                    },
                  ]}
                >
                  <DatePicker placeholder={t('Date of Arrival in U.S.')} />
                </Form.Item>
                <Form.Item
                  label={t('Date of Departure in U.S.')}
                  name="departureDate"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Date of Departure is required'),
                    },
                  ]}
                >
                  <DatePicker placeholder={t('Date of Departure in U.S.')} />
                </Form.Item>
               
              </div>
              <div className='travel-info-form-row' >
              <Form.Item
                  label={t('Arrival City')}
                  name="arrivalCity"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Arrival City is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('Arrival City')} />
                </Form.Item>
                <Form.Item
                  label={t('Arrival Flight (if known)')}
                  name="arrivalFlight"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Arrival Flight is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('Arrival Flight (if known)')} />
                </Form.Item>
               
               
              </div>
              <div className='travel-info-form-row' >
                
                <Form.Item
                  label={t('Departure Flight (if known)')}
                  name="departureFlight"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Departure Flight is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('Departure Flight (if known)')} />
                </Form.Item>
                <Form.Item
                  label={t('Departure City')}
                  name="departureCity"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('Departure City is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('Departure City')} />
                </Form.Item>
              </div>
              {locations.map((location) => (
                <Form.Item
                  label={t('Location')}
                  key={location.id}
                  name={`location`}
                  // name={`location${location.id}`}
                  rules={[
                    {
                      required: true,
                      message: t('Location is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('Provide The Location you plan to visit in US')} />
                </Form.Item>
              ))}
              <div className="button-container">
                <Button type="dashed" icon={<PlusOutlined />} onClick={addLocation}>
                  {t('Add Another Location')}
                </Button>
                {locations.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() => removeLocation(locations[locations.length - 1].id)}
                  >
                    {t('Remove Location')}
                  </Button>
                )}
              </div>
              <div className='travel-info-form-row' style={{marginTop:"60px"}}>
                <Form.Item
                  label={t('Street Address Line 1')}
                  name="streetAddress1"
 className='travel-input'
                >
                  <Input placeholder={t('Street Address Line 1')} />
                </Form.Item>
                <Form.Item
                  label={t('Street Address Line 2 (optional)')}
                  name="streetAddress2"
                   className='travel-input'
                >
                  <Input placeholder={t('Street Address Line 2 (optional)')} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row'  >
              <Form.Item
                  label={t('City')}
                  name="city"
                  rules={[
                    {
                      required: true,
                      message: t('City is required'),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t('City')} />
                </Form.Item>
                <Form.Item
                  label={t('State')}
                  name="stateTravel"
                  rules={[
                    {
                      required: true,
                      message: t('State is required'),
                    },
                  ]}
                >
                  <Select placeholder={t('-SELECT ONE-')} style={{height:"40px"}}>
                    {usStates.map((state) => (
                      <Option key={state.value} value={state.value}>
                        {t(state.label)}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>



              <div className='travel-info-form-row' >               
                <Form.Item
                  label={t('ZIP Code (if known)')}
                  name="zipCode"
                   className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t('ZIP Code is required'),
                    },
                    { validator: validateNumbers },
                  ]}
                >
                  <Input placeholder={t('ZIP Code (if known)')} />
                </Form.Item>
              </div>
            </div>
        )}
{/* No */}
        {radioStateTravel.specificTravel === "no" && (
          <div className="additional-input-row">
          <div className='travel-info-form-row' >
              <Form.Item
                label={t("Intended date of Arrival")}
                name="intendedDate"
                 className='travel-input'
                rules={[{ required: true, message: t("Intended date of Arrival is required") }]}
              >
                <DatePicker placeholder={t("Intended date of Arrival")} />
              </Form.Item>
              <Form.Item
                label={t("Intended Length of Stay")}
                name="intendedLengthOfStay"
                className='travel-input'
                rules={[{ required: true, message: t("Intended Length of Stay is required") }]}
              >
                <Input placeholder={t("Intended Length of Stay")} />
              </Form.Item>
              
            </div>
            <div className='travel-info-form-row' >
              <Form.Item
                label={t('Street Address Line 1')}
                name="streetAddress"
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t('Street Address Line 1 is required'),
                  },
            
                ]}
              >
                <Input placeholder={t('Street Address Line 1')} />
              </Form.Item>
              <Form.Item
                label={t('Street Address Line 2 (optional)')}
                name="streetAddress2"
                className='travel-input'
              >
                <Input placeholder={t('Street Address Line 2 (optional)')} />
              </Form.Item>
             
            </div>
            <div className='travel-info-form-row' >
            <Form.Item
                label={t('City')}
                name="city"
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t('City is required'),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t('City')} />
              </Form.Item>
            <Form.Item
                label={t("Length of Stay")}
                name="lengthOfStay"
                className='travel-input'
                rules={[{ required: true, message: t("Length of Stay is required") }]}
              >
                <Select placeholder={t("-SELECT ONE-")} style={{height:"40px"}}>
                  {stayOfLength.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {t(option.label)}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              
            </div>
            <div className='travel-info-form-row' >
              <Form.Item
                label={t('State')}
                name="state"
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t('State is required'),
                  },
                ]}
              >
                <Select placeholder={t('-SELECT ONE-')}>
                  {usStates.map((state) => (
                    <Option key={state.value} value={state.value}>
                      {t(state.label)}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                label={t('ZIP Code (if known)')}
                name="zipCode"
               className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t('ZIP Code is required'),
                  },
                  { validator: validateNumbers },
                ]}
              >
                <Input placeholder={t('ZIP Code (if known)')} />
              </Form.Item>
            </div>
          </div>
        )}

        {radioStateTravel.Telecoderepresents === "yes" &&
          additionalInputsInfo2.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row" style={{ display: "block" }}>
                <Form.Item
                  label={t("Other Country/Region of Origin (Nationality)")}
                  name={`otherSurNames${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("Other Country/Region of Origin (Nationality)")} ${t("is required")}`,
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("(e.g., maiden, religious, professional, aliases, etc.)")} />
                </Form.Item>
              </div>
              {index === additionalInputsInfo2.length - 1 && (
                <div className="button-container">
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={addInputInfo2}
                  >
                    {t("Add Another")}
                  </Button>
                  {additionalInputsInfo2.length > 1 && (
                    <Button
                      type="dashed"
                      icon={<MinusOutlined />}
                      onClick={() => removeInputInfo2(input.id)}
                    >
                      {t("Remove")}
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}

        {radioStateTravel.passportNumber === "yes" && (
          <div className='travel-info-form-row' >
            <Form.Item
              label="Passport Number"
              name="passportNumber"
               className='travel-input'
              rules={[
                {
                  required: true,
                  message: "Passport Number is required",
                },
                { validator: validateNumbers },
              ]}
            >
              <Input placeholder="Enter your Passport Number" />
            </Form.Item>
          </div>
        )}

        {radioStateTravel.travelWithPerson === "yes" && (
          <div className="form-row" style={{ display: "block" }}>
            <Form.Item
              label="Enter the name of the group you are traveling with"
              name="travelGroupName"
              rules={[
                {
                  required: true,
                  message: "Group Name is required",
                },
                { validator: validateAlphabets },
              ]}
            >
              <Input placeholder="Enter the name of the group you are traveling with" />
            </Form.Item>
          </div>
        )}

        {/* Conditional Inputs based on new question */}
        {radioStateTravel.validSSNandTIN === "yes" && (
          <div className="additional-input-row">
            <div className='travel-info-form-row' >
              <Form.Item
                label="U.S. Social Security Number"
                name="usSSN"
                rules={[
                  { validator: validateNumbers },
                ]}
              >
                <Input placeholder="Enter U.S. Social Security Number" disabled={ssnDisabled} 
 style={{
                backgroundColor: ssnDisabled ? "#d9d9d9" : "white",
              }}

                />
              </Form.Item>
              <Button className='travel-info-form-row-disabled' type="primary"
                style={{
              backgroundColor: ssnDisabled ? "#f5222d" : "#1890ff",
              borderColor: ssnDisabled ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
            onClick={toggleSsnDisabled}>
                {ssnDisabled ? "Enable" : "Disable"}
              </Button>
              </div>
              <div className='travel-info-form-row' >
              <Form.Item
                label="U.S. Taxpayer ID Number"
                name="usTIN"
                rules={[
                  
                  { validator: validateNumbers },
                ]}
              >
                <Input placeholder="Enter U.S. Taxpayer ID Number" disabled={tinDisabled}
                 style={{
                backgroundColor: tinDisabled ? "#d9d9d9" : "white",
              }}
                 />
              </Form.Item>
              <Button type="primary" className='travel-info-form-row-disabled'   style={{
              backgroundColor: tinDisabled ? "#f5222d" : "#1890ff",
              borderColor: tinDisabled ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
            onClick={toggleTinDisabled}>
                {tinDisabled ? "Enable" : "Disable"}
              </Button>
            </div>
          </div>
        )}
      </>
    </>
  );
};

export default TravelCompanionsNew;
