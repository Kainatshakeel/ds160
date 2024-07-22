import React from "react";
import { Button, Checkbox, DatePicker, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import { countries, maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInformation from "../../../Hooks/usepersonalInformation2";

const { Option } = Select;

const PersonalInfo2 = ({ form }) => {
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
    showAdditionalInputsFurtherMore,
    handleRadioChangeFurtherInput
  } = usePersonalInformation(form);

  return (
    <>
      <h1>Personal Information 2</h1>
      <div className="form-row">
      <Form.Item
          label="Country/Region of Origin (Nationality) "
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
      <div
        className="qna-section"
      >
        <div className="question">
          Q: Do you hold or have you held any nationality other than the one indicated above on nationality? 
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
            <div className="form-row" style={{display:"block"}}>
              <Form.Item
                label="Other Country/Region of Origin (Nationality)"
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
              <div
        className="qna-section"
      >
        <div className="question" >
          Q: 
          Do you hold a passport for the other country/region of origin (nationality) indicated above? 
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
              onChange={handleRadioChangeFurtherInput}
              value={showAdditionalInputsFurtherMore ? "yes" : "no"}
            >
              <Radio value="yesFurtherMore">Yes</Radio>
              <Radio value="noFurtherMore">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      {showAdditionalInputsFurtherMore && (
                <div>
                  <Form.Item
                    label="Passport Number"
                    name={`passportNumber${input.id}`}
                    rules={[
                      {
                        required: true,
                        message: `${t("passportNumber")} ${t("is required")}`,
                      },
                    ]}
                  >
                    <Input placeholder="Enter passport number" />
                  </Form.Item>
                </div>
              )}
              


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
          Q:Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above? 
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
            <div className="form-row" style={{display:"block"}}>
            <p>Provide the following information:</p>
            <Form.Item
          label="Other Permanent Resident Country/Region"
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
    </>
  );
};

export default PersonalInfo2;
