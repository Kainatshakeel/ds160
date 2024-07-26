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
      <h1>{t("Travel Information")}</h1>
      <div className="form-row" style={{ display: "block" }}>
        {selectors.map((selector) => {
          const subPurposeOptions = purposeOfGoing.find(
            (purpose) => purpose.value === selector.selectedPurpose
          )?.subOptions;

          return (
            <div key={selector.id}>
              <Form.Item
                label={t("Purpose of Trip to the U.S.")}
                name={`selector_${selector.id}`}
                rules={[{ required: true, message: t("Please select an option") }]}
              >
                <Select
                  placeholder={t("-SELECT ONE-")}
                  onChange={(value) => handlePurposeChange(value, selector.id)}
                >
                  {purposeOfGoing.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {t(option.label)}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              {selector.selectedPurpose && subPurposeOptions && (
                <>
                  <Form.Item
                    label={t("Specify")}
                    name={`subPurpose_${selector.id}`}
                    rules={[{ required: true, message: t("Please select an option") }]}
                  >
                    <Select placeholder={t("-SELECT ONE-")}>
                      {subPurposeOptions.map((option) => (
                        <Option key={option.value} value={option.value}>
                          {t(option.label)}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <div className="form-row">
                    <Form.Item
                      label={t("Surnames")}
                      name={`surnames_${selector.id}`}
                      rules={[{ required: true, message: t("Please enter your surnames") }]}
                    >
                      <Input placeholder={t("Enter your surnames")} />
                    </Form.Item>
                    <Form.Item
                      label={t("Given Names")}
                      name={`givenNames_${selector.id}`}
                      rules={[{ required: true, message: t("Please enter your given names") }]}
                    >
                      <Input placeholder={t("Enter your given names")} />
                    </Form.Item>
                  </div>
                </>
              )}
            </div>
          );
        })}
        <div className="button-container">
          <Button type="dashed" icon={<PlusOutlined />} onClick={addSelector}>
            {t("Add Another")}
          </Button>
          {selectors.length > 1 && (
            <Button
              type="dashed"
              icon={<MinusOutlined />}
              onClick={() => removeSelector(selectors[selectors.length - 1].id)}
            >
              {t("Remove Last")}
            </Button>
          )}
        </div>
      </div>

      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">{t("Q: Have you made specific travel plans?")}</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A:")}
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
              onChange={handleRadioChangeTravel}
              value={showAdditionalInputsTravel ? "yesTravel" : "noTravel"}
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

      <div className="form-row">
        <Form.Item
          label={t("Person/Entity Paying for Your Trip")}
          name="personEntity"
          rules={[
            { required: true, message: t("country is required") },
          ]}
        >
          <Select placeholder={t("-SELECT ONE-")}>
            {personEntity.map((option) => (
              <Option key={option.value} value={option.value}>
                {t(option.label)}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
    </>
  );
};

export default Travel;
