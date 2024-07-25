import React from "react";
import { Button, Checkbox, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import { countries, maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInfo from "../../../Hooks/usepersonalInfo";
import PersonalInfo2 from "./PersonalInfo2";

const { Option } = Select;

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();

  const {
    isDisabled,
    isDisabledState,
    showAdditionalInputs,
    additionalInputs,
    showTelecodeInputs,
    telecodeInputs,
    handleCheckboxChange,
    handleCheckboxChangeState,
    handleRadioChange,
    handleTelecodeRadioChange,
    addInput,
    removeInput,
    addTelecodeInput,
    removeTelecodeInput,
  } = usePersonalInfo(form);

  return (
    <>
      <h1>{t("Personal Information 1")}</h1>
      <div className="form-row">
        <Form.Item
          label={t("Sur Names")}
          name="surnames"
          placeholder={t("(e.g., FERNANDEZ GARCIA)")}
          rules={[
            {
              required: true,
              message: `${t("Sur Names")} ${t("is required")}`,
            },
          ]}
        >
          <Input placeholder={t("(e.g., FERNANDEZ GARCIA)")} />
        </Form.Item>
        <Form.Item
          label={t("Given Names")}
          name="givenNames"
          rules={[
            { required: true, message: t("Given name is required") },
          ]}
        >
          <Input placeholder={t("(e.g., JUAN MIGUEL)")} />
        </Form.Item>
      </div>
      <div className="form-row" style={{ display: "block" }}>
        <div>
          <Form.Item
            label={t("Full Name in Native Alphabet")}
            name="fullNameInNative"
          >
            <Input
              placeholder={t("(e.g John Doe in Native Alphabet)")}
              disabled={isDisabled}
            />
          </Form.Item>
        </div>
        <div>
          <Checkbox
            className="check-box"
            checked={isDisabled}
            onChange={handleCheckboxChange}
            style={{ paddingBottom: "30px" }}
          >
            {t("Does Not Apply/Technology Not Available")}
          </Checkbox>
        </div>
      </div>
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
              onChange={handleRadioChange}
              value={showAdditionalInputs ? "yes" : "no"}
            >
              <Radio value="yes">{t("Yes")}</Radio>
              <Radio value="no">{t("No")}</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showAdditionalInputs &&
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
        ))}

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
              onChange={handleTelecodeRadioChange}
              value={showTelecodeInputs ? "yes" : "no"}
            >
              <Radio value="yes">{t("Yes")}</Radio>
              <Radio value="no">{t("No")}</Radio>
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

      <div className="form-row">
        <Form.Item
          label={t("Sex")}
          name="sex"
          rules={[
            { required: true, message: t("Sex is required") },
          ]}
        >
          <Select placeholder={t("-SELECT ONE-")}>
            {sexOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label={t("Marital Status")}
          name="maritalStatus"
          rules={[
            { required: true, message: t("Marital Status is required") },
          ]}
        >
          <Select placeholder={t("-SELECT ONE-")}>
            {maritalStatusOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
      <h3>{t("Date and Place of Birth")}</h3>

      <div className="form-row">
        <Form.Item
          label={t("DOB")}
          name="dob"
          rules={[
            { required: true, message: t("DOB is required") },
          ]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          label={t("City")}
          name="City"
          rules={[
            { required: true, message: t("City name is required") },
          ]}
        >
          <Input placeholder={t("City")} />
        </Form.Item>
      </div>
      <div className="form-row">
        <div style={{ display: "block", width: "50%" }}>
          <Form.Item label={t("State/Province")} name="stateProvince">
            <Input placeholder={t("State/Province")} disabled={isDisabledState} />
          </Form.Item>
          <Checkbox
            className="check-box"
            checked={isDisabledState}
            onChange={handleCheckboxChangeState}
          >
            {t("Does Not Apply")}
          </Checkbox>
        </div>
        <div style={{ display: "block", width: "50%" }}>
          <Form.Item
            label={t("Country/region")}
            name="countryRegion"
            rules={[
              { required: true, message: t("Country/Region is required") },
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
      </div>
      <PersonalInfo2 form={form} />
    </>
  );
};

export default PersonalInfo;
