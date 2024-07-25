import React from "react";
import { Button, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import {
  purposeOfGoing,
  stayOfLength,
  usStates,
  personEntity,
  sexOptions
} from "../../../assets/StaticData";
import useTravel from "../../../Hooks/useTravel";

const { Option } = Select;

const Travel = ({ form }) => {
  const { t } = useTranslation();

  const {
    showAdditionalInputsTravel,
    additionalInputsTravel,
    handleRadioChangeTravel,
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
  } = useTravel(form);

  return (
    <>
      <h1>Travel Information </h1>
      <div className="form-row" style={{ display: "block" }}>
        {selectors.map((selector) => {
          const subPurposeOptions = purposeOfGoing.find(
            (purpose) => purpose.value === selector.selectedPurpose
          )?.subOptions;

          return (
            <div key={selector.id}>
              <Form.Item
                label="Purpose of Trip to the U.S."
                name={`selector_${selector.id}`}
                rules={[{ required: true, message: "Please select an option" }]}
              >
                <Select
                  placeholder="-SELECT ONE-"
                  onChange={(value) => handlePurposeChange(value, selector.id)}
                >
                  {purposeOfGoing.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              {selector.selectedPurpose && subPurposeOptions && (
                <>
                  <Form.Item
                    label="Specify"
                    name={`subPurpose_${selector.id}`}
                    rules={[{ required: true, message: "Please select an option" }]}
                  >
                    <Select placeholder="-SELECT ONE-">
                      {subPurposeOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {option.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <div className="form-row">
                    <Form.Item
                      label="Surnames"
                      name={`surnames_${selector.id}`}
                      rules={[{ required: true, message: "Please enter your surnames" }]}
                    >
                      <Input placeholder="Enter your surnames" />
                    </Form.Item>
                    <Form.Item
                      label="Given Names"
                      name={`givenNames_${selector.id}`}
                      rules={[{ required: true, message: "Please enter your given names" }]}
                    >
                      <Input placeholder="Enter your given names" />
                    </Form.Item>
                  </div>
                </>
              )}
            </div>
          );
        })}
        <div className="button-container">
          <Button type="dashed" icon={<PlusOutlined />} onClick={addSelector}>
            Add Another
          </Button>
          {selectors.length > 1 && (
            <Button
              type="dashed"
              icon={<MinusOutlined />}
              onClick={() => removeSelector(selectors[selectors.length - 1].id)}
            >
              Remove Last
            </Button>
          )}
        </div>
      </div>

      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">Q: Have you made specific travel plans?</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item
            name="travelPlans"
            rules={[
              {
                required: true,
                message: `${t("this field")} ${t("is required")}`,
              },
            ]}
          >
            <Radio.Group
              onChange={handleRadioChangeTravel}
              value={showAdditionalInputsTravel ? "yesTravel" : "noTravel"}
            >
              <Radio value="yesTravel">Yes</Radio>
              <Radio value="noTravel">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showNoOptionInputsTravel && (
        <div>
          <div className="form-row">
            <Form.Item
              label="Intended date of Arrival"
              name="intendedDate"
              rules={[{ required: true, message: "Intended data is required" }]}
            >
              <DatePicker placeholder="Intended date of Arrival" />
            </Form.Item>
            <Form.Item
              label="Intended Length of Stay "
              name="additionalInput2"
              rules={[{ required: true, message: "Intended Length of Stay is required" }]}
            >
              <Input placeholder="Intended Length of Stay" />
            </Form.Item>
            <Form.Item
              label="Length of Stay"
              name="lengthOfStay"
              rules={[{ required: true, message: "Intended Length of Stay is required" }]}
            >
              <Select
                placeholder="-SELECT ONE-"
                onChange={handleNoOptionChange}
              >
                {stayOfLength.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          {noOptionSelected && (
            <>
              <p>Address Where You Will Stay in the U.S.</p>
              <div className="form-row">
                <Form.Item
                  label="Street Address (Line 1)"
                  name="streetAddress1"
                  rules={[{ required: true, message: "Please enter input 1" }]}
                >
                  <Input placeholder="Enter input 1" />
                </Form.Item>
                <Form.Item
                  label="Street Address (Line 2) *Optional "
                  name="streetAddress2"
                >
                  <Input placeholder="Enter Street Address (Line 2) *Optional" />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label="City "
                  name="City"
                  rules={[{ required: true, message: "City is required" }]}
                >
                  <Input placeholder="Enter City" />
                </Form.Item>
                <Form.Item
          label="State"
          name="state"
          rules={[
            { required: true, message: t("State is required") },
          ]}
        >
          <Select placeholder={t("Select State")}>
            {usStates.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label="ZIP Code (if known) "
                  name="input5"
                  rules={[{ required: true, message: "ZIP Code (if known) is required" }]}
                >
                  <Input placeholder="(e.g., 12345 or 12345-1234)" />
                </Form.Item>
              </div>
            </>
          )}
        </div>
      )}

      {showAdditionalInputsTravel &&
        additionalInputsTravel.map((input) => (
          <div className="additional-input-row" key={input.id}>
            <p>Provide a complete itinerary for your travel to the U.S.:</p>
            <div className="form-row" style={{ display: "block" }}>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label="Date of Arrival in U.S."
                  name="arrivalDate"
                  rules={[
                    {
                      required: true,
                      message: `${t("firstName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <DatePicker placeholder="Date of Arrival in U.S." />
                </Form.Item>
                <Form.Item
                  label=" Arrival Flight (if known) "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Arrival Flight (if known)" />
                </Form.Item>
                <Form.Item
                  label="Arrival City  "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Arrival City" />
                </Form.Item>
              </div>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label="Date of Departure in U.S."
                  name="departureDate"
                  rules={[
                    {
                      required: true,
                      message: `${t("firstName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <DatePicker placeholder="Date of Departure in U.S." />
                </Form.Item>
                <Form.Item
                  label=" Departure Flight (if known) "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Departure Flight (if known)" />
                </Form.Item>
                <Form.Item
                  label="Departure City  "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Departure City" />
                </Form.Item>
              </div>
              <p>Provide The Location you plan to visit in US</p>
              {locations.map((location) => (
                <Form.Item
                  label="Location"
                  key={location.id}
                  name={`location${location.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Provide The Location you plan to visit in US" />
                </Form.Item>
              ))}
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addLocations}
                >
                  Add Another Location
                </Button>
                {locations.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() =>
                      removeLocations(locations[locations.length - 1].id)
                    }
                  >
                    Remove Location
                  </Button>
                )}
              </div>

              <p>Addresses where you will stay in the US</p>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label="Street Address Line 1"
                  name="street Address"
                  rules={[
                    {
                      required: true,
                      message: `${t("firstName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Street Address Line 1" />
                </Form.Item>
                <Form.Item
                  label=" Street Address Line 2 (optional) "
                  name={`givenNamesUsed${input.id}`}
                >
                  <Input placeholder="Street Address Line 2" />
                </Form.Item>
                <Form.Item
                  label=" City  "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder=" City" />
                </Form.Item>
              </div>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label="State"
                  name="state"
                  rules={[
                    {
                      required: true,
                      message: `${t("country")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Select placeholder="-SELECT ONE-">
                    {usStates.map((state) => (
                      <Option key={state.value} value={state.value}>
                        {state.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label=" ZIP Code (if known)  "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="ZIP Code (if known) " />
                </Form.Item>
              </div>
            </div>
          </div>
        ))}

      <div className="form-row">
        <Form.Item
          label="Person/Entity Paying for Your Trip"
          name="personEntity"
          rules={[
            { required: true, message: `${t("country")} ${t("is required")}` },
          ]}
        >
          <Select placeholder="-SELECT ONE-">
            {personEntity.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
    </>
  );
};

export default Travel;
