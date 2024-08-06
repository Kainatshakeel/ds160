import React, { useState } from 'react';
import { Form, Input, Select, Button, DatePicker } from 'antd';
import "./passport.scss"

const { Option } = Select;

const PassportInformationForm = ({ inputData }) => {
  const [form] = Form.useForm();
  const [disabledInputs, setDisabledInputs] = useState({});

  const toggleDisabled = (fieldName) => {
    setDisabledInputs({
      ...disabledInputs,
      [fieldName]: !disabledInputs[fieldName],
    });
  };

  const disabledButtonStyle = {
    backgroundColor: 'red',
    borderColor: 'blue',
    color: 'white',
    
  };

  const buttonStyle = {
    marginLeft: '10px',
     height: '40px'
     
  };

  const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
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
        <div style={halfItemStyle}>
          <Form.Item label="Passport/Travel Document Type" style={fullWidthStyle}>
            <Select placeholder="-SELECT ONE-" style={{ width: '100%'   }}>
              <Option value="passport">Passport</Option>
              <Option value="travelDocument">Travel Document</Option>
            </Select>
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Passport/Travel Document Number" style={fullWidthStyle}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                disabled={disabledInputs.passportNumber}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.passportNumber ? '#e6e6e6' : 'white',
                  marginRight: '10px',
                  marginTop: '10px',
                }}
              />
              <Button
                type="primary"
                style={{marginTop: '6px',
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
          <Form.Item label="Country/Authority that Issued Passport/Travel Document" style={fullWidthStyle}>
            <Select defaultValue="" style={{ width: '86%' }}>
              <Option value="PAKISTAN">Pakistan</Option>
              <Option value="OTHER">Other</Option>
            </Select>
          </Form.Item>
        </div>

        <div style={halfItemStyle}>
          <Form.Item label="Issuance Date" style={fullWidthStyle}>
            <DatePicker format="DD-MMM-YYYY" style={{ width: '100%' }} />
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Expiration Date" style={fullWidthStyle}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                format="DD-MMM-YYYY"
                disabled={disabledInputs.expirationDate}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.expirationDate ? '#e6e6e6' : 'white',
                  marginRight: '10px',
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

        <div style={halfItemStyle}>
          <Form.Item label="Street Address (Line 1)" style={fullWidthStyle}>
            <Input value={inputData.home_street1} disabled={disabledInputs.home_street1} />
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Street Address (Line 2) *Optional" style={fullWidthStyle}>
            <Input value={inputData.home_street2} disabled={disabledInputs.home_street2} />
          </Form.Item>
        </div>

        <div style={halfItemStyle}>
          <Form.Item label="City" style={fullWidthStyle}>
            <Input value={inputData.home_city} disabled={disabledInputs.home_city} />
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="State/Province" style={fullWidthStyle}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                value={inputData.home_state}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.home_state ? '#e6e6e6' : 'white',
                  marginRight: '10px',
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

        <div style={halfItemStyle}>
          <Form.Item label="Postal Zone/ZIP Code" style={fullWidthStyle}>
            <Input
              value={inputData.home_postal}
              style={{
                backgroundColor: disabledInputs.home_postal ? '#e6e6e6' : 'white',
              }}
              disabled={disabledInputs.home_postal}
            />
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Country/Region" style={fullWidthStyle}>
            <Select
              placeholder="-SELECT ONE-"
              value={inputData.home_country}
              disabled={disabledInputs.home_country}
              style={{ width: '100%' }}
            >
              <Option value="usa">USA</Option>
              <Option value="canada">Canada</Option>
            </Select>
          </Form.Item>
        </div>

        {inputData.mail_same === "no" && (
          <>
            <div style={halfItemStyle}>
              <Form.Item label="Street Address (Line 1)" style={fullWidthStyle}>
                <Input value={inputData.mail_street1} disabled={disabledInputs.mail_street1} />
              </Form.Item>
            </div>
            <div style={halfItemStyle}>
              <Form.Item label="Street Address (Line 2) *Optional" style={fullWidthStyle}>
                <Input value={inputData.mail_street2} disabled={disabledInputs.mail_street2} />
              </Form.Item>
            </div>
            <div style={halfItemStyle}>
              <Form.Item label="City" style={fullWidthStyle}>
                <Input value={inputData.mail_city} disabled={disabledInputs.mail_city} />
              </Form.Item>
            </div>
            <div style={halfItemStyle}>
              <Form.Item label="State/Province" style={fullWidthStyle}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Input
                    value={inputData.mail_state}
                    style={{
                      flex: 1,
                      backgroundColor: disabledInputs.mail_state ? '#e6e6e6' : 'white',
                      marginRight: '10px',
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
            <div style={halfItemStyle}>
              <Form.Item label="Postal Zone/ZIP Code" style={fullWidthStyle}>
                <Input
                  value={inputData.mail_postal}
                  style={{
                    backgroundColor: disabledInputs.mail_postal ? '#e6e6e6' : 'white',
                  }}
                  disabled={disabledInputs.mail_postal}
                />
              </Form.Item>
            </div>
            <div style={halfItemStyle}>
              <Form.Item label="Country/Region" style={fullWidthStyle}>
                <Select
                  placeholder="-SELECT ONE-"
                  value={inputData.mail_country}
                  disabled={disabledInputs.mail_country}
                  style={{ width: '100%' }}
                >
                  <Option value="usa">USA</Option>
                  <Option value="canada">Canada</Option>
                </Select>
              </Form.Item>
            </div>
          </>
        )}

        <div style={halfItemStyle}>
          <Form.Item label="Primary Phone Number" style={fullWidthStyle}>
            <Input value={inputData.primary_phone} disabled={disabledInputs.primary_phone} />
          </Form.Item>
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Secondary Phone Number" style={fullWidthStyle}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                value={inputData.secondary_phone}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.secondary_phone ? '#e6e6e6' : 'white',
                  marginRight: '10px',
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

        <div style={halfItemStyle}>
          <Form.Item label="Work Phone Number" style={fullWidthStyle}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input
                value={inputData.work_phone}
                style={{
                  flex: 1,
                  backgroundColor: disabledInputs.work_phone ? '#e6e6e6' : 'white',
                  marginRight: '10px',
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
        </div>
        <div style={halfItemStyle}>
          <Form.Item label="Email Address" style={fullWidthStyle}>
            <Input
              value={inputData.email}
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
