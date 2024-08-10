import React, { useEffect, useState } from 'react';
import { Form, Input, Select, Button, DatePicker } from 'antd';
import "./passport.scss"
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from '../../../redux/formSlice/FormSlice';
import { countries, stayOfLength, usStates } from "../../../assets/StaticData";
import { t } from 'i18next';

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

const PassportInformationForm = ({ form }) => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);

  // Initialize disabled states from Redux
  const [disabledInputs, setDisabledInputs] = useState(formData.disabledInputs || {});

  useEffect(() => {
    setDisabledInputs(formData.disabledInputs || {});
  }, [formData.disabledInputs]);

  const toggleDisabled = (fieldName) => {
    const updatedDisabledInputs = {
      ...disabledInputs,
      [fieldName]: !disabledInputs[fieldName],
    };
    setDisabledInputs(updatedDisabledInputs);
    dispatch(saveFormData({ ...formData, disabledInputs: updatedDisabledInputs }));
  };

  const disabledButtonStyle = {
    backgroundColor: 'red',
    borderColor: 'blue',
    color: 'white',
  };

  const buttonStyle = {
    marginLeft: '10px',
    height: '40px',
  };

  const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  };

  const halfItemStyle = {
    display: 'flex',
    alignItems: 'center',
    width: 'calc(50% - 10px)',
  };

  const fullWidthStyle = {
    width: '100%',
  };

  return (
    <Form layout="vertical" form={form}>
      <div style={gridStyle}>
      <div className='travel-info-form-row' >
          <Form.Item
            label="Passport/Travel Document Type"
            name="passportType"
            className='travel-input'
            rules={[{ required: true, message: 'Please select a type' }]}
          >
            <Select placeholder="-SELECT ONE-" style={{ width: '100%', height:"40px" }}>
              <Option value="passport">Passport</Option>
              <Option value="travelDocument">Travel Document</Option>
            </Select>
          </Form.Item>
        
       
          <Form.Item
            label="Passport/Travel Document Number"
            name="passportNumber"
            // className='travel-input'
            rules={[{ validator: validateNumbers,  message: 'Please enter a valid number' }]}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                disabled={disabledInputs.passportNumber}
                placeholder='Enter Passport/Travel Document Number'
                style={{
                height:"40px",
                  backgroundColor: disabledInputs.passportNumber ? '#e6e6e6' : 'white',
                }}
              />
              <Button
                type="primary"
                style={{
                  marginTop: 'px',
                  ...buttonStyle,
                  ...(disabledInputs.passportNumber ? disabledButtonStyle : {}),
                }}
                onClick={() => toggleDisabled('passportNumber')}
              >
                {disabledInputs.passportNumber ? 'Enable' : 'Disable'}
              </Button>
            </div>
          </Form.Item>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Form.Item
            label="Country/Authority that Issued Passport/Travel Document"
            name="countryAuthority"
            style={fullWidthStyle}
            rules={[{ required: true, message: 'Please select a country' }]}
          >
           <Select
              placeholder={t("Country/Authority that Issued Passport/Travel Document")}
              style={{ height: "40px" }}
            >
              {countries.map((country) => (
                <Option key={country.value} value={country.value}>
                  {country.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        <div className='travel-info-form-row' >
          <Form.Item
            label="Issuance Date"
            name="issuanceDate"
            className='travel-input'
            rules={[{ required: true, message: 'Please select a date' }]}
          >
            <DatePicker format="DD-MMM-YYYY" style={{ width: '100%' }} />
          </Form.Item>
       
          <Form.Item
            label="Expiration Date"
            name="expirationDate"
            style={fullWidthStyle}
            rules={[{  message: 'Please select a date' }]}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                format="DD-MMM-YYYY"
                disabled={disabledInputs.expirationDate}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.expirationDate ? '#e6e6e6' : 'white',
                 
                }}
              />
              <Button
                type="primary"
                style={{
                  ...buttonStyle,
                  ...(disabledInputs.expirationDate ? disabledButtonStyle : {}),
                }}
                onClick={() => toggleDisabled('expirationDate')}
              >
                {disabledInputs.expirationDate ? 'Enable' : 'Disable'}
              </Button>
            </div>
          </Form.Item>
        </div>

        <div className='travel-info-form-row' >
          <Form.Item
            label="Street Address (Line 1)"
            name="homeStreet1"
            className='travel-input'
            rules={[{  required: true, message: 'Please enter a valid address' }]}
          >
            <Input 
            // value={formData?.home_street1} 
            
            disabled={disabledInputs.home_street1} />
          </Form.Item>
       
          <Form.Item
            label="Street Address (Line 2) *Optional"
            name="homeStreet2"
            className='travel-input'
          >
            <Input 
            // value={inputData.home_street2}
             disabled={disabledInputs.home_street2} />
          </Form.Item>
        </div>

        <div className='travel-info-form-row' >
        {/* <Form.Item
  label="City"
  name="homeCity"
  className='travel-input'
  rules={[{ required: true, validator: validateAlphabets, message: 'Please enter a valid city' }]}>
  <Input
    placeholder='city'
    style={{
      backgroundColor: disabledInputs.home_city ? '#e6e6e6' : 'white',
    }}
    disabled={disabledInputs.home_city}
  />
</Form.Item> */}
   <Form.Item
            label="City"
            name="homeStreetCity"
            className='travel-input'
            rules={[{  required: true, message: 'Please enter a valid City' }]}
          >
            <Input 
            // value={formData?.home_street1} 
            placeholder='City '
             />
          </Form.Item>
      
          <Form.Item
            label="State/Province"
            name="homeState"
            className='travel-input'
            rules={[{ validator: validateAlphabets, message: 'Please enter a valid state/province' }]}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.home_state ? '#e6e6e6' : 'white',                
                }}
                disabled={disabledInputs.home_state}
              />
              <Button
                type="primary"
                style={{
                  ...buttonStyle,
                  ...(disabledInputs.home_state ? disabledButtonStyle : {}),
                }}
                onClick={() => toggleDisabled('home_state')}
              >
                {disabledInputs.home_state ? 'Enable' : 'Disable'}
              </Button>
            </div>
          </Form.Item>
        </div>

        <div className='travel-info-form-row' >
      

<Form.Item
            label="Postal Zone/ZIP Code"
            name="homeStreetPostalCode"
            className='travel-input'
            rules={[{  required: true, message: 'Please enter a valid Postal Zone/ZIP Code' }]}
          >
            <Input 
            placeholder='Postal Zone/ZIP Code '
             />
          </Form.Item>


       
          <Form.Item
            label="Country/Region"
            name="homeCountry"
             className='travel-input'
            rules={[{ required: true, message: 'Please select a country' }]}
          >
           <Select
              placeholder={t("Select Country/Region of Origin (Nationality)")}
              style={{ height: "40px" }}
            >
              {countries.map((country) => (
                <Option key={country.value} value={country.value}>
                  {country.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        {/* {inputData.mail_same === "no" && (
          <>
          <div className='travel-info-form-row' >
              <Form.Item
                label="Street Address (Line 1)"
                name="mailStreet1"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: 'Please enter a valid address' }]}
              >
                <Input 
                // value={inputData.mail_street1}
                 disabled={disabledInputs.mail_street1} />
              </Form.Item>
            
              <Form.Item
                label="Street Address (Line 2) *Optional"
                name="mailStreet2"
                 className='travel-input'
                rules={[{ validator: validateAlphabets }]}
              >
                <Input 
                // value={inputData.mail_street2}
                 disabled={disabledInputs.mail_street2} />
              </Form.Item>
            </div>




           <div className='travel-info-form-row' >
              <Form.Item
                label="City"
                name="mailCity"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: 'Please enter a valid city' }]}
              >
                <Input 
                // value={inputData.mail_city} 
                disabled={disabledInputs.mail_city} />
              </Form.Item>
           
              <Form.Item
                label="State/Province"
                name="mailState"
                 className='travel-input'
                rules={[{ validator: validateAlphabets, required: true, message: 'Please enter a valid state/province' }]}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    // value={inputData.mail_state}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.mail_state ? '#e6e6e6' : 'white',
                     
                    }}
                    disabled={disabledInputs.mail_state}
                  />
                  <Button
                    type="primary"
                    style={{
                      ...buttonStyle,
                      ...(disabledInputs.mail_state ? disabledButtonStyle : {}),
                    }}
                    onClick={() => toggleDisabled('mail_state')}
                  >
                    {disabledInputs.mail_state ? 'Enable' : 'Disable'}
                  </Button>
                </div>
              </Form.Item>
            </div>


           <div className='travel-info-form-row' >
              <Form.Item
                label="Postal Zone/ZIP Code"
                name="mailPostal"
                 className='travel-input'
                rules={[{ validator: validateNumbers, required: true, message: 'Please enter a valid postal code' }]}
              >
                <Input
                  // value={inputData.mail_postal}
                  style={{
                    backgroundColor: disabledInputs.mail_postal ? '#e6e6e6' : 'white',
                  }}
                  disabled={disabledInputs.mail_postal}
                />
              </Form.Item>
           
              <Form.Item
                label="Country/Region"
                name="mailCountry"
                 className='travel-input'
                rules={[{ required: true, message: 'Please select a country' }]}
              >
                <Select
                  placeholder="-SELECT ONE-"
                  // value={inputData.mail_country}
                  disabled={disabledInputs.mail_country}
                  style={{ width: '100%' }}
                >
                  <Option value="usa">USA</Option>
                  <Option value="canada">Canada</Option>
                </Select>
              </Form.Item>
            </div>
          </>
        )} */}

        <div className='travel-info-form-row' >
      
<Form.Item
             label="Primary Phone Number"
            name="primaryPhoneNumber"
            className='travel-input'
            rules={[{  required: true, message: 'Please enter a valid Primary Phone Number' }]}
          >
            <Input 
            placeholder='Primary Phone Number '
             />
          </Form.Item>
       
          <Form.Item
            label="Secondary Phone Number"
            name="secondaryPhone"
            className='travel-input'
            rules={[{ validator: validateNumbers,  message: 'Please enter a valid phone number' }]}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                // value={inputData.secondary_phone}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.secondary_phone ? '#e6e6e6' : 'white',
              
                }}
                disabled={disabledInputs.secondary_phone}
              />
              <Button
                type="primary"
                style={{
                  ...buttonStyle,
                  ...(disabledInputs.secondary_phone ? disabledButtonStyle : {}),
                }}
                onClick={() => toggleDisabled('secondary_phone')}
              >
                {disabledInputs.secondary_phone ? 'Enable' : 'Disable'}
              </Button>
            </div>
          </Form.Item>
        </div>

        <div className='travel-info-form-row' >
          <Form.Item
            label="Work Phone Number"
            name="workPhone"
             className='travel-input'
            rules={[{ validator: validateNumbers,  message: 'Please enter a valid phone number' }]}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                // value={inputData.work_phone}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.work_phone ? '#e6e6e6' : 'white',
                 
                }}
                disabled={disabledInputs.work_phone}
              />
              <Button
                type="primary"
                style={{
                  ...buttonStyle,
                  ...(disabledInputs.work_phone ? disabledButtonStyle : {}),
                }}
                onClick={() => toggleDisabled('work_phone')}
              >
                {disabledInputs.work_phone ? 'Enable' : 'Disable'}
              </Button>
            </div>
          </Form.Item>
        
          <Form.Item
            label="Email Address"
            name="email"
             className='travel-input'
            rules={[{ required: true, type: 'email', message: 'Please enter a valid email address' }]}
          >
            <Input
              placeholder='Email Address"'
              disabled={disabledInputs.email}
              style={{ backgroundColor: disabledInputs.email ? '#e6e6e6' : 'white' }}
            />
          </Form.Item>
        </div>
      </div>
    </Form>
  );
};

export default PassportInformationForm;
