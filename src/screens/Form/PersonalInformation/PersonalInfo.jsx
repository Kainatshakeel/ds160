import React, { useState } from "react";
import moment from 'moment';
import { Button, DatePicker, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "./personalinformation.css";
import { maritalStatusOptions, sexOptions } from "../../../assets/StaticData";
import usePersonalInfo from "../../../Hooks/usepersonalInfo";
import PersonalInfo2 from "./PersonalInfo2";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData } from "../../../redux/formSlice/FormSlice";


const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only alphabetic characters are allowed"));
};

const validateAlphanumeric = (_, value) => {
  const regex = /^[A-Za-z0-9\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only alphanumeric characters are allowed"));
};

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only numeric characters are allowed"));
};

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);
  console.log(formData)

  const {
    isDisabled,
    isDisabledState,
    handleDisableClick,
    handleDisableStateClick,
  } = usePersonalInfo(form);



  // const [dob, setDob] = useState(formData.dob || "");
  // const handleDobChange = (date, dateString) => {
  //   setDob(dateString); // Update local state with date string
  //   dispatch(saveFormData({ ...formData, dob: dateString })); // Dispatch to Redux
  // };

  return (
    <>
      <div className="form-row">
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

      <div className="form-row">
        <div style={{ width: "50%" }}>
          <Form.Item
            label={t("Write Full Name in Native Alphabet")}
            name="fullNameInNative"
            rules={[
              {
                required: !isDisabled,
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
        <div style={{ width: "50%", marginTop:"10px" }}>
          <Button
            className="disable-button"
            type="primary"
            onClick={handleDisableClick}
            style={{
              backgroundColor: isDisabled ? "#f5222d" : "#1890ff",
              borderColor: isDisabled ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              width: "100%",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabled ? t("I have Full name") : t("I don't have Full Name")}
          </Button>
        </div>
      </div>

      <div className="form-row" style={{ width: "100%", marginTop: "1px" }}>
        <Form.Item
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
          label={t("DOB")}
          name="dob"
          rules={[{ required: true, message: t("DOB is required") }]}
        >
         <DatePicker 
  style={{ width: "100%" }} 
  // onChange={handleDobChange} 
  // value={dob ? moment(dob, 'YYYY-MM-DD') : null}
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

      <div className="form-row">
        <div style={{ width: "50%" }}>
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
        <div style={{ display: "block", width: "50%" , marginTop:"7px"}}>
          <Button
            className="disable-button"
            type="primary"
            onClick={handleDisableStateClick}
            style={{
              backgroundColor: isDisabledState ? "#f5222d" : "#1890ff",
              borderColor: isDisabledState ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              width: "100%",
              marginTop: "35px",
              height: "40px",
            }}
          >
            {isDisabledState
              ? t("Know State/Province")
              : t("Don't know State/Province")}
          </Button>
        </div>
      </div>

      <PersonalInfo2 form={form} />
    </>
  );
};

export default PersonalInfo;
