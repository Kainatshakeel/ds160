import React, { useState } from "react";
import { Form, Input, Select, DatePicker, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import "./AddressAndPhone.scss"
const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only alphabetic characters are allowed"));
};

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Only numeric characters are allowed"));
};

const AddressAndPhone = ({ radioState, setRadioState }) => {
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


  return (
    <div>
      {radioState.beenInUS === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Date Arrived" 
                name="dateArrived"
                className='travel-input'
                rules={[{ required: true, message: "Date Arrived is required" }]}
              >
                <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
              </Form.Item>
              <Form.Item 
                label="Length of Stay" 
                name="lengthOfStay"
                className='travel-input'
                rules={[{ required: true, message: "Length of Stay is required" }]}
              >
                <Select placeholder="-SELECT ONE-" style={{height:"40px"}}>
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
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Driver's License Number" 
                name="driversLicenseNumber"
              className='travel-input'
                rules={[{ validator: validateNumbers,  message: "Driver's License Number is required" }]}
              >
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
                         className='travel-input'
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
              <Form.Item 
                label="State of Driver's License" 
                name="stateOfDriversLicense"
                     className='travel-input'
                rules={[{ required: true, message: "State of Driver's License is required" }]}
              >
                <Select placeholder="-SELECT ONE-" style={{height:"40px"}}>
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
          <Form layout="vertical">
          <div className='travel-info-form-row' >
             
              <Form.Item 
                label="Visa Number" 
                name="visaNumber"
                     className='travel-input'
                rules={[{ validator: validateNumbers, message: "Visa Number is required" }]}
              >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Visa Number"
                    disabled={disabledInputs.visaNumber}
                        //  className='travel-input'
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.visaNumber ? '#e6e6e6' : 'white',
                    }}
                  />
                  <Button
                    type="primary"
                        //  className='travel-input'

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
              <Form.Item 
                label="Date Last Visa Was Issued" 
                name="dateLastVisaIssued"
                     className='travel-input'
                rules={[{ required: true, message: "Date Last Visa Was Issued is required" }]}
              >
                <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 4 */}
      {radioState.lostVisa === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Enter year visa was lost or stolen:" 
                name="yearVisaLostOrStolen"
                     className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: "Year Visa Lost or Stolen is required" }]}
              >
                <Input placeholder="Year" />
              </Form.Item>
              <Form.Item 
                label="Lost Visa" 
                name="explainLostVisa"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation is required" }]}
              >
                <Input placeholder="Lost Visa " />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 5 */}
      {radioState.revokedVisa === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Explain Revoked U.S. Visa Information" 
                name="explainRevokedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Revoked U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Refused U.S. Visa Information" 
                name="explainRefusedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Refused U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 6th */}
      {radioState.refusedVisa === "yes" && (
        {/* <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Explain Refused U.S. Visa Information" 
                name="explainRefusedVisa"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation of Refused U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Revoked U.S. Visa Information" 
                name="explainRevokedVisa"
                     className='travel-input'
                rules={[{ required: true, message: "Explanation of Revoked U.S. Visa Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div> */}
      )}
{/* 7th */}
      {radioState.permanentResident === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Explain Permanent Resident Information" 
                name="explainPermanentResident"
                    className='travel-input'
                rules={[{ required: true, message: "Explanation of Permanent Resident Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Immigrant Petition Information" 
                name="explainImmigrantPetition"
                 className='travel-input'
                rules={[{ required: true, message: "Explanation of Immigrant Petition Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 8 */}
      {radioState.immigrantPetition === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Explain Immigrant Petition Information" 
                name="explainImmigrantPetition"
                className='travel-input'
                rules={[{ required: true, message: "Explanation of Immigrant Petition Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
              <Form.Item 
                label="Explain Permanent Resident Information" 
                name="explainPermanentResident"
                 className='travel-input'
                rules={[{ required: true, message: "Explanation of Permanent Resident Information is required" }]}
              >
                <Input.TextArea placeholder="Explain" />
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 9 */}
      {radioState.mailingAddressSame === "yes" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              
              <Form.Item 
                label="Secondary Phone Number" 
                name="secondaryPhone"
                className='travel-input'
                rules={[{ validator: validateNumbers,  message: "Secondary Phone Number is required" }]}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    placeholder="Secondary Phone Number"
                    disabled={disabledInputs.secondaryPhone}
                    //  className='travel-input'
                    style={{
                      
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
              <Form.Item 
                label="Primary Phone Number" 
                name="primaryPhone"
                 className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: "Primary Phone Number is required" }]}
              >
                <Input placeholder="Primary Phone Number" />
              </Form.Item>
            </div>
            <div className='travel-info-form-row' >
              <Form.Item 
                label="Work Phone Number" 
                name="workPhone"
                 className='travel-input'
                rules={[{ validator: validateNumbers,  message: "Work Phone Number is required" }]}
              >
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
{/* 9 no wala */}
      {radioState.mailingAddressSame === "no" && (
        <div>
          <Form layout="vertical">
          <div className='travel-info-form-row' >
              <Form.Item 
                label="Street Address (Line 1)" 
                name="streetAddress1"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: "Street Address (Line 1) is required" }]}
              >
                <Input placeholder="Street Address (Line 1)" />
              </Form.Item>
              <Form.Item 
                label="Street Address (Line 2) *Optional" 
                name="streetAddress2"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, message: "Street Address (Line 2) is required" }]}
              >
                <Input placeholder="Street Address (Line 2)" />
              </Form.Item>
            </div>
            <div className='travel-info-form-row' >
              <Form.Item 
                label="City" 
                name="city"
                className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: "City is required" }]}
              >
                <Input placeholder="City" />
              </Form.Item>
              <Form.Item 
                label="State/Province" 
                name="stateProvince"
                className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: "State/Province is required" }]}
              >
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
            <div className='travel-info-form-row' >
              <Form.Item 
                label="Postal Zone/ZIP Code" 
                name="postalCode"
              // className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: "Postal Zone/ZIP Code is required" }]}
              >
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
              <Form.Item 
                label="Country/Region" 
                name="countryRegion"
                style={{ flex: 1 }}
                rules={[{ required: true, message: "Country/Region is required" }]}
              >
                <Select defaultValue="PAKISTAN">
                  <Option value="PAKISTAN">PAKISTAN</Option>
                  {/* Add more options as needed */}
                </Select>
              </Form.Item>
            </div>
          </Form>
        </div>
      )}
{/* 10 */}
      {radioState.otherPhoneNumbers === "yes" && (
        <div>
          <Form layout="vertical">
            {phoneNumbers?.map((phoneNumber, index) => (
              <div className='travel-info-form-row' >
                <Form.Item
                  name={`additionalPhoneNumber${index}`}
                label="Add Additional Phone Number"
                  rules={[{ validator: validateNumbers, required: true, message: "Additional Phone Number is required" }]}
                >
                  <Input
                    value={phoneNumber}
                    onChange={(e) => handlePhoneNumberChange(index, e.target.value)}
                    placeholder="Additional Phone Number"
                    // style={{ width: "calc(100% - 89px)", marginRight: 8 }}
                  />
                </Form.Item>
                <Button
                  className="add-another-button"
                  onClick={addPhoneNumber}
                  style={{height:"40px", marginTop:"30px" }}
                >
                  <PlusOutlined className="add-another-button-icon" />
                  Add Another
                </Button>
                {phoneNumbers.length > 1 && (
                  <Button  style={{height:"40px", margin:"20px 0" }} onClick={() => removePhoneNumber(index)}>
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

export default AddressAndPhone;
