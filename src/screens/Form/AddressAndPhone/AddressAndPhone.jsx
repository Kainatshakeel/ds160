import React, { useState } from 'react';
import { Form, Input, Checkbox, Radio, Select, Button } from 'antd';
import useUSTravelInfo from '../../../Hooks/useUSTravelInfo';
import "../Stepper.scss";

const { Option } = Select;

const AddressAndPhoneInformation = () => {
  const {
    showTravelInfo,
    driversLicenseDetails,
    showVisaInfo,
    handleRadioChange,
    handleDriversLicenseChange,
    handleVisaChange,
    visits,
    addVisit,
    removeVisit,
    handleVisitChange,
  } = useUSTravelInfo();

  const [sameAsHome, setSameAsHome] = useState(true);
  const [hasOtherPhones, setHasOtherPhones] = useState(false);
  const [additionalPhones, setAdditionalPhones] = useState(['']);
  const [hasOtherEmails, setHasOtherEmails] = useState(false);
  const [additionalEmails, setAdditionalEmails] = useState(['']);

  const [homeStateDisabled, setHomeStateDisabled] = useState(false);
  const [homePostalDisabled, setHomePostalDisabled] = useState(false);
  const [mailStateDisabled, setMailStateDisabled] = useState(false);
  const [mailPostalDisabled, setMailPostalDisabled] = useState(false);
  const [secondaryPhoneDisabled, setSecondaryPhoneDisabled] = useState(false);
  const [workPhoneDisabled, setWorkPhoneDisabled] = useState(false);

  const handleMailingAddressChange = e => {
    setSameAsHome(e.target.value === 'yes');
  };

  const handleOtherPhonesChange = e => {
    setHasOtherPhones(e.target.value === 'yes');
  };

  const handleAddPhone = () => {
    setAdditionalPhones([...additionalPhones, '']);
  };

  const handleRemovePhone = index => {
    const phones = [...additionalPhones];
    phones.splice(index, 1);
    setAdditionalPhones(phones);
  };

  const handlePhoneChange = (index, event) => {
    const phones = [...additionalPhones];
    phones[index] = event.target.value;
    setAdditionalPhones(phones);
  };

  const handleOtherEmailsChange = e => {
    setHasOtherEmails(e.target.value === 'yes');
  };

  const handleAddEmail = () => {
    setAdditionalEmails([...additionalEmails, '']);
  };

  const handleRemoveEmail = index => {
    const emails = [...additionalEmails];
    emails.splice(index, 1);
    setAdditionalEmails(emails);
  };

  const handleEmailChange = (index, event) => {
    const emails = [...additionalEmails];
    emails[index] = event.target.value;
    setAdditionalEmails(emails);
  };

  return (
    <div>
      <h1 style={{ textAlign: 'left' }}>Address and Phone Information</h1>

      <div>
        <h2 style={{ textAlign: 'left' }}>Home Address</h2>
        <Form layout="vertical">
          <Form.Item label="Street Address (Line 1)" name="home_street1">
            <Input />
          </Form.Item>
          <Form.Item label="Street Address (Line 2) *Optional" name="home_street2">
            <Input />
          </Form.Item>
          <Form.Item label="City" name="home_city">
            <Input />
          </Form.Item>
          <Form.Item label="State/Province" name="home_state">
            <Input disabled={homeStateDisabled} />
            <Checkbox onChange={() => setHomeStateDisabled(!homeStateDisabled)}>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Postal Zone/ZIP Code" name="home_postal">
            <Input disabled={homePostalDisabled} />
            <Checkbox onChange={() => setHomePostalDisabled(!homePostalDisabled)}>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Country/Region" name="home_country">
            <Select placeholder="- SELECT ONE -">
              {/* Add country options here */}
              <Option value="usa">USA</Option>
              <Option value="canada">Canada</Option>
              {/* Add more options as needed */}
            </Select>
          </Form.Item>
        </Form>
      </div>

      <div>
        <h2 style={{ textAlign: 'left' }}>Mailing Address</h2>
        <Form layout="vertical">
          <Form.Item label="Is your Mailing Address the same as your Home Address?">
            <Radio.Group name="mail_same" onChange={handleMailingAddressChange} value={sameAsHome ? 'yes' : 'no'}>
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>

          {!sameAsHome && (
            <>
              <Form.Item label="Street Address (Line 1)" name="mail_street1">
                <Input />
              </Form.Item>
              <Form.Item label="Street Address (Line 2) *Optional" name="mail_street2">
                <Input />
              </Form.Item>
              <Form.Item label="City" name="mail_city">
                <Input />
              </Form.Item>
              <Form.Item label="State/Province" name="mail_state">
                <Input disabled={mailStateDisabled} />
                <Checkbox onChange={() => setMailStateDisabled(!mailStateDisabled)}>Does Not Apply</Checkbox>
              </Form.Item>
              <Form.Item label="Postal Zone/ZIP Code" name="mail_postal">
                <Input disabled={mailPostalDisabled} />
                <Checkbox onChange={() => setMailPostalDisabled(!mailPostalDisabled)}>Does Not Apply</Checkbox>
              </Form.Item>
              <Form.Item label="Country/Region" name="mail_country">
                <Select placeholder="- SELECT ONE -">
                  {/* Add country options here */}
                  <Option value="usa">USA</Option>
                  <Option value="canada">Canada</Option>
                  {/* Add more options as needed */}
                </Select>
              </Form.Item>
            </>
          )}
        </Form>
      </div>

      <div>
        <h2 style={{ textAlign: 'left' }}>Phone</h2>
        <Form layout="vertical">
          <Form.Item label="Primary Phone Number" name="primary_phone">
            <Input type="tel" />
          </Form.Item>
          <Form.Item label="Secondary Phone Number" name="secondary_phone">
            <Input type="tel" disabled={secondaryPhoneDisabled} />
            <Checkbox onChange={() => setSecondaryPhoneDisabled(!secondaryPhoneDisabled)}>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Work Phone Number" name="work_phone">
            <Input type="tel" disabled={workPhoneDisabled} />
            <Checkbox onChange={() => setWorkPhoneDisabled(!workPhoneDisabled)}>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Have you used any other phone numbers in the last five years?">
            <Radio.Group name="other_phone" onChange={handleOtherPhonesChange} value={hasOtherPhones ? 'yes' : 'no'}>
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>

          {hasOtherPhones && (
            <>
              {additionalPhones.map((phone, index) => (
                <Form.Item key={index} label={`Additional Phone Number ${index + 1}`} name={`additional_phone_${index}`}>
                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(index, e)}
                    style={{ width: '80%', marginRight: 8 }}
                  />
                  <Button type="dashed" onClick={handleAddPhone} style={{ marginRight: 8 }}>
                    Add Another
                  </Button>
                  {additionalPhones.length > 1 && (
                    <Button type="dashed" onClick={() => handleRemovePhone(index)}>
                      Remove
                    </Button>
                  )}
                </Form.Item>
              ))}
            </>
          )}
        </Form>
      </div>

      <div>
        <h2 style={{ textAlign: 'left' }}>Email Address</h2>
        <Form layout="vertical">
          <Form.Item label="Email Address" name="email">
            <Input type="email" />
            <span>(e.g., emailaddress@example.com)</span>
          </Form.Item>
          <Form.Item label="Have you used any other email addresses in the last five years?">
            <Radio.Group name="other_email" onChange={handleOtherEmailsChange} value={hasOtherEmails ? 'yes' : 'no'}>
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>

          {hasOtherEmails && (
            <>
              {additionalEmails.map((email, index) => (
                <Form.Item key={index} label={`Additional Email Address ${index + 1}`} name={`additional_email_${index}`}>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(index, e)}
                    style={{ width: '80%', marginRight: 8 }}
                  />
                  <Button type="dashed" onClick={handleAddEmail} style={{ marginRight: 8 }}>
                    Add Another
                  </Button>
                  {additionalEmails.length > 1 && (
                    <Button type="dashed" onClick={() => handleRemoveEmail(index)}>
                      Remove
                    </Button>
                  )}
                </Form.Item>
              ))}
            </>
          )}
        </Form>
      </div>
    </div>
  );
};

export default AddressAndPhoneInformation;
