import React, { useState } from "react";
import { Button, Checkbox, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import PersonalInfo2 from "./PersonalInfo2";

const { Option } = Select;

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isDisabledState, setIsDisabledState] = useState(false);
  const [showAdditionalInputs, setShowAdditionalInputs] = useState(false);
  const [additionalInputs, setAdditionalInputs] = useState([{ id: 1 }]);

  const handleCheckboxChange = (e) => {
    setIsDisabled(e.target.checked);
  };
  const handleCheckboxChangeState = (e) => {
    setIsDisabledState(e.target.checked);
  };

  const handleRadioChange = (e) => {
    setShowAdditionalInputs(e.target.value === "yes");
  };

  const addInput = () => {
    setAdditionalInputs([
      ...additionalInputs,
      { id: additionalInputs.length + 1 },
    ]);
  };

  const removeInput = (id) => {
    setAdditionalInputs(additionalInputs.filter((input) => input.id !== id));
  };

  const [showTelecodeInputs, setShowTelecodeInputs] = useState(false);
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);

  const addTelecodeInput = () => {
    setTelecodeInputs([...telecodeInputs, { id: telecodeInputs.length + 1 }]);
  };

  const removeTelecodeInput = (id) => {
    setTelecodeInputs(telecodeInputs.filter((input) => input.id !== id));
  };
  const handleTelecodeRadioChange = (e) => {
    setShowTelecodeInputs(e.target.value === "yes");
  };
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
      <div className="form-row">
        <Form.Item label="Full Name in Native Alphabet " name="fullName">
          <Input
            placeholder="(e.g John Doe in Native Alphabet)"
            disabled={isDisabled}
          />
          <Checkbox className="check-box" onChange={handleCheckboxChange}>
            Does Not Apply/Technology Not Available
          </Checkbox>
        </Form.Item>
      </div>
      <div className="qna-section">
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
            <Radio.Group onChange={handleRadioChange}>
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
            <Radio.Group onChange={handleTelecodeRadioChange}>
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
            <Option value="male">Male</Option>
            <Option value="female">Female</Option>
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
            <Option value="married">MARRIED</Option>
            <Option value="commonLawMarriage">COMMON LAW MARRIAGE</Option>
            <Option value="civil">CIVIL UNION/DOMESTIC PARTNERSHIP</Option>
            <Option value="single">SINGLE</Option>
            <Option value="widowed">WIDOWED</Option>
            <Option value="divorced">DIVORCED</Option>
            <Option value="legallySeparted">LEGALLY SEPARATED</Option>
            <Option value="other">OTHER</Option>
          </Select>
        </Form.Item>
      </div>
      <h3>Date and Place of Birth</h3>

      <div className="form-row">
      <Form.Item
          label="DOB"
          name="dob"
          rules={[{ required: true, message: `${t('dob')} ${t('is required')}` }]}
        >
          <DatePicker style={{ width: '100%' }} />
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
          <Input placeholder="City"/>
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          label="State/Province"
          name="stateProvince"
        >
          <Input placeholder="State/Province"  disabled={isDisabledState}/>
          <Checkbox className="check-box" onChange={handleCheckboxChangeState}>
            Does Not Apply
          </Checkbox>
        </Form.Item>
        <Form.Item
          label="Country/Region"
          name="zipPostalCode"
          rules={[
            {
              required: true,
              message: `${t("zipPostalCode")} ${t("is required")}`,
            },
          ]}
        >
          <Input />
        </Form.Item>
      </div>
    </>
  );
};

export default PersonalInfo;
