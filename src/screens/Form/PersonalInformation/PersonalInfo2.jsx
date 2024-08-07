import React from "react";
import { Button, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "../Stepper.scss";
import { countries } from "../../../assets/StaticData";
import usePersonalInformation from "../../../Hooks/usepersonalInformation2";

const { Option } = Select;

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only numeric characters are allowed"));
};

const PersonalInfo2 = ({ form }) => {
  const { t } = useTranslation();

  const {
    isDisabledInfo2,
    isDisabledStateInfo2,
    isDisabledIdNumberInfo2,
    handleDisableInfo2Click,
    handleDisableStateInfo2Click,
    handleDisableIdNumberInfo2Click,
  } = usePersonalInformation(form);

  return (
    <>
      <div className="form-row">
        <div style={{ width: "50%" }}>
          <Form.Item
            label={t("Country/Region of Origin (Nationality)")}
            name="countryRegionByNationality"
            rules={[
              { required: true, message: t("Country/Region is required") },
            ]}
          >
            <Select
              placeholder={t("Select Country/Region of Origin (Nationality)")}
              style={{ height: "40px" }}
            >
              {countries.map((country) => (
                <Option key={country.value} value={country.value}>
                  {country.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        <div style={{ display: "flex", gap: "10px", width: "50%" }}>
          <Form.Item
            label={t("National Identification Number")}
            name="nationalnumber"
            rules={[
              {
                required: !isDisabledInfo2,
                message: t("National Identification Number is required"),
              },
              { validator: validateNumbers },
            ]}
          >
            <Input
              disabled={isDisabledInfo2}
              placeholder="Enter National Identification Number"
              style={{
                width: "100%",
                backgroundColor: isDisabledInfo2 ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
          <Button
            className="disable-button"
            type="primary"
            onClick={handleDisableInfo2Click}
            style={{
              backgroundColor: isDisabledInfo2 ? "#f5222d" : "#1890ff",
              borderColor: isDisabledInfo2 ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledInfo2 ? t("Enable") : t("Disable")}
          </Button>
        </div>
      </div>

      <div className="form-row">
        <div className="form-row" style={{ display: "flex", width: "52%" }}>
          <Form.Item
            label={t("U.S Social Security Number")}
            name="usSocialSecurityNumber"
            rules={[
              {
                required: !isDisabledStateInfo2,
                message: t("U.S. Social Security Number is required"),
              },
              { validator: validateNumbers },
            ]}
          >
            <Input
              placeholder={t(" Enter State/U.S. Social Security Number")}
              disabled={isDisabledStateInfo2}
              style={{
                width: "100%",
                backgroundColor: isDisabledStateInfo2 ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
          <Button
            className="disable-button"
            type="primary"
            onClick={handleDisableStateInfo2Click}
            style={{
              backgroundColor: isDisabledStateInfo2 ? "#f5222d" : "#1890ff",
              borderColor: isDisabledStateInfo2 ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "35px",
              height: "40px",
            }}
          >
            {isDisabledStateInfo2 ? t("Enable") : t("Disable")}
          </Button>
        </div>
        <div className="form-row" style={{ display: "flex", width: "50%" }}>
          <Form.Item
            label={t("U.S. Taxpayer ID Number")}
            name="usTaxPayerIdNumber"
            rules={[
              {
                required: !isDisabledIdNumberInfo2,
                message: t("U.S. Taxpayer ID Number is required"),
              },
              { validator: validateNumbers },
            ]}
          >
            <Input
              disabled={isDisabledIdNumberInfo2}
              placeholder={t(" Enter U.S. Taxpayer ID Number")}
              style={{
                width: "100%",
                backgroundColor: isDisabledIdNumberInfo2 ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
          <Button
            className="disable-button"
            type="primary"
            onClick={handleDisableIdNumberInfo2Click}
            style={{
              backgroundColor: isDisabledIdNumberInfo2 ? "#f5222d" : "#1890ff",
              borderColor: isDisabledIdNumberInfo2 ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "35px",
              height: "40px",
            }}
          >
            {isDisabledIdNumberInfo2 ? t("Enable") : t("Disable")}
          </Button>
        </div>
      </div>
    </>
  );
};

export default PersonalInfo2;
