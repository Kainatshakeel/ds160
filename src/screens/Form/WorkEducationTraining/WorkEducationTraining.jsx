import React, { useState } from "react";
import { Form, Input, Select, DatePicker } from "antd";
import { useTranslation } from "react-i18next";
import {
  countries,
  fatherStatus,
  relationShip,
  spouseAddress,
} from "../../../assets/StaticData";
import TextArea from "antd/es/input/TextArea";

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

const WorkEducationTraining = ({ radioStateUsContact }) => {
  const { t } = useTranslation();
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);

  return (
    <>
      <div>
        {radioStateUsContact.fatherLive === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Father Surnames")}
                  name={`FatherSurname${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Father surname is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Father surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Father Given Names")}
                  name={`FatherGivenName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Father given name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Father given names")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Father Date OF Birth")}
                  name={`FatherDOB${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Father DOB is required"),
                    },
                  ]}
                >
                  <DatePicker placeholder={t("Enter Father DOB given names")} />
                </Form.Item>
                <Form.Item
                  label={t("Father Status")}
                  name={`fatherStatus${input.id}`}
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Father Status is required") },
                  ]}
                >
                  <Select
                    placeholder={t("Select Father Status")}
                    style={{ height: "40px" }}
                  >
                    {fatherStatus.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 2nd */}
        {radioStateUsContact.motherLive === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Mother Surnames")}
                  name={`MotherSurname${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Mother surname is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Mother surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Mother Given Names")}
                  name={`MotherGivenName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Mother given name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Mother given names")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Mother Date OF Birth")}
                  name={`MotherDOB${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Mother DOB is required"),
                    },
                  ]}
                >
                  <DatePicker placeholder={t("Enter Mother DOB given names")} />
                </Form.Item>
                <Form.Item
                  label={t("Mother Status")}
                  name={`motherStatus${input.id}`}
                  className='travel-input'
                  rules={[
                    { required: true, message: t("Mother Status is required") },
                  ]}
                >
                  <Select
                    placeholder={t("Select Mother Status")}
                    style={{ height: "40px" }}
                  >
                    {fatherStatus.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 3 */}
        {radioStateUsContact.immediateRelatives === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Immediate Relatives Surnames")}
                  name={`immediateRelatives${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Immediate Relatives surname is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Immediate Relatives surnames")}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Immediate Relatives Given Names")}
                  name={`immediateRelativesGivenName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Immediate Relatives given name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Immediate Relatives given names")}
                  />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Relationship To you")}
                  name={`relationship${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Relationship to you is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select relationship to you")}
                    style={{ height: "40px" }}
                  >
                    {relationShip.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  label={t("Relative Status")}
                  name={`relativeStatus${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Relative Status is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select Relative Status")}
                    style={{ height: "40px" }}
                  >
                    {fatherStatus.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 4th */}
        {radioStateUsContact.spouse === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Spouse Surnames")}
                  name={`spouseSurname${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Spouse surname is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Spouse surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Given Names")}
                  name={`spouseGivenName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Spouse given name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Spouse given names")} />
                </Form.Item>
              </div>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Spouse date of birth")}
                  name={`spouseDOB${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Spouse date of birth is required"),
                    },
                  ]}
                >
                  <DatePicker placeholder={t("Enter Spouse date of birth")} />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Country/region of origin (Nationality)")}
                  name={`spouseCountry${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t(
                        "Spouse Country/region of origin (Nationality) is required"
                      ),
                    },
                  ]}
                >
                  <Select
                    placeholder={t(
                      "Select Spouse Country/region of origin (Nationality)"
                    )}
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
                  label={t("Spouse City")}
                  name={`spouseCity${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Spouse City name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Spouse City")} />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Address")}
                  name={`spouseAddress${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Spouse Address is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select Spouse Address")}
                    style={{ height: "40px" }}
                  >
                    {spouseAddress.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 5th */}
        {radioStateUsContact.clanTribe === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <h1>Clan Tribe</h1>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Tribe or Clan Name")}
                  name={`clanName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Tribe or Clan Name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Tribe or Clan Name")} />
                </Form.Item>
                <Form.Item
                  label={t(" Tribe or Clan Language Name")}
                  name={`clanLanguageName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Language Name is required"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <Input placeholder={t("Enter Language Name")} />
                </Form.Item>
              </div>
            </div>
          ))}

        <div className="additional-input-row">
        <div className='travel-info-form-row' >
            {/* 6th */}
            {radioStateUsContact.traveledCountries === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Traveled Country/region ")}
                  name={`traveledCountry${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Traveled Country/region  is required"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("Select Traveled Country/region ")}
                    style={{ height: "40px" }}
                  >
                    {countries.map((option) => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              ))}
            {/* 7th */}
            {radioStateUsContact.contributedOrganization === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Organization Name")}
                  name={`organizationName${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Organization Name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Organization Name")} />
                </Form.Item>
              ))}
          </div>
        </div>
      </div>

      {/* 8th */}
      {radioStateUsContact.servedMilitary === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <h1>Served Military </h1>
            <div className='travel-info-form-row' >
              <Form.Item
                label={t("Military Country/region ")}
                name={`militaryCountry${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Military Country/region  is required"),
                  },
                ]}
              >
                <Select
                  placeholder={t("Select Military Country/region ")}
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
                label={t(" Branch of Service")}
                name={`branchService${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Branch of Service is required"),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t("Enter Branch of Service")} />
              </Form.Item>
            </div>
            <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Rank/Position")}
                name={`rankPosition${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Rank/Position is required"),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t("Enter Rank/Position")} />
              </Form.Item>
              <Form.Item
                label={t(" Military Specialty")}
                name={`militarySpecialty${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Military Specialty is required"),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t("Enter Military Specialty")} />
              </Form.Item>
            </div>
            <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Date of Service from")}
                name={`militaryDateFrom${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Date of Service from is required"),
                  },
                ]}
              >
                <DatePicker placeholder={t("Enter Date of Service from")} />
              </Form.Item>
              <Form.Item
                label={t(" Date of Service to")}
                name={`militaryDateTo${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Date of Service to is required"),
                  },
                ]}
              >
                <DatePicker placeholder={t("Enter Date of Service To")} />
              </Form.Item>
            </div>
          </div>
        ))}

      {/* 9th */}
      {radioStateUsContact.specializedSkills === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain your Specialized Skills")}
                name={`specializedSkills${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Specialized Skills is required"),
                  },
                ]}
              >
                <TextArea placeholder={t("Enter Specialized Skills")} />
              </Form.Item>
            </div>
          </div>
        ))}
      {/* 10th */}
      {radioStateUsContact.involvedOther === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain your other served Skills")}
                name={`otherServedSkills${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Other served Skills is required"),
                  },
                ]}
              >
                <TextArea placeholder={t("Enter other served Skills")} />
              </Form.Item>
            </div>
          </div>
        ))}
    </>
  );
};

export default WorkEducationTraining;
