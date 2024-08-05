import React, { useState } from "react";
import { Form, Input, Select, DatePicker, Button } from "antd";
import "./adressandphone.css";

const { Option } = Select;

const AddressAndPhoneInformation = ({ radioState }) => {
  const [phoneNumbers, setPhoneNumbers] = useState([""]);
  const [disabledInputs, setDisabledInputs] = useState({});

  const addPhoneNumber = () => {
    setPhoneNumbers([...phoneNumbers, ""]);
  };

  const removePhoneNumber = (index) => {
    setPhoneNumbers(phoneNumbers.filter((_, i) => i !== index));
  };

  const handlePhoneNumberChange = (index, value) => {
    const newPhoneNumbers = phoneNumbers.slice();
    newPhoneNumbers[index] = value;
    setPhoneNumbers(newPhoneNumbers);
  };

  const toggleDisabled = (fieldName) => {
    setDisabledInputs({
      ...disabledInputs,
      [fieldName]: !disabledInputs[fieldName],
    });
  };

  const disabledButtonStyle = {
    backgroundColor: 'red',
    borderColor: 'red',
    color: 'white',
    height: '40px',
    width: '80px',
  };

  const buttonStyle = {
    marginLeft: '10px',
    height: '40px',
    width: '80px',
  };

  const addAnotherButtonStyle = {
    marginTop: '10px',
  };

  return (
    <div>
      {radioState.beenInUS === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>U.S. Visit Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Date Arrived">
                <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
              </Form.Item>
              <Form.Item label="Length of Stay">
                <Select placeholder="-SELECT ONE-">
                  <Option value="less_than_a_month">Less than a month</Option>
                  <Option value="1-3_months">1-3 months</Option>
                  <Option value="3-6_months">3-6 months</Option>
                  <Option value="more_than_6_months">More than 6 months</Option>
                </Select>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.driversLicense === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Driver’s License Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Driver's License Number">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Driver's License Number"
                    disabled={disabledInputs.driversLicenseNumber}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.driversLicenseNumber ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.driversLicenseNumber ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('driversLicenseNumber')}
                  >
                    {disabledInputs.driversLicenseNumber ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
              <Form.Item label="State of Driver's License">
                <Select placeholder="-SELECT ONE-">
                  <Option value="california">California</Option>
                  <Option value="texas">Texas</Option>
                </Select>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.issuedUSVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>U.S. Visa Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Date Last Visa Was Issued" required>
                <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
              </Form.Item>
              <Form.Item label="Visa Number">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Visa Number"
                    disabled={disabledInputs.visaNumber}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.visaNumber ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.visaNumber ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('visaNumber')}
                  >
                    {disabledInputs.visaNumber ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.lostVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Lost U.S. Visa Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Enter year visa was lost or stolen:">
                <Input placeholder="Year" />
              </Form.Item>
              <Form.Item label="Explain">
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.revokedVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Revoked U.S. Visa Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Explain">
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.refusedVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Refused U.S. Visa Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Explain">
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.permanentResident === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Permanent Resident Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Explain">
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.immigrantPetition === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Immigrant Petition Information</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Explain">
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.mailingAddressSame === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Phone</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Primary Phone Number">
                <Input placeholder="Primary Phone Number" />
              </Form.Item>
              <Form.Item label="Secondary Phone Number">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Secondary Phone Number"
                    disabled={disabledInputs.secondaryPhone}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.secondaryPhone ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.secondaryPhone ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('secondaryPhone')}
                  >
                    {disabledInputs.secondaryPhone ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
            </div>
            <div className="form-row">
              <Form.Item label="Work Phone Number">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Work Phone Number"
                    disabled={disabledInputs.workPhone}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.workPhone ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.workPhone ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('workPhone')}
                  >
                    {disabledInputs.workPhone ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.mailingAddressSame === "no" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Provide your mailing address:</h2>
          <Form layout="vertical">
            <div className="form-row">
              <Form.Item label="Street Address (Line 1)">
                <Input placeholder="Street Address (Line 1)" />
              </Form.Item>
              <Form.Item label="Street Address (Line 2) *Optional">
                <Input placeholder="Street Address (Line 2)" />
              </Form.Item>
            </div>
            <div className="form-row">
              <Form.Item label="City">
                <Input placeholder="City" />
              </Form.Item>
              <Form.Item label="State/Province">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="State/Province"
                    disabled={disabledInputs.stateProvince}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.stateProvince ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.stateProvince ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('stateProvince')}
                  >
                    {disabledInputs.stateProvince ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
            </div>
            <div className="form-row">
              <Form.Item label="Postal Zone/ZIP Code">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Postal Zone/ZIP Code"
                    disabled={disabledInputs.postalCode}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.postalCode ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.postalCode ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('postalCode')}
                  >
                    {disabledInputs.postalCode ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
              <Form.Item label="Country/Region">
                <Select defaultValue="PAKISTAN">
                  <Option value="PAKISTAN">PAKISTAN</Option>
                  {/* Add more options as needed */}
                </Select>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}

      {radioState.otherPhoneNumbers === "yes" && (
        <div>
          <h2 style={{ textAlign: "left" }}>Additional Phone Numbers</h2>
          <Form layout="vertical">
            {phoneNumbers.map((phoneNumber, index) => (
              <div key={index} style={{ marginBottom: 16 }}>
                <Input
                  value={phoneNumber}
                  onChange={(e) => handlePhoneNumberChange(index, e.target.value)}
                  placeholder="Additional Phone Number"
                  style={{ width: "calc(100% - 32px)", marginRight: 8 }}
                />
                <Button
                  type="primary"
                  onClick={addPhoneNumber}
                  style={{ marginRight: 8, ...addAnotherButtonStyle }}
                >
                  Add Another
                </Button>
                {phoneNumbers.length > 1 && (
                  <Button type="danger" onClick={() => removePhoneNumber(index)}>
                    Remove
                  </Button>
                )}
              </div>
            ))}
          </Form>
        </div>
      )}
    </div>
  );
};

export default AddressAndPhoneInformation;
