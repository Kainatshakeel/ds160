import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, Checkbox, Button } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import {
    countries,
    stayOfLength,
    usStates,
    fatherStatus,
    relationShip,
    spouseAddress
  } from "../../../assets/StaticData";

const { Option } = Select;

const WorkEducationTraining = ({ radioStateUsContact }) => {

    const { t } = useTranslation();
    const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);
    const [additionalInputsInfo2, setAdditionalInputsInfo2] = useState([{ id: 1 }]);
    const [locations, setLocations] = useState([{ id: 1 }]);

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
        setAdditionalInputsInfo2(additionalInputsInfo2.filter((input) => input.id !== id));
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
    {radioStateUsContact.fatherLive === "yes" &&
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
          rules={[{ required: true, message: t("fatherStatus is required") }]}
        >
          <Select placeholder={t("Select father Status")} style={{height:"40px"}}>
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
          rules={[{ required: true, message: t("Mother Status is required") }]}
        >
          <Select placeholder={t("Select father Status")} style={{height:"40px"}}>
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
              <Input placeholder={t("Enter Immediate Relatives surnames")} />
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
              <Input placeholder={t("Immediate Relatives Father given names")} />
            </Form.Item>
          </div>
          <div className="form-row">
          <Form.Item
          label={t("Relationship To you")}
          name="relationship"
          rules={[{ required: true, message: t("Relationship to you is required") }]}
        >
          <Select placeholder={t("Select relationship to you")} style={{height:"40px"}}>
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
          rules={[{ required: true, message: t("Relative Status is required") }]}
        >
          <Select placeholder={t("Select Relative Status")} style={{height:"40px"}}>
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
              <DatePicker placeholder={t("Spouse date of birth surnames")} />
            </Form.Item>
            <Form.Item
          label={t("Spouse Country/region of origin (Nationality)")}
          name="SpouseCountries"
          rules={[{ required: true, message: t("Spouse Country/region of origin (Nationality) is required") }]}
        >
          <Select placeholder={t("Select Spouse Country/region of origin (Nationality)")} style={{height:"40px"}}>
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
          rules={[{ required: true, message: t("Spouse Address is required") }]}
        >
          <Select placeholder={t("Select Spouse Address")} style={{height:"40px"}}>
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
<h1>clan Tribe</h1>
{radioStateUsContact.clanTribe === "yes" &&
      telecodeInputs.map((input, index) => (
        <div className="additional-input-row" key={input.id}>
          <div className="form-row">
            <Form.Item
              label={t("Tribe or Clan language Name")}
              name={`FatherSurname${input.id}`}
              rules={[
                {
                  required: true,
                  message: t("Tribe or Clan language Name is required"),
                },
              ]}
            >
              <Input placeholder={t("Enter Tribe or Clan language Name")} />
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
        </div>
      ))}
      {/* 6th */}
{radioStateUsContact.traveledCountries === "yes" &&
      telecodeInputs.map((input, index) => (
        <div className="additional-input-row" key={input.id}>
          <div className="form-row">
            <Form.Item
              label={t("Tribe or Clan language Name")}
              name={`FatherSurname${input.id}`}
              rules={[
                {
                  required: true,
                  message: t("Tribe or Clan language Name is required"),
                },
              ]}
            >
              <Input placeholder={t("Enter Tribe or Clan language Name")} />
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
        </div>
      ))}


   
    </div>
    </>
  );
};

export default WorkEducationTraining;
