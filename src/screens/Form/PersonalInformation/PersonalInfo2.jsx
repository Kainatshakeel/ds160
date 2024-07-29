import React from "react";
import { Button, Checkbox, Form, Input, Radio, Select } from "antd";
import { useTranslation } from "react-i18next";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "../Stepper.scss";
import { countries } from "../../../assets/StaticData";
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
      <div className="form-row">
        <div style={{ width: "50%" }}>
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

        <div style={{ display: "block", width: "50%" }}>
          <Form.Item
            label={t("National Identification Number")}
            name="nationalnumber"
            rules={[
              {
                required: true,
                message: t("National Identification Number is required"),
              },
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
      </div>

      <div className="form-row">
        <div className="form-row" style={{ display: "block", width: "50%" }}>
          <Form.Item
            label={t("State/U.S. Social Security Number")}
            name="stateProvince"
          >
            <Input
              placeholder={t("State/Province")}
              disabled={isDisabledStateInfo2}
            />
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
