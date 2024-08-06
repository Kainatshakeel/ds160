import React, { useState } from "react";
import { Form, Input, Select, DatePicker, Checkbox, Button } from "antd";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import {
  countries,
  stayOfLength,
  usStates,
  fatherStatus,
  relationShip,
  spouseAddress,
  currentOccupation,
} from "../../../assets/StaticData";
import TextArea from "antd/es/input/TextArea";

const { Option } = Select;

const SecurityAndBackground = ({ radioStateUsContact }) => {
  const { t } = useTranslation();
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
  const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([
    { id: 1 },
  ]);
  const [locations, setLocations] = useState([{ id: 1 }]);
  const [isDisabledIncome, setIsDisabledIncome] = useState(false);
  const handleDisableClickIncome = () => {
    setIsDisabledIncome(!isDisabledIncome);
  };

  const addTelecodeInput = () => {
    setTelecodeInputs([...telecodeInputs, { id: Date.now() }]);
  };

  const removeTelecodeInput = (id) => {
    setTelecodeInputs(telecodeInputs.filter((input) => input.id !== id));
  };
  const addInputInfo2 = () => {
    setAdditionalInputsInfo2([...additionalInputsInfo2, { id: Date.now() }]);
  };

  const removeInputInfo2 = (id) => {
    setAdditionalInputsInfo2(
      additionalInputsInfo2.filter((input) => input.id !== id)
    );
  };
  const addLocation = () => {
    setLocations([...locations, { id: Date.now() }]);
  };

  const removeLocation = (id) => {
    setLocations(locations.filter((location) => location.id !== id));
  };
  return (
    <>
      <div>
        {radioStateUsContact.currentWork === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("Primary Occupation")}
                  name="primaryOccupation"
                  rules={[
                    {
                      required: true,
                      message: t("Primary Occupation is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select Primary Occupation")}
                    style={{ height: "40px" }}
                  >
                    {currentOccupation.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label={t("Present Employer/School Name")}
                  name={`present/Employee${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Present Employer/school name is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Present Employer/school name")}
                  />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("Street Address (line 1)")}
                  name={`addressOccupation1${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Street Address (line 1) is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Street Address (line 1)")} />
                </Form.Item>
                <Form.Item
                  label={t("Street Address (line 12)")}
                  name={`addressOccupation2${input.id}`}
                >
                  <Input placeholder={t("Street Address (line 12)")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("city ")}
                  name={`cityOccupation${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("city is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter city ")} />
                </Form.Item>

                <Form.Item
                  label={t("State/province")}
                  name="stateOccupation"
                  rules={[
                    {
                      required: true,
                      message: t("State/Province is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter State/Province")} />
                </Form.Item>
              </div>

              <div className="form-row">
                <Form.Item
                  label={t("Zip Code")}
                  name={`zipOccupation${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Zip Code is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Zip Code")} />
                </Form.Item>
                <Form.Item
                  label={t("Phone Number")}
                  name="phoneNumberOccupation"
                  rules={[
                    { required: true, message: t("Phone Number  is required") },
                  ]}
                >
                  <Input placeholder={t("Enter Phone Number")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("Country/Region")}
                  name="Country/RegionOccupation"
                  rules={[
                    {
                      required: true,
                      message: t("Country/Region  is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select Country/Region")}
                    style={{ height: "40px" }}
                  >
                    {countries.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label={t("Start Date of Occupation")}
                  name="startDateOccupation"
                  rules={[
                    { required: true, message: t("Start Date is required") },
                  ]}
                >
                  <DatePicker
                    placeholder={t("Start Date")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
              </div>

              <div className="form-row">
                <Form.Item
                  label={t("Monthly Income In Local Currency (if employed)")}
                  name="monthlyIncomeInLocalCurrency"
                  rules={[
                    {
                      required: true,
                      message: t(
                        "Monthly Income In Local Currency (if employed) is required"
                      ),
                    },
                  ]}
                >
                  <Input
                    disabled={isDisabledIncome}
                    placeholder={t(
                      "Enter Monthly Income In Local Currency (if employed)"
                    )}
                    style={{
                      backgroundColor: isDisabledIncome ? "#d9d9d9" : "white",
                    }}
                  />
                </Form.Item>
                <div style={{ width: "50%" }}>
                  <Button
                    className="disable-button"
                    type="primary"
                    onClick={handleDisableClickIncome}
                    style={{
                      backgroundColor: isDisabledIncome ? "#f5222d" : "#1890ff",
                      borderColor: isDisabledIncome ? "#f5222d" : "#1890ff",
                      marginBottom: "30px",
                      width: "100%",
                      marginTop: "30px",
                      height: "40px",
                    }}
                  >
                    {isDisabledIncome
                      ? t("Yes I am Employed ")
                      : t("I don't want to mention ")}
                  </Button>
                </div>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("Briefly describe your duties")}
                  name="brieflyDescribe"
                  rules={[
                    {
                      required: true,
                      message: t(
                        "Monthly Income In Local Currency (if employed) is required"
                      ),
                    },
                  ]}
                >
                  <TextArea
                    disabled={isDisabledIncome}
                    placeholder={t(
                      "Enter Monthly Income In Local Currency (if employed)"
                    )}
                    style={{
                      backgroundColor: isDisabledIncome ? "#d9d9d9" : "white",
                    }}
                  />
                </Form.Item>
                
              </div>



            </div>
          ))}

     


       
      </div>
    </>
  );
};

export default SecurityAndBackground;
