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

const Stepper12 = ({ radioStateUsWorkSecurity }) => {
  const { t } = useTranslation();
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);

  return (
    <>
      <div>
        {radioStateUsWorkSecurity.fatherLive === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("Father Surnames")}
                  name={`FatherSurname${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Father surname is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Father surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Father Given Names")}
                  name={`FatherGivenName${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Father given name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Father given names")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t(" Father Date OF Birth")}
                  name={`FatherDOB${input.id}`}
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
                  name="fatherStatus"
                  rules={[
                    { required: true, message: t("fatherStatus is required") },
                  ]}
                >
                  <Select
                    placeholder={t("Select father Status")}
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
        {radioStateUsWorkSecurity.motherLive === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("Mother Surnames")}
                  name={`MotherSurname${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Mother surname is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Mother surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Mother Given Names")}
                  name={`MotherGivenName${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Mother given name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Mother given names")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t(" Mother Date OF Birth")}
                  name={`MotherDOB${input.id}`}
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
                  name="motherStatus"
                  rules={[
                    { required: true, message: t("Mother Status is required") },
                  ]}
                >
                  <Select
                    placeholder={t("Select father Status")}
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
        {radioStateUsWorkSecurity.immediateRelatives === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("Immediate Relatives Surnames")}
                  name={`immediateRelatives${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Immediate Relatives surname is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Enter Immediate Relatives surnames")}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Immediate Relatives Given Names")}
                  name={`immediateRelatives${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Immediate Relatives given name is required"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("Immediate Relatives Father given names")}
                  />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("Relationship To you")}
                  name="relationship"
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
                  name="relativeStatus"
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

        {radioStateUsWorkSecurity.spouse === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className="form-row">
                <Form.Item
                  label={t("Spouse Surnames")}
                  name={`spouse${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Spouse surname is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Spouse  surnames")} />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Given Names")}
                  name={`Spouse${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Spouse given name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Spouses given names")} />
                </Form.Item>
              </div>
              <div className="form-row">
                <Form.Item
                  label={t("Spouse date of birth")}
                  name={`spouseDOB${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Spouse date of birth is required"),
                    },
                  ]}
                >
                  <DatePicker
                    placeholder={t("Spouse date of birth surnames")}
                  />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Country/region of origin (Nationality)")}
                  name="SpouseCountries"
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

              <div className="form-row">
                <Form.Item
                  label={t("Spouse City")}
                  name={`SpouseCity${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Spouse City name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Spouse City")} />
                </Form.Item>
                <Form.Item
                  label={t("Spouse Address")}
                  name="spouseAddress"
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
        {radioStateUsWorkSecurity.clanTribe === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
        <h1>Clan Tribe</h1>
              <div className="form-row">
                <Form.Item
                  label={t("Tribe or Clan Name")}
                  name={`clanName${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Tribe or Clan Name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Tribe or Clan Name")} />
                </Form.Item>
                <Form.Item
                  label={t(" Tribe or Clan Language Name")}
                  name={`languageName${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: t("Language Name is required"),
                    },
                  ]}
                >
                  <Input placeholder={t("Enter Language Name")} />
                </Form.Item>
              </div>
            </div>
          ))}

        <div className="additional-input-row">
          <div className="form-row">
            {/* 6th */}
            {radioStateUsWorkSecurity.traveledCountries === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Traveled Country/region ")}
                  name="travelCountries"
                  rules={[
                    {
                      required: true,
                      message: t("Travel Country/region  is required"),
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
            {radioStateUsWorkSecurity.contributedOrganization === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Organization Name")}
                  name={`OrganizationName${input.id}`}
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
      {radioStateUsWorkSecurity.servedMilitary === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
      <h1>Served Military </h1>
            <div className="form-row">
              <Form.Item
                label={t("Military Country/region ")}
                name="MilitaryCountries"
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
                name={`languageName${input.id}`}
                rules={[
                  {
                    required: true,
                    message: t("Language Name is required"),
                  },
                ]}
              >
                <Input placeholder={t("Enter Language Name")} />
              </Form.Item>
            </div>
            <div className="form-row">
              <Form.Item
                label={t(" Rank/Position")}
                name={`rankPosition${input.id}`}
                rules={[
                  {
                    required: true,
                    message: t("Rank/Position is required"),
                  },
                ]}
              >
                <Input placeholder={t("Enter Rank/Position")} />
              </Form.Item>
              <Form.Item
                label={t(" Military Specialty")}
                name={`militarySpecialty${input.id}`}
                rules={[
                  {
                    required: true,
                    message: t("Military Specialty is required"),
                  },
                ]}
              >
                <Input placeholder={t("Enter Military Specialty")} />
              </Form.Item>
            </div>
            <div className="form-row">
              <Form.Item
                label={t(" Date of Service from")}
                name={`militaryDateFrom${input.id}`}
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
      {radioStateUsWorkSecurity.specializedSkills === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row">
              <Form.Item
                label={t(" Explain your Specialized Skills")}
                name={`specializedSkills${input.id}`}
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
      {radioStateUsWorkSecurity.involvedOther === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className="form-row">
              <Form.Item
                label={t(" Explain your other served Skills")}
                name={`specializedSkills${input.id}`}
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

export default Stepper12;
