import React, { useState } from "react";
import moment from "moment";
import { Button, DatePicker, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "./personalinformation2.scss";
import { maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInfo from "../../../Hooks/usepersonalInfo";
import PersonalInfo2 from "./PersonalInfo2";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../../../redux/formSlice/FormSlice";
// import { saveFormData } from "../redux/formSlice/FormSlice";

const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only alphabetic characters are allowed"));
};

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  // State to store selected date
  const {
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
    // handleDobChange,
    dob,
  } = usePersonalInfo(form);

  const handleDobChange = (date, dateString) => {
    console.log(date)
    console.log(dateString)
    dispatch(saveFormData({ ...formData,  dateString}));
    console.log(formData?.dateString)
  }
  return (
    <>
      <div className="personal-info-form-row">
        <Form.Item
          label={t("Sur Names")}
          name="surnames"
          rules={[
            {
              required: true,
              message: `${t("Sur Names")} ${t("is required")}`,
            },
            { validator: validateAlphabets },
          ]}
        >
          <Input placeholder={t("(e.g., FERNANDEZ GARCIA)")} />
        </Form.Item>
        <Form.Item
          label={t("Given Names")}
          name="givenNames"
          rules={[
            {
              required: true,
              message: t("Given name is required"),
            },
            { validator: validateAlphabets },
          ]}
        >
          <Input placeholder={t("(e.g., JUAN MIGUEL)")} />
        </Form.Item>
      </div>

      <div className="personal-info-form-row">
        <div className="personal-info-form-row-disabled">
          <Form.Item
            label={t("Write Full Name in Native Alphabet")}
            name="fullNameInNative"
            rules={[
              {
                message: t("Full Name in Native Alphabet is required"),
              },
              { validator: validateAlphabets },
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
        </div>
        <div className="personal-info-form-row-disabled">
          <Button
            className="personal-info-disable-button"
            type="primary"
            onClick={handleDisableClick}
            style={{
              backgroundColor: isDisabled ? "#f5222d" : "#1890ff",
              borderColor: isDisabled ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabled ? t("I Have Full Name") : t("I Don't Have Full Name")}
          </Button>
        </div>
      </div>

      <div className="personal-info-form-row">
        <Form.Item
          label={t("Sex")}
          name="sex"
          rules={[{ required: true, message: t("Sex is required") }]}
        >
          <Select
            placeholder={t("Select Male/Female")}
            style={{ height: "40px" }}
          >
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
          rules={[{ required: true, message: t("Marital Status is required") }]}
        >
          <Select
            placeholder={t("Select Marital Status")}
            style={{ height: "40px" }}
          >
            {maritalStatusOptions.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>

      <div className="personal-info-form-row">
        {/* <Form.Item
          label={t("DOB")}
          name="dob"
          rules={[{ required: true, message: t("DOB is required") }]}
        >
          <DatePicker
            onChange={handleDobChange}
            // value={dob ? moment(dob) : null}
            format="YYYY-MM-DD"
            // disabledDate={(current) =>
            //   current && current > moment().subtract(0, "years")
            // }
            placeholder={t("Select date of birth")}
          />
        </Form.Item> */}
        <Form.Item
          label={t("DOB")}
          name="dob"
          rules={[{ required: true, message: t("DOB is required") }]}
        >
          <DatePicker
            // onChange={handleDobChange}
            format="YYYY-MM-DD"
            placeholder={t("Select date of birth")}
          />
        </Form.Item>

        <Form.Item
          label={t("City")}
          name="City"
          rules={[
            { required: true, message: t("City name is required") },
            { validator: validateAlphabets },
          ]}
        >
          <Input placeholder={t("Enter City")} />
        </Form.Item>
      </div>

      <div className="personal-info-form-row">
        <div className="personal-info-form-row-disabled">
          <Form.Item
            label={t("State/Province")}
            name="stateProvince"
            rules={[{ validator: validateAlphabets }]}
          >
            <Input
              placeholder={t("Enter State/Province")}
              disabled={isDisabledState}
              style={{
                backgroundColor: isDisabledState ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
        </div>
        <div className="personal-info-form-row-disabled">
          <Button
            className="personal-info-disable-button"
            type="primary"
            onClick={handleDisableStateClick}
            style={{
              backgroundColor: isDisabledState ? "#f5222d" : "#1890ff",
              borderColor: isDisabledState ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledState
              ? t(" I Know State/Province")
              : t(" I Don't Know State/Province")}
          </Button>
        </div>
      </div>

      <PersonalInfo2 form={form} />
    </>
  );
};

export default PersonalInfo;
