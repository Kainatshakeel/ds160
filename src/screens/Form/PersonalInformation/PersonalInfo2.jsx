import React from "react";
import { Button, Checkbox, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import {
  countries,
} from "../../../assets/StaticData";
import usePersonalInformation from "../../../Hooks/usepersonalInformation2";

const { Option } = Select;

const PersonalInfo2 = ({ form }) => {
  const { t } = useTranslation();

  const {
    isDisabledInfo2,
    isDisabledStateInfo2,
    isDisabledIdNumberInfo2,
    showAdditionalInputsInfo2,
    additionalInputsInfo2,
    showTelecodeInputsInfo2,
    telecodeInputsInfo2,
    handleCheckboxChangeInfo2,
    handleCheckboxChangeStateInfo2,
    handleCheckboxChangeIdNumberInfo2,
    handleRadioChangeInfo2,
    handleTelecodeRadioChangeInfo2,
    addInputInfo2,
    removeInputInfo2,
    addTelecodeInputInfo2,
    removeTelecodeInputInfo2,
    showAdditionalInputsFurtherMoreInfo2,
    handleRadioChangeFurtherInputInfo2,
  } = usePersonalInformation(form);

  return (
    <>
      <h1>{t("Personal Information 2")}</h1>
      <div className="form-row">
        <Form.Item
          label={t("Country/Region of Origin (Nationality)")}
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
              onChange={handleRadioChangeInfo2}
              value={showAdditionalInputsInfo2 ? "yes" : "no"}
            >
              <Radio value="yes">{t("Yes")}</Radio>
              <Radio value="no">{t("No")}</Radio>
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
                      onChange={handleRadioChangeFurtherInputInfo2}
                      value={showAdditionalInputsFurtherMoreInfo2 ? "yes" : "no"}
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
              onChange={handleTelecodeRadioChangeInfo2}
              value={showTelecodeInputsInfo2 ? "yes" : "no"}
            >
              <Radio value="yes">{t("Yes")}</Radio>
              <Radio value="no">{t("No")}</Radio>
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

      <div className="form-row" style={{ display: "block" }}>
        <Form.Item
          label={t("National Identification Number")}
          name="nationalnumber"
          rules={[
            { required: true, message: t("National Identification Number is required") },
          ]}
        >
          <Input disabled={isDisabledInfo2} style={{ width: "100%" }} />
        </Form.Item>
        <Checkbox
          className="check-box"
          checked={isDisabledInfo2}
          onChange={handleCheckboxChangeInfo2}
        >
          {t("Does Not Apply")}
        </Checkbox>
      </div>

      <div className="form-row" style={{marginTop:"40px"}}>
        <div className="form-row" style={{ display: "block", width: "50%" }}>
          <Form.Item
            label={t("State/U.S. Social Security Number")}
            name="stateProvince"
          >
            <Input placeholder={t("State/Province")} disabled={isDisabledStateInfo2} />
          </Form.Item>
          <Checkbox
            className="check-box"
            checked={isDisabledStateInfo2}
            onChange={handleCheckboxChangeStateInfo2}
          >
            {t("Does Not Apply")}
          </Checkbox>
        </div>
        <div className="form-row" style={{ display: "block", width: "50%" }}>
          <Form.Item
            label={t("U.S. Taxpayer ID Number")}
            name="usTaxPayerIdNumber"
            rules={[
              {
                required: true,
                message: t("U.S. Taxpayer ID Number is required"),
              },
            ]}
          >
            <Input
              disabled={isDisabledIdNumberInfo2}
              placeholder={t("U.S. Taxpayer ID Number")}
            />
          </Form.Item>
          <Checkbox
            className="check-box"
            checked={isDisabledIdNumberInfo2}
            onChange={handleCheckboxChangeIdNumberInfo2}
          >
            {t("Does Not Apply")}
          </Checkbox>
        </div>
      </div>
    </>
  );
};

export default PersonalInfo2;
