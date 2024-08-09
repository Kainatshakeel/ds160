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
  const [isDisabledStateProvince, setIsDisabledStateProvince] = useState(false);
  const handleDisableStateProvince = () => {
    setIsDisabledStateProvince(!isDisabledStateProvince);
  };
  const [isDisabledIncome, setIsDisabledIncome] = useState(false);
  const handleDisableClickIncome = () => {
    setIsDisabledIncome(!isDisabledIncome);
  };
  const [isDisabledZipCodePrevious, setIsDisabledZipCodePrevious] = useState(false);
  const handleDisableZipCodePrevious = () => {
    setIsDisabledZipCodePrevious(!isDisabledZipCodePrevious);
  };




  const [isDisabledInstitute, setIsDisabledInstitute] = useState(false);
  const handleDisableInstitute = () => {
    setIsDisabledInstitute(!isDisabledInstitute);
  };
  const [isDisabledZipCodeInstitute, setIsDisabledZipCodeInstitute] = useState(false);
  const handleDisableZipCodeInstitute = () => {
    setIsDisabledZipCodeInstitute(!isDisabledZipCodeInstitute);
  };

  return (
    <>
      <div>
      <h1>Current Education</h1>
        {radioStateUsContact.currentWork === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Primary Occupation")}
                  name="primaryOccupation"
                  className='travel-input'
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
                  className='travel-input'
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
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Street Address (line 1)")}
                  name={`addressOccupation1${input.id}`}
                  className='travel-input'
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
                  className='travel-input'
                >
                  <Input placeholder={t("Street Address (line 12)")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("city ")}
                  name={`cityOccupation${input.id}`}
                  className='travel-input'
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
                  className='travel-input'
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

              <div className='travel-info-form-row' >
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
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Phone Number  is required") },
                  ]}
                >
                  <Input placeholder={t("Enter Phone Number")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Country/Region")}
                  name="Country/RegionOccupation"
                  className='travel-input'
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
                  className='travel-input'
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

              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Monthly Income (if employed)")}
                  name="monthlyIncomeInLocalCurrency"
                  className='travel-input'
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
                  <Button
                    className="travel-info-form-row-disabled"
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
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Briefly describe your duties")}
                  name="brieflyDescribe"
                  className='travel-input'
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
                    placeholder={t(
                      "Enter Monthly Income In Local Currency (if employed)"
                    )}
                  />
                </Form.Item>
              </div>
            </div>
          ))}




<h1>Previous work</h1>
          {radioStateUsContact.previouslyEmployed === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Employer Name")}
                  name="employerName"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Employer Name is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Employer Name")}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Present Employer/School Name")}
                  name={`present/Employee${input.id}`}
                  className='travel-input'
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
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Employer Street Address 1")}
                  name={`addressEmployer1${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(" Employer Street Address (line 1) is required"),
                    },
                  ]}
                >
                  <Input placeholder={t(" Employer Street Address (line 1)")} />
                </Form.Item>
                <Form.Item
                  label={t(" Employer Street Address 2")}
                  name={`addressEmployer2${input.id}`}
                  className='travel-input'
                >
                  <Input placeholder={t("Street Address (line 12)")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
              
                <Form.Item
                  label={t("city ")}
                  name={`cityEmployer${input.id}`}
                  className='travel-input'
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
                  label={t("TelePhone Number")}
                  className='travel-input'
                  name="teleNumber"
                  rules={[
                    { required: true, message: t("TelePhone Number  is required") },
                  ]}
                >
                  <Input placeholder={t("Enter TelePhone Number")} />
                </Form.Item>

              </div>








              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Zip Code")}
                  name={`zipOccupation${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Zip Code is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Zip Code")} 
                  disabled={isDisabledZipCodePrevious}
                     style={{width: "100%" ,
              backgroundColor: isDisabledZipCodePrevious ? "#d9d9d9" : "white",
            }} />
                
                </Form.Item>
                <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableZipCodePrevious}
            style={{
              backgroundColor: isDisabledZipCodePrevious ? "#f5222d" : "#1890ff",
              borderColor: isDisabledZipCodePrevious ? "#f5222d" : "#1890ff",
              marginBottom: "30px",marginTop:"30px", height:"40px"
            }}
          >
            {isDisabledZipCodePrevious ? t("Enable ") : t("Disable ")}
          </Button>
          </div>









          <div className='travel-info-form-row' >
                <Form.Item
                  label={t("State/province")}
                  name="statePreviously"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("State/Province is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter State/Province")}
                  disabled={isDisabledZipCodePrevious}
                  style={{width: "100%" ,
              backgroundColor: isDisabledStateProvince ? "#d9d9d9" : "white",
            }} />
                </Form.Item>
                <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableStateProvince}
            style={{
              backgroundColor: isDisabledStateProvince ? "#f5222d" : "#1890ff",
              borderColor: isDisabledStateProvince ? "#f5222d" : "#1890ff",
              marginBottom: "30px",marginTop:"30px", height:"40px"
            }}
          >
            {isDisabledStateProvince ? t("Enable ") : t("Disable ")}
          </Button>
              </div>

              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Country/Region")}
                  name="Country/RegionPreviouly"
                  className='travel-input'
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
                  label={t("Employment Date from ")}
                  name="startDateEmployment"
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Start Date of Employment is required") },
                  ]}
                >
                  <DatePicker
                    placeholder={t("Start Date of Employment")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
              </div>

              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Job title ")}
                  name="jobTitle"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(
                        " is required"
                      ),
                    },
                  ]}
                >
                  <Input
                    placeholder={t(
                      "Enter Job title"
                    )}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Supervisor's Surname")}
                  name="supervisorSurname"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(
                        "Supervisor's Surname is required"
                      ),
                    },
                  ]}
                >
                  <Input
                    placeholder={t(
                      "Enter Monthly Income In Local Currency (if employed)"
                    )}
                  />
                </Form.Item>
               
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Briefly describe your duties")}
                  name="brieflyDescribePreviously"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(
                        "Briefly describe your duties is required"
                      ),
                    },
                  ]}
                >
                  <TextArea
                    placeholder={t(
                      "Briefly describe your duties"
                    )}
                  />
                </Form.Item>
              </div>
            </div>
          ))}
      </div>




      <h1>Attended Institute</h1>
          {radioStateUsContact.attendedEducation === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Name of Institution")}
                  name="institutionName"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Name of Institution is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Name of Institution")}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Course of Study")}
                  name={`studyCourse${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Course of Study is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Course of Study")}
                  />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Institute Street Address 1")}
                  name={`addressInstitute1${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(" Institute Street Address (line 1) is required"),
                    },
                  ]}
                >
                  <Input placeholder={t(" Institute Street Address (line 1)")} />
                </Form.Item>
                <Form.Item
                  label={t(" Institute Street Address 2")}
                  name={`addressInstitute2${input.id}`}
                  className='travel-input'
                >
                  <Input placeholder={t("Institute Address (line 2)")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
              
                <Form.Item
                  label={t("City ")}
                  name={`cityInstitute${input.id}`}
                  className='travel-input'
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
                  label={t("TelePhone Number")}
                  name="instituteNumber"
                  className='travel-input'
                  rules={[
                    { required: true, message: t("TelePhone Number  is required") },
                  ]}
                >
                  <Input placeholder={t("Enter TelePhone Number")} />
                </Form.Item>

              </div>








              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Zip Code")}
                  name={`zipInstitute${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Zip Code is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Zip Code")} 
                  disabled={isDisabledZipCodeInstitute}
                     style={{width: "100%" ,
              backgroundColor: isDisabledZipCodeInstitute ? "#d9d9d9" : "white",
            }} />
                
                </Form.Item>
                <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableZipCodeInstitute}
            style={{
              backgroundColor: isDisabledZipCodeInstitute ? "#f5222d" : "#1890ff",
              borderColor: isDisabledZipCodeInstitute ? "#f5222d" : "#1890ff",
              marginBottom: "30px",marginTop:"30px", height:"40px"
            }}
          >
            {isDisabledZipCodeInstitute ? t("Enable ") : t("Disable ")}
          </Button>
          </div>
          <div className='travel-info-form-row' >
                <Form.Item
                  label={t("State/province")}
                  name="statePreviouslyInstitute"
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("State/Province is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter State/Province")}
                  disabled={isDisabledZipCodeInstitute}
                  style={{width: "100%" ,
              backgroundColor: isDisabledInstitute ? "#d9d9d9" : "white",
            }} />
                </Form.Item>
                <Button
            className="travel-info-form-row-disabled"
            type="primary"
            onClick={handleDisableInstitute}
            style={{
              backgroundColor: isDisabledInstitute ? "#f5222d" : "#1890ff",
              borderColor: isDisabledInstitute ? "#f5222d" : "#1890ff",
              marginBottom: "30px",marginTop:"30px", height:"40px"
            }}
          >
            {isDisabledInstitute ? t("Enable ") : t("Disable ")}
          </Button>
              </div>

              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Country/Region")}
                  name="Country/RegionPreviouslyInstitute"
                  className='travel-input'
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
                
              </div>

              <div className='travel-info-form-row' >
              <Form.Item
                  label={t(" Date of Attendance from ")}
                  name="startDateEmployment"
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Date of Attendance From is required") },
                  ]}
                >
                  <DatePicker
                    placeholder={t("Date of Attendance from")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Date of Attendance to ")}
                  name="startDateEmployment"
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Date of Attendance from is required") },
                  ]}
                >
                  <DatePicker
                    placeholder={t("Date of Attendance from")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
               
              </div>
            
            </div>
          ))}
      
    </>
  );
};

export default SecurityAndBackground;
