import React from "react";
import { Button, DatePicker, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "../Stepper.scss";
import {
  countries,
  maritalStatusOptions,
  sexOptions,
} from "../../../assets/StaticData";
import usePersonalInfo from "../../../Hooks/usepersonalInfo";
import PersonalInfo2 from "./PersonalInfo2";

const { Option } = Select;

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();

  const {
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
  } = usePersonalInfo(form);

  return (
    <>
      <div className="form-row">
        <Form.Item
          className="form-item"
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
          className="form-item"
          label={t("Given Names")}
          name="givenNames"
          rules={[{ required: true, message: t("Given name is required") }]}
        >
          <Input placeholder={t("(e.g., JUAN MIGUEL)")} />
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          className="form-item"
          label={t(" Write Full Name in Native Alphabet")}
          name="fullNameInNative"
          rules={[
            {
              required: !isDisabled,
              message: t("U.S. Taxpayer ID Number is required"),
            },
          ]}
        >
          <Input
            placeholder={t("(e.g John Doe in Native Alphabet)")}
            disabled={isDisabled}
            style={{
              backgroundColor: isDisabled ? "#d9d9d9" : "white",
            }}
          />
        </Form.Item>
        <Button
          className="disable-button"
          type="primary"
          onClick={handleDisableClick}
          style={{
            backgroundColor: isDisabled ? "#f5222d" : "#1890ff",
            borderColor: isDisabled ? "#f5222d" : "#1890ff",
          }}
        >
          {isDisabled ? t("I have Full name") : t("I don't have Full Name")}
        </Button>
      </div>

      <div className="form-row">
        <Form.Item
          className="form-item"
          label={t("Sex")}
          name="sex"
          rules={[{ required: true, message: t("Sex is required") }]}
        >
          <Select placeholder={t("Select Male/Female")} style={{ height: "40px" }}>
            {sexOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          className="form-item"
          label={t("Marital Status")}
          name="maritalStatus"
          rules={[{ required: true, message: t("Marital Status is required") }]}
        >
          <Select placeholder={t("Select Marital Status")} style={{ height: "40px" }}>
            {maritalStatusOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          className="form-item"
          label={t("DOB")}
          name="dob"
          rules={[{ required: true, message: t("DOB is required") }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          className="form-item"
          label={t("City")}
          name="City"
          rules={[{ required: true, message: t("City name is required") }]}
        >
          <Input placeholder={t(" Enter City")} />
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          className="form-item"
          label={t("State/Province")}
          name="stateProvince"
        >
          <Input
            placeholder={t("Enter State/Province")}
            disabled={isDisabledState}
            style={{
              backgroundColor: isDisabledState ? "#d9d9d9" : "white",
            }}
          />
        </Form.Item>
        <Button
          className="disable-button"
          type="primary"
          onClick={handleDisableStateClick}
          style={{
            backgroundColor: isDisabledState ? "#f5222d" : "#1890ff",
            borderColor: isDisabledState ? "#f5222d" : "#1890ff",
          }}
        >
          {isDisabledState ? t("Know State/Province") : t("Don't know State/Province")}
        </Button>
      </div>
      <PersonalInfo2 form={form} />
    </>
  );
};

export default PersonalInfo;
