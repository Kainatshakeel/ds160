import React, { useState, useEffect } from 'react';
import { Form, Input, Select, DatePicker, Button } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { countries, stayOfLength, usStates } from "../../../assets/StaticData";
import "./TravelCompanionsnew.scss";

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
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
  const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([{ id: 1 }]);
  const [locations, setLocations] = useState([{ id: 1 }]);
  const [ssnDisabled, setSsnDisabled] = useState(false);
  const [tinDisabled, setTinDisabled] = useState(false);

  useEffect(() => {
    setTelecodeInputs([{ id: 1 }]);
    setAdditionalInputsInfo2([{ id: 1 }]);
    setLocations([{ id: 1 }]);
  }, [radioStateTravel]);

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
      <div>
        {radioStateTravel.telecodesurnames === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("TelecodeSurnames")}
                  name={`telecodeSurNames`}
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
                  name={`telecodeGivenNames`}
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
              <Select placeholder={t("-SELECT ONE-")}>
                {countries.map((country) => (
                  <Option key={country.value} value={country.value}>
                    {country.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        )}

{radioStateTravel.passportNumber2 === "yes" && (
          <div>
            <Form.Item
              style={{ marginTop: "50px", width: "100%" }}
              label={t("Other Country/Region of Origin(Nationality)")}
              name="countryRegion1"
              rules={[
                {
                  required: true,
                  message: t("Country/region is required"),
                },
              ]}
            >
              <Select placeholder={t("-SELECT ONE-")}>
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
          <div className="additional-input-row">
            <div className="form-row" style={{ display: 'block' }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('Date of Arrival in U.S.')}
                  name="arrivalDate"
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
                  label={t('Arrival Flight (if known)')}
                  name="arrivalFlight"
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
                <Form.Item
                  label={t('Arrival City')}
                  name="arrivalCity"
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
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('Date of Departure in U.S.')}
                  name="departureDate"
                  rules={[
                    {
                      required: true,
                      message: t('Date of Departure is required'),
                    },
                  ]}
                >
                  <DatePicker placeholder={t('Date of Departure in U.S.')} />
                </Form.Item>
                <Form.Item
                  label={t('Departure Flight (if known)')}
                  name="departureFlight"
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
                  name={`location${location.id}`}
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

              <div style={{ display: 'flex', gap: '20px', marginTop: "60px" }}>
                <Form.Item
                  label={t('Street Address Line 1')}
                  name="streetAddress1"
                >
                  <Input placeholder={t('Street Address Line 1')} />
                </Form.Item>
                <Form.Item
                  label={t('Street Address Line 2 (optional)')}
                  name="streetAddress2"
                >
                  <Input placeholder={t('Street Address Line 2 (optional)')} />
                </Form.Item>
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
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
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
          </div>
        )}

        {radioStateTravel.specificTravel === "no" && (
          <div className="additional-input-row">
            <div className="form-row">
              <Form.Item
                label={t("Intended date of Arrival")}
                name="intendedDate"
                rules={[{ required: true, message: t("Intended date of Arrival is required") }]}
              >
                <DatePicker placeholder={t("Intended date of Arrival")} />
              </Form.Item>
              <Form.Item
                label={t("Intended Length of Stay")}
                name="intendedLengthOfStay"
                rules={[{ required: true, message: t("Intended Length of Stay is required") }]}
              >
                <Input placeholder={t("Intended Length of Stay")} />
              </Form.Item>
              <Form.Item
                label={t("Length of Stay")}
                name="lengthOfStay"
                rules={[{ required: true, message: t("Length of Stay is required") }]}
              >
                <Select placeholder={t("-SELECT ONE-")}>
                  {stayOfLength.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {t(option.label)}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
            <p>{t('Addresses where you will stay in the US')}</p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Form.Item
                label={t('Street Address Line 1')}
                name="streetAddress"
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
              >
                <Input placeholder={t('Street Address Line 2 (optional)')} />
              </Form.Item>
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
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Form.Item
                label={t('State')}
                name="state"
                style={{ width: "50%" }}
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
                style={{ width: "50%" }}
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
                  label={t("Other Surnames Used (maiden, religious, professional, aliases, etc.)")}
                  name={`otherSurNames`}
                  rules={[
                    {
                      required: true,
                      message: `${t("")} ${t("is required")}`,
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("(e.g., maiden, religious, professional, aliases, etc.)")} />
                </Form.Item>
                <Form.Item
                  label={t("Other Given Names Used")}
                  name={`otherGivenNames`}
                  rules={[
                    {
                      required: true,
                      message: `${t("Other Country/Region of Origin (Nationality)")} ${t("is required")}`,
                    },
                    { validator: validateAlphabets },
                  ]}>
                    <Input placeholder={t("e.g., maiden, religious, professional, aliases, etc.")} />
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
          <div className="form-row" style={{ display: "block", marginTop: "60px" }}>
            <Form.Item
              label="Passport Number"
              name="passportNumber"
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
            <div className="form-row" style={{ display: "flex", gap: "20px", alignItems: "center", marginTop: "60px" }}>
              <Form.Item
                label="U.S. Social Security Number"
                name="usSSN"
                rules={[
                  {
                    required: true,
                    message: "U.S. Social Security Number is required",
                  },
                  { validator: validateNumbers },
                ]}
              >
                <Input placeholder="Enter U.S. Social Security Number" disabled={ssnDisabled} />
              </Form.Item>
              <Button type="primary" style={{ height: "40px" }} onClick={() => setSsnDisabled(!ssnDisabled)}>
                {ssnDisabled ? "Enable" : "Disable"}
              </Button>
              <Form.Item
                label="U.S. Taxpayer ID Number"
                name="usTIN"
                rules={[
                  {
                    required: true,
                    message: "U.S. Taxpayer ID Number is required",
                  },
                  { validator: validateNumbers },
                ]}
              >
                <Input placeholder="Enter U.S. Taxpayer ID Number" disabled={tinDisabled} />
              </Form.Item>
              <Button type="primary" style={{ height: "40px" }} onClick={() => setTinDisabled(!tinDisabled)}>
                {tinDisabled ? "Enable" : "Disable"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TravelCompanionsNew;
