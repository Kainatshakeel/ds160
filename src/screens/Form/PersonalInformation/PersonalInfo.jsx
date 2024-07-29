import React from "react";
import {  Checkbox, DatePicker, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "../Stepper.scss";
import { countries, maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInfo from "../../../Hooks/usepersonalInfo";
import PersonalInfo2 from "./PersonalInfo2";
import Travel from "../Travel/Travel";

const { Option } = Select;

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();

  const {
    isDisabled,
    isDisabledState,
    handleCheckboxChange,
    handleCheckboxChangeState,
   
  } = usePersonalInfo(form);

  return (
    <>
      <h1>{t("Personal Information ")}</h1>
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
   
     

   
    

      <div className="form-row" style={{ width:"100%", marginTop:"1px"}}>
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
      <Travel form={form} />
    </>
  );
};

export default PersonalInfo;
