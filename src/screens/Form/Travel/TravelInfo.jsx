import React from "react";
import { Button, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import usePersonalInfo from "../../../Hooks/useTravelinfo";
import {
    countries,
    stayOfLength,
    usStates,
  } from "../../../assets/StaticData";
import TravelCompanions from "../Travelcompanions/TravelCompanions";
  const { Option } = Select;


const TravelInfo = ({ form }) => {
  const { t } = useTranslation();

  const {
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
  } = usePersonalInfo(form);

  return (
    <>
           {/* <h1>{t("Travel Information")}</h1> */}

    
      <div className="qna-section" style={{ display: "block", marginTop: "50px" }}>
        <div className="question">
          {t("Q: Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="otherNames"
            rules={[
              {
                required: true,
                message: t("Other name is required"),
              },
            ]}
          >
            <Radio.Group
              // onChange={handleRadioChange}
              // value={showAdditionalInputs ? "yeshandleRadioChange" : "nohandleRadioChange"}
            >
              <Radio value="yeshandleRadioChange">{t("Yes")}</Radio>
              <Radio value="nohandleRadioChange">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {/* {showAdditionalInputs &&
        additionalInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row">
              <Form.Item
                label={t("Other Surnames Used")}
                name={`otherSurNames${input.id}`}
                rules={[
                  {
                    required: true,
                    message: t("Other surname is required"),
                  },
                ]}
              >
                <Input placeholder={t("(e.g maiden, religious, professional, aliases, etc.)")} />
              </Form.Item>
              <Form.Item
                label={t("Other Given Names Used")}
                name={`givenNamesUsed${input.id}`}
                rules={[
                  {
                    required: true,
                    message: t("Other given name is required"),
                  },
                ]}
              >
                <Input placeholder={t("(e.g., JUAN MIGUEL)")} />
              </Form.Item>
            </div>
            {index === additionalInputs.length - 1 && (
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addInput}
                >
                  {t("Add Another")}
                </Button>
                {additionalInputs.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() => removeInput(input.id)}
                  >
                    {t("Remove")}
                  </Button>
                )}
              </div>
            )}
          </div>
        ))} */}

      <div className="qna-section">
        <div className="question">
          {t("Q: Do you have a telecode that represents your name?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="telecode"
            rules={[
              {
                required: true,
                message: t("Telecode is required"),
              },
            ]}
          >
            <Radio.Group
              // onChange={handleTelecodeRadioChange}
              // value={showTelecodeInputs ? "yeshandleTelecodeRadioChange" : "nohandleTelecodeRadioChange"}
            >
              <Radio value="yeshandleTelecodeRadioChange">{t("Yes")}</Radio>
              <Radio value="nohandleTelecodeRadioChange">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showTelecodeInputs &&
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
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addTelecodeInput}
                >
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







{/* 2222222222222222 */}

      <div className="qna-section">
        <div className="question">
          {t("Do you hold or have you held any nationality other than the one indicated above on nationality?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="otherNames"
            rules={[
              {
                required: true,
                message: t("Other name is required"),
              },
            ]}
          >
            <Radio.Group
              // onChange={handleRadioChangeInfo2}
              // value={showAdditionalInputsInfo2 ? "yeshandleRadioChangeInfo2" : "nohandleRadioChangeInfo2"}
            >
              <Radio value="yeshandleRadioChangeInfo2">{t("Yes")}</Radio>
              <Radio value="nohandleRadioChangeInfo2">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {showAdditionalInputsInfo2 &&
        additionalInputsInfo2.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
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
              <div className="qna-section">
                <div className="question">
                  {t("Do you hold a passport for the other country/region of origin (nationality) indicated above?")}
                </div>
                <div className="answer">
                  <span className="question" style={{ margin: "0 5px 20px 0" }}>
                    {t("R")}:
                  </span>
                  <Form.Item
                    name="otherNames"
                    rules={[
                      {
                        required: true,
                        message: `${t("this field")} ${t("is required")}`,
                      },
                    ]}
                  >
                    <Radio.Group
                      // onChange={handleRadioChangeFurtherInputInfo2}
                      // value={showAdditionalInputsFurtherMoreInfo2 ? "yes" : "no"}
                    >
                      <Radio value="yesFurtherMore">{t("Yes")}</Radio>
                      <Radio value="noFurtherMore">{t("No")}</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              </div>
              {showAdditionalInputsFurtherMoreInfo2 && (
                <div>
                  <Form.Item
                    label={t("Passport Number")}
                    name={`passportNumber${input.id}`}
                    rules={[
                      {
                        required: true,
                       message: t("Passport Number is required"),
                      },
                    ]}
                  >
                    <Input placeholder={t("Enter passport number")} />
                  </Form.Item>
                </div>
              )}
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

      <div className="qna-section">
        <div className="question">
          {t("Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="telecode"
            rules={[
              {
                required: true,
                message: t("Telecode is required"),
              },
            ]}
          >
            <Radio.Group
              // onChange={handleTelecodeRadioChangeInfo2}
              // value={showTelecodeInputsInfo2 ? "yeshandleTelecodeRadioChangeInfo2" : "nohandleTelecodeRadioChangeInfo2"}
            >
              <Radio value="yeshandleTelecodeRadioChangeInfo2">{t("Yes")}</Radio>
              <Radio value="nohandleTelecodeRadioChangeInfo2">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showTelecodeInputsInfo2 &&
        telecodeInputsInfo2.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row" style={{ display: "block" }}>
              <p>{t("Provide the following information")}:</p>
              <Form.Item
                label={t("Other Permanent Resident Country/Region")}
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
            {index === telecodeInputsInfo2.length - 1 && (
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addTelecodeInputInfo2}
                >
                  {t("Add Another")}
                </Button>
                {telecodeInputsInfo2.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() => removeTelecodeInputInfo2(input.id)}
                  >
                    {t("Remove")}
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}


        {/* 3rd */}


      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">{t("Q: Have you made specific travel plans?")}</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
          {t("A")}:
          </span>
          <Form.Item
            name="travelPlans"
            rules={[
              {
                required: true,
                message: t("this field is required"),
              },
            ]}
          >
            <Radio.Group
              // onChange={handleRadioChangeTravel}
              // value={showAdditionalInputsTravel ? "yesTravel" : "noTravel"}
            >
              <Radio value="yesTravel">{t("Yes")}</Radio>
              <Radio value="noTravel">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showNoOptionInputsTravel && (
        <div>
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
                onChange={handleNoOptionChange}
              >
                {stayOfLength.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {t(option.label)}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          {noOptionSelected && (
            <>
              <p>{t("Address Where You Will Stay in the U.S.")}</p>
              <div className="form-row">
                <Form.Item
                  label={t("Street Address (Line 1)")}
                  name="streetAddress1"
                  rules={[{ required: true, message: t("Please enter input 1") }]}
                >
                  <Input placeholder={t("Enter input 1")} />
                </Form.Item>
                <Form.Item
                  label={t("Street Address (Line 2) *Optional")}
                  name="streetAddress2"
                >
                  <Input placeholder={t("Enter Street Address (Line 2) *Optional")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("City")}
                  name="City"
                  rules={[{ required: true, message: t("City is required") }]}
                >
                  <Input placeholder={t("Enter City")} />
                </Form.Item>
                <Form.Item
                  label={t("State")}
                  name="state"
                  rules={[{ required: true, message: t("State is required") }]}
                >
                  <Select placeholder={t("Select State")}>
                    {usStates.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {t(option.label)}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("ZIP Code (if known)")}
                  name="input5"
                  rules={[{ required: true, message: t("ZIP Code (if known) is required") }]}
                >
                  <Input placeholder={t("(e.g., 12345 or 12345-1234)")} />
                </Form.Item>
              </div>
            </>
          )}
        </div>
      )}

      {showAdditionalInputsTravel &&
        additionalInputsTravel.map((input) => (
          <div className="additional-input-row" key={input.id}>
            <p>{t("Provide a complete itinerary for your travel to the U.S.:")}</p>
            <div className="form-row" style={{ display: "block" }}>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label={t("Date of Arrival in U.S.")}
                  name="arrivalDate"
                  rules={[
                    {
                      required: true,
                      message: t("firstName is required"),
                    },
                  ]}
                >
                  <DatePicker placeholder={t("Date of Arrival in U.S.")} />
                </Form.Item>
                <Form.Item
                  label={t("Arrival Flight (if known)")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Arrival Flight (if known)")} />
                </Form.Item>
                <Form.Item
                  label={t("Arrival City")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Arrival City")} />
                </Form.Item>
              </div>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label={t("Date of Departure in U.S.")}
                  name="departureDate"
                  rules={[
                    {
                      required: true,
                      message: t("firstName is required"),
                    },
                  ]}
                >
                  <DatePicker placeholder={t("Date of Departure in U.S.")} />
                </Form.Item>
                <Form.Item
                  label={t("Departure Flight (if known)")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Departure Flight (if known)")} />
                </Form.Item>
                <Form.Item
                  label={t("Departure City")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Departure City")} />
                </Form.Item>
              </div>
              <p>{t("Provide The Location you plan to visit in US")}</p>
              {locations.map((location) => (
                <Form.Item
                  label={t("Location")}
                  key={location.id}
                  name={`location${location.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Provide The Location you plan to visit in US")} />
                </Form.Item>
              ))}
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addLocations}
                >
                  {t("Add Another Location")}
                </Button>
                {locations.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() =>
                      removeLocations(locations[locations.length - 1].id)
                    }
                  >
                    {t("Remove Location")}
                  </Button>
                )}
              </div>

              <p>{t("Addresses where you will stay in the US")}</p>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label={t("Street Address Line 1")}
                  name="street Address"
                  rules={[
                    {
                      required: true,
                      message: t("firstName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Street Address Line 1")} />
                </Form.Item>
                <Form.Item
                  label={t("Street Address Line 2 (optional)")}
                  name={`givenNamesUsed${input.id}`}
                >
                  <Input placeholder={t("Street Address Line 2 (optional)")} />
                </Form.Item>
                <Form.Item
                  label={t("City")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("City")} />
                </Form.Item>
              </div>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label={t("State")}
                  name="state"
                  rules={[
                    {
                      required: true,
                      message: t("country is required"),
                    },
                  ]}
                >
                  <Select placeholder={t("-SELECT ONE-")}>
                    {usStates.map((state) => (
                      <Option key={state.value} value={state.value}>
                        {t(state.label)}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label={t("ZIP Code (if known)")}
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("lastName is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("ZIP Code (if known)")} />
                </Form.Item>
              </div>
            </div>
          </div>
        ))}
        <TravelCompanions form={form}/>
    </>
  );
};

export default TravelInfo;
