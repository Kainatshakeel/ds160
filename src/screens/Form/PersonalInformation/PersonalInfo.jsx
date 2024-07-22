import React from "react";
import { Button, Checkbox, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import { countries, maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInfoForm from "../../../Hooks/usepersonalInfo";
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
      <h1>Personal Information 1</h1>
      <div className="form-row">
        <Form.Item
          label="Sur Names"
          name="surnames"
          placeholder="(e.g., FERNANDEZ GARCIA)"
          rules={[
            {
              required: true,
              message: `${t("firstName")} ${t("is required")}`,
            },
          ]}
        >
          <Input placeholder="(e.g., FERNANDEZ GARCIA)" />
        </Form.Item>
        <Form.Item
          label="Given Names"
          name="givenNames"
          rules={[
            { required: true, message: `${t("lastName")} ${t("is required")}` },
          ]}
        >
          <Input placeholder="(e.g., JUAN MIGUEL)" />
        </Form.Item>
      </div>
      <div
        className="form-row"
        style={{ display: "block" }}
      >
        <div>
          <Form.Item
            label="Full Name in Native Alphabet "
            name="fullNameInNative"
          >
            <Input
              placeholder="(e.g John Doe in Native Alphabet)"
              disabled={isDisabled}
            />
          </Form.Item>
        </div>
        <div>
          <Checkbox
            className="check-box"
            checked={isDisabled}
            onChange={handleCheckboxChange}
            style={{paddingBottom:"30px"}}
          >
            Does Not Apply/Technology Not Available
          </Checkbox>
        </div>
      </div>
      <div
        className="qna-section"
        style={{ display: "block",marginTop: "50px" }}
      >
        <div className="question">
          Q: Have you ever used other names (i.e., maiden, religious,
          professional, alias, etc.)?
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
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
              onChange={handleRadioChange}
              value={showAdditionalInputs ? "yes" : "no"}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showAdditionalInputs &&
        additionalInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row">
              <Form.Item
                label="Other Surnames Used"
                name={`otherSurNames${input.id}`}
                rules={[
                  {
                    required: true,
                    message: `${t("firstName")} ${t("is required")}`,
                  },
                ]}
              >
                <Input placeholder="(e.g maiden, religious, professional, aliases, etc.)" />
              </Form.Item>
              <Form.Item
                label="Other Given Names Used "
                name={`givenNamesUsed${input.id}`}
                rules={[
                  {
                    required: true,
                    message: `${t("lastName")} ${t("is required")}`,
                  },
                ]}
              >
                <Input placeholder="(e.g., JUAN MIGUEL)" />
              </Form.Item>
            </div>
            {index === additionalInputs.length - 1 && (
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addInput}
                >
                  Add Another
                </Button>
                {additionalInputs.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() => removeInput(input.id)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}

      {/* New Q&A Section */}
      <div className="qna-section">
        <div className="question">
          Q: Do you have a telecode that represents your name?
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item
            name="telecode"
            rules={[
              {
                required: true,
                message: `${t("this field")} ${t("is required")}`,
              },
            ]}
          >
            <Radio.Group
              onChange={handleTelecodeRadioChange}
              value={showTelecodeInputs ? "yes" : "no"}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showTelecodeInputs &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row">
              <Form.Item
                label="Telecode Surnames"
                name={`telecodeSurNames${input.id}`}
                rules={[
                  {
                    required: true,
                    message: `${t("firstName")} ${t("is required")}`,
                  },
                ]}
              >
                <Input placeholder="Enter telecode surnames" />
              </Form.Item>
              <Form.Item
                label="Telecode Given Names"
                name={`telecodeGivenNames${input.id}`}
                rules={[
                  {
                    required: true,
                    message: `${t("lastName")} ${t("is required")}`,
                  },
                ]}
              >
                <Input placeholder="Enter telecode given names" />
              </Form.Item>
            </div>
            {index === telecodeInputs.length - 1 && (
              <div className="button-container">
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={addTelecodeInput}
                >
                  Add Another
                </Button>
                {telecodeInputs.length > 1 && (
                  <Button
                    type="dashed"
                    icon={<MinusOutlined />}
                    onClick={() => removeTelecodeInput(input.id)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}

      <div className="form-row">
        <Form.Item
          label="Sex"
          name="sex"
          rules={[
            { required: true, message: `${t("country")} ${t("is required")}` },
          ]}
        >
          <Select placeholder="-SELECT ONE-">
            {sexOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label="Marital Status"
          name="maritalStatus"
          rules={[
            { required: true, message: `${t("country")} ${t("is required")}` },
          ]}
        >
          <Select placeholder="-SELECT ONE-">
            {maritalStatusOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
      <h3>Date and Place of Birth</h3>

      <div className="form-row">
        <Form.Item
          label="DOB"
          name="dob"
          rules={[
            { required: true, message: `${t("dob")} ${t("is required")}` },
          ]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          label="City"
          name="City"
          rules={[
            {
              required: true,
              message: `${t("zipPostalCode")} ${t("is required")}`,
            },
          ]}
        >
          <Input placeholder="City" />
        </Form.Item>
      </div>
      <div className="form-row">
      <div style={{display:"block", width:"50%"}}>
        <Form.Item label="State/Province" name="stateProvince">
          <Input placeholder="State/Province" disabled={isDisabledState} />
        </Form.Item>
          <Checkbox
            className="check-box"
            checked={isDisabledState}
            onChange={handleCheckboxChangeState}
          >
            Does Not Apply
          </Checkbox>
      </div>
      <div style={{display:"block", width:"50%"}}>
        <Form.Item
          label="Country/region"
          name="countryRegion"
          rules={[
            { required: true, message: `${t("country")} ${t("is required")}` },
          ]}
        >
          <Select placeholder="-SELECT ONE-">
            {countries.map((country) => (
              <Option key={country.value} value={country.value}>
                {country.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
      </div>
      <PersonalInfo2 form={form}/>
    </>
  );
};

export default PersonalInfo;
