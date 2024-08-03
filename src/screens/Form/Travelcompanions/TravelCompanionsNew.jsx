import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, Checkbox, Button } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import {
    countries,
    stayOfLength,
    usStates,
  } from "../../../assets/StaticData";

const { Option } = Select;

const TravelCompanionsNew = ({ radioState }) => {

    const { t } = useTranslation();
    const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
    const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([{ id: 1 }]);
    const [locations, setLocations] = useState([{ id: 1 }]);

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
    {radioState.driversLicense === "yes" &&
      telecodeInputs.map((input, index) => (
        <div className="additional-input-row" key={input.id}>
          <div className="form-row">
            <Form.Item
              label={t("Telecode Surnames")}
              name={`telecodeSurNames${input.id}`}
              rules={[
                {
                  required: true,
                  message: t("Telecode surname is required"),
                },
              ]}
            >
              <Input placeholder={t("Enter telecode surnames")} />
            </Form.Item>
            <Form.Item
              label={t("Telecode Given Names")}
              name={`telecodeGivenNames${input.id}`}
              rules={[
                {
                  required: true,
                  message: t("Telecode given name is required"),
                },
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


     





{/* 4th */}
      {radioState.permanentResident === "yes" && (
        <div>
        <Form.Item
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


 {/* 5th */}
 {radioState.specificTravel === 'yes' && (
          <div className="additional-input-row">
            <p>{t('Provide a complete itinerary for your travel to the U.S.:')}</p>
            <div className="form-row" style={{ display: 'block' }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('Date of Arrival in U.S.')}
                  name="arrivalDate"
                  rules={[
                    {
                      required: true,
                      message: t('firstName is required'),
                    },
                  ]}
                >
                  <DatePicker placeholder={t('Date of Arrival in U.S.')} />
                </Form.Item>
                <Form.Item
                  label={t('Arrival Flight (if known)')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('Arrival Flight (if known)')} />
                </Form.Item>
                <Form.Item
                  label={t('Arrival City')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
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
                      message: t('firstName is required'),
                    },
                  ]}
                >
                  <DatePicker placeholder={t('Date of Departure in U.S.')} />
                </Form.Item>
                <Form.Item
                  label={t('Departure Flight (if known)')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('Departure Flight (if known)')} />
                </Form.Item>
                <Form.Item
                  label={t('Departure City')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('Departure City')} />
                </Form.Item>
              </div>
              <p>{t('Provide The Location you plan to visit in US')}</p>
              {locations.map((location) => (
                <Form.Item
                  label={t('Location')}
                  key={location.id}
                  name={`location${location.id}`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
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

              <p>{t('Addresses where you will stay in the US')}</p>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('Street Address Line 1')}
                  name="streetAddress"
                  rules={[
                    {
                      required: true,
                      message: t('firstName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('Street Address Line 1')} />
                </Form.Item>
                <Form.Item
                  label={t('Street Address Line 2 (optional)')}
                  name={`givenNamesUsed`}
                >
                  <Input placeholder={t('Street Address Line 2 (optional)')} />
                </Form.Item>
                <Form.Item
                  label={t('City')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('City')} />
                </Form.Item>
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('State')}
                  name="state"
                  rules={[
                    {
                      required: true,
                      message: t('country is required'),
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
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('ZIP Code (if known)')} />
                </Form.Item>
              </div>
            </div>
          </div>
        )}




{/* 5th no wala*/}


{radioState.specificTravel === "no" && (
    <div className="additional-input-row">
    <div className="form-row">
            <Form.Item
              label={t("Intended date of Arrival")}
              name="intendedDate"
              rules={[{ required: true, message: t("Intended data is required") }]}
            >
              <DatePicker placeholder={t("Intended date of Arrival")} />
            </Form.Item>
            <Form.Item
              label={t("Intended Length of Stay")}
              name="additionalInput2"
              rules={[{ required: true, message: t("Intended Length of Stay is required") }]}
            >
              <Input placeholder={t("Intended Length of Stay")} />
            </Form.Item>
            <Form.Item
              label={t("Length of Stay")}
              name="lengthOfStay"
              rules={[{ required: true, message: t("Intended Length of Stay is required") }]}
            >
              <Select
                placeholder={t("-SELECT ONE-")}
                // onChange={handleNoOptionChange}
              >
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
                      message: t('firstName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('Street Address Line 1')} />
                </Form.Item>
                <Form.Item
                  label={t('Street Address Line 2 (optional)')}
                  name={`givenNamesUsed`}
                >
                  <Input placeholder={t('Street Address Line 2 (optional)')} />
                </Form.Item>
                <Form.Item
                  label={t('City')}
                  name={`givenNamesUsed`}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('City')} />
                </Form.Item>
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Form.Item
                  label={t('State')}
                  name="state"
                  style={{width:"50%"}}
                  rules={[
                    {
                      required: true,
                      message: t('country is required'),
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
                  name={`givenNamesUsed`}
                  style={{width:"50%"}}
                  rules={[
                    {
                      required: true,
                      message: t('lastName is required'),
                    },
                  ]}
                >
                  <Input placeholder={t('ZIP Code (if known)')} />
                </Form.Item>
              </div>
          </div>
        
          
          
      )}
       {/* 2 */}

       {radioState.issuedUSVisa === "yes" &&
        additionalInputsInfo2.map((input, index) => (
          <div className="additional-input-row" key={input.id} style={{marginTop:"32px"}}>
            <div className="form-row" style={{ display: "block" }}>
              <Form.Item
                label={t("Other Country/Region of Origin (Nationality)")}
                name={`otherSurNames${input.id}`}
                rules={[
                  {
                    required: true,
                    message: `${t("firstName")} ${t("is required")}`,
                  },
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
        

{/* 3rd */}

      {radioState.passportNumber === "yes" && (
        <div className="form-row" style={{ display: "block" }}>
            <Form.Item label="Passport Number ">
              <Input placeholder="Enter your Passport Number" />
            </Form.Item>
        </div>
      )}

      {/* 6 */}
      {radioState.travelWithPerson === "yes" && (
        <div className="form-row" style={{ display: "block" }}>
            <Form.Item label="Enter the name of the group you are traveling with ">
              <Input placeholder="Enter the name of the group you are traveling with" />
            </Form.Item>
        </div>
      )}

   
    </div>
    </>
  );
};

export default TravelCompanionsNew;
