import React from "react";
import { Button, Form, Input, Select ,DatePicker} from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import { purposeOfGoing, personEntity,usStates, stayOfLength } from "../../../assets/StaticData";
import useTravel from "../../../Hooks/useTravel";

const { Option } = Select;

const Travel = ({ form }) => {
  const { t } = useTranslation();

  const { selectors, removeSelector, addSelector, handlePurposeChange } =
    useTravel(form);

  return (
    <>
      {/* <h1>{t("Travel Information")}</h1> */}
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
                rules={[
                  { required: true, message: t("Please select an option") },
                ]}
              >
                <Select
                  placeholder={t("Select Purpose of Trip to the U.S.")}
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
                    rules={[
                      { required: true, message: t("Please select an option") },
                    ]}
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
                      label={t("Specifier Surname")}
                      name={`surnames_${selector.id}`}
                      rules={[
                        {
                          required: true,
                          message: t("Please enter your Specifier Surname"),
                        },
                      ]}
                    >
                      <Input placeholder={t("Enter your Specifier Surname")} />
                    </Form.Item>
                    <Form.Item
                      label={t(" Specifier Given Name")}
                      name={`givenNames_${selector.id}`}
                      rules={[
                        {
                          required: true,
                          message: t("Please enter your Specifier given name"),
                        },
                      ]}
                    >
                      <Input placeholder={t("Enter your Specifier given names")} />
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

      <div className="form-row" style={{ marginTop: "60px" }}>
        <Form.Item
          label={t("Person/Entity Paying for Your Trip")}
          name="personEntity"
          rules={[{ required: true, message: t("country is required") }]}
        >
          <Select placeholder={t("Select Person/Entity Paying for Your Trip")}>
            {personEntity.map((option) => (
              <Option key={option.value} value={option.value}>
                {t(option.label)}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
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
              >
                {stayOfLength.map((option) => (
                  <Option key={option.value} value={option.value}>
                    {t(option.label)}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
         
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
           
        </div>
    </>
  );
};

export default Travel;
