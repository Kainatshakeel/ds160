import React, { useState } from "react";
import { Button, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import "../Stepper.scss";
import { relationshipToYou, usStates } from "../../../assets/StaticData";

const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter a valid alphabet"));
};

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter a valid numeric value"));
};

const validateEmail = (_, value) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter a valid email address"));
};

const USContact = ({ form }) => {
  const { t } = useTranslation();
  const [isDisabled, setIsDisabled] = useState(false);
  const [isDisabledState, setIsDisabledState] = useState(false);
  const [isDisabledStateEmail, setIsDisabledStateEmail] = useState(false);

  const handleDisableClick = () => {
    setIsDisabled(!isDisabled);
  };

  const handleDisableStateClick = () => {
    setIsDisabledState(!isDisabledState);
  };

  const handleDisableStateEmailClick = () => {
    setIsDisabledStateEmail(!isDisabledStateEmail);
  };

  return (
    <>
      <h1>Contact Person or Organization in the United States</h1>
      <div className='travel-info-form-row' >
        <Form.Item
          label={t("Contact Person Surname")}
          name="contactPersonName"
           className='travel-input'
          rules={[
            { required: true, message: `${t("Sur Names")} ${t("is required")}` },
            { validator: validateAlphabets }
          ]}
        >
          <Input placeholder={t("(e.g., FERNANDEZ GARCIA)")} />
        </Form.Item>
        <Form.Item
          label={t("Contact Person Given Name")}
          name="contactPersonGivenNames"
           className='travel-input'
          rules={[
            { required: true, message: t("Given name is required") },
            { validator: validateAlphabets }
          ]}
        >
          <Input placeholder={t("(e.g., JUAN MIGUEL)")} />
        </Form.Item>
      </div>





      <div className="additional-input-row" style={{ display: "flex" }}>
       <div className='travel-info-form-row' >
          <Form.Item
            label={t("Organization Name")}
            name="organizationName"
             className='travel-input'
            rules={[
              {
                required: !isDisabled,
                message: t("Organization Name is required"),
              },
              { validator: validateAlphabets }
            ]}
          >
            <Input
              placeholder={t("(e.g Reliance Industries)")}
              disabled={isDisabled}
              style={{
                backgroundColor: isDisabled ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
     
          <Button
            className='travel-info-form-row-disabled'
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
            {isDisabled
              ? t("I have Organization Name")
              : t("I don't know Organization Name")}
          </Button>
        </div>
      </div>

      <div className='travel-info-form-row' >
        <Form.Item
          label={t("Relationship to You")}
          name="relationshipToYou"
           className='travel-input'
          rules={[
            { required: true, message: t("Relationship To You is required") },
          ]}
        >
          <Select
            placeholder={t("Select Relationship To You")}
            style={{ height: "40px" }}
          >
            {relationshipToYou.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label={t("US street address (Line 1)")}
          name="relationaddress1"
           className='travel-input'
          rules={[
            {
              required: true,
              message: t("US street address (Line 1) is required"),
            },
            
          ]}
        >
          <Input
            placeholder={t("Enter US street address (Line 1)")}
            disabled={isDisabled}
            style={{
              backgroundColor: isDisabled ? "#d9d9d9" : "white",
            }}
          />
        </Form.Item>
      </div>

      <div className='travel-info-form-row' >
        <Form.Item
          label={t("US street address (Line 2)")}
          name="relationaddress2"
          className='travel-input'
          rules={[
            {
              required: true,
              message: t("US street address (Line 2) is required"),
            },
      
          ]}
        >
          <Input
            placeholder="Enter US street address (Line 2)"
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Form.Item
          label={t("City")}
          name="City"
          className='travel-input'
          rules={[
            { required: true, message: t("City name is required") },
            { validator: validateAlphabets }
          ]}
        >
          <Input placeholder={t("Enter City")} />
        </Form.Item>
      </div>

      <div className="additional-input-row">
      <div className='travel-info-form-row' >
          <Form.Item
            label={t("State/Province of contact Person")}
            name="stateProvince"
            rules={[
              {
                required: true,
                message: t("State/Province of contact Person is required"),
              },
            ]}
          >
            <Select
              placeholder={t("Select State/Province Contact Person")}
              disabled={isDisabledState}
              style={{ height: "40px" }}
            >
              {usStates.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
       
          <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableStateClick}

            style={{
              backgroundColor: isDisabledState ? "#f5222d" : "#1890ff",
              borderColor: isDisabledState ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              width: "100%",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledState
              ? t("Know State/Province")
              : t("Don't know State/Province")}
          </Button>
        </div>
      </div>
      <div className='travel-info-form-row' >
        <Form.Item
          label={t("Zip Code (if known)")}
          name="zipCodeContact"
          className='travel-input'
          rules={[
            { required: true, message: t("Zip Code is required") },
            { validator: validateNumbers }
          ]}
        >
          <Input
            placeholder="(e.g 55555 or 55555/55555)"
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Form.Item
          label={t("Phone Number")}
          name="phoneNumberContact"
          className='travel-input'
          rules={[
            { required: true, message: t("Phone Number is required") },
            { validator: validateNumbers }
          ]}
        >
          <Input placeholder={t("(e.g 55555555555555)")} />
        </Form.Item>
      </div>
      <div className="additional-input-row">
      <div className='travel-info-form-row' >
          <Form.Item
            label={t("Email Address")}
            name="emailAddressContact"
            className='travel-input'
            rules={[
              {
                required: !isDisabledStateEmail,
                message: t("Email Address is required"),
              },
              { validator: validateEmail }
            ]}
          >
            <Input
              placeholder="(e.g emailAddress2gmail.com)"
              style={{
                backgroundColor: isDisabledStateEmail ? "#d9d9d9" : "white",
              }}
            />
          </Form.Item>
      
          <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableStateEmailClick}
            style={{
              backgroundColor: isDisabledStateEmail ? "#f5222d" : "#1890ff",
              borderColor: isDisabledStateEmail ? "#f5222d" : "#1890ff",
              marginBottom: "30px",
              width: "100%",
              marginTop: "30px",
              height: "40px",
            }}
          >
            {isDisabledStateEmail
              ? t("I know Email Address")
              : t("I don't know Email Address")}
          </Button>
        </div>
      </div>
    </>
  );
};

export default USContact;
