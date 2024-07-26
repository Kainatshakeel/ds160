import React from 'react';
import { Form, Input, Select, Checkbox, DatePicker, Typography, Radio, Button } from 'antd';
import moment from 'moment';
import usePassportForm from '../../../Hooks/usePassportForm';

const { Option } = Select;
const { Title } = Typography;
const { TextArea } = Input;

const PassportInformationForm = () => {
  const [form] = Form.useForm();
  const {
    passportType, setPassportType,
    passportNumber, setPassportNumber,
    isDoesNotApply, setIsDoesNotApply,
    country, setCountry,
    city, setCity,
    state, setState,
    region, setRegion,
    issuanceDate, setIssuanceDate,
    expirationDate, setExpirationDate,
    noExpiration, setNoExpiration,
    lostPassport, handleLostPassportChange,
    lostPassportDetails, handleLostPassportDetailsChange,
    addLostPassportDetail, removeLostPassportDetail
  } = usePassportForm(form);

  const handleDateChange = (setter) => (date) => {
    if (date && date.isValid()) {
      setter(moment(date));
    } else {
      setter(null);
    }
  };

  const handleCheckboxChange = (setter, fieldSetter) => (e) => {
    const checked = e.target.checked;
    setter(checked);
    if (checked) {
      fieldSetter('');
    }
  };

  return (
    <Form layout="vertical" form={form}>
      <Form.Item label="Passport/Travel Document Type">
        <Select 
          placeholder="-SELECT ONE-" 
          value={passportType} 
          onChange={setPassportType}
        >
          <Option value="passport">Passport</Option>
          <Option value="travelDocument">Travel Document</Option>
        </Select>
      </Form.Item>

      <Form.Item label="Passport/Travel Document Number">
        <Input 
          value={passportNumber} 
          onChange={e => setPassportNumber(e.target.value)}
        />
      </Form.Item>

      <Form.Item>
        <Checkbox checked={isDoesNotApply} onChange={e => setIsDoesNotApply(e.target.checked)}>Does Not Apply</Checkbox>
      </Form.Item>

      <Form.Item label="Country/Authority that Issued Passport/Travel Document">
        <Select 
          value={country} 
          onChange={setCountry}
        >
          <Option value="PAKISTAN">Pakistan</Option>
          <Option value="OTHER">Other</Option>
        </Select>
      </Form.Item>

      <Form.Item label="Where was the Passport/Travel Document Issued?">
        <Title level={5} style={{ marginTop: '20px' }}>City</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Input 
            value={city} 
            onChange={e => setCity(e.target.value)}
          />
        </Form.Item>
        <Title level={5} style={{ marginTop: '20px' }}>State/Province *If shown on passport</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Input 
            value={state} 
            onChange={e => setState(e.target.value)}
          />
        </Form.Item>
        <Title level={5} style={{ marginTop: '20px' }}>Country/Region</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Select 
            value={region} 
            onChange={setRegion}
          >
            <Option value="PAKISTAN">Pakistan</Option>
            <Option value="OTHER">Other</Option>
          </Select>
        </Form.Item>
      </Form.Item>

      <Form.Item label="Issuance Date">
        <DatePicker
          format="DD-MMM-YYYY"
          value={issuanceDate ? moment(issuanceDate) : null}
          onChange={handleDateChange(setIssuanceDate)}
        />
      </Form.Item>

      <Form.Item label="Expiration Date">
        <DatePicker
          format="DD-MMM-YYYY"
          value={expirationDate ? moment(expirationDate) : null}
          onChange={handleDateChange(setExpirationDate)}
          disabled={noExpiration}
        />
        <Checkbox style={{ marginTop: '10px' }} checked={noExpiration} onChange={e => handleCheckboxChange(setNoExpiration, setExpirationDate)}>No Expiration</Checkbox>
      </Form.Item>

      <Title level={4} style={{ marginTop: '40px' }}>Q: Have you ever lost a passport or had one stolen?</Title>
      <Form.Item>
        <Radio.Group onChange={handleLostPassportChange} value={lostPassport}>
          <Radio value="yes">Yes</Radio>
          <Radio value="no">No</Radio>
        </Radio.Group>
      </Form.Item>

      {lostPassport === 'yes' && lostPassportDetails.map(detail => (
        <div key={detail.id}>
          <Title level={5} style={{ marginTop: '20px' }}>Provide the following information:</Title>
          <Form.Item label="Passport/Travel Document Number">
            <Input 
              value={detail.number} 
              onChange={e => handleLostPassportDetailsChange(detail.id, 'number', e.target.value)} 
              disabled={detail.doNotKnow}
            />
            <Checkbox 
              style={{ marginTop: '10px' }} 
              checked={detail.doNotKnow} 
              onChange={e => handleLostPassportDetailsChange(detail.id, 'doNotKnow', e.target.checked)}
            >
              Do Not Know
            </Checkbox>
          </Form.Item>

          <Form.Item label="Country/Authority that Issued Passport/Travel Document">
            <Select 
              value={detail.country} 
              onChange={value => handleLostPassportDetailsChange(detail.id, 'country', value)} 
              disabled={detail.doNotKnow}
            >
              <Option value="PAKISTAN">Pakistan</Option>
              <Option value="OTHER">Other</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Explain">
            <TextArea 
              rows={4} 
              value={detail.explanation} 
              onChange={e => handleLostPassportDetailsChange(detail.id, 'explanation', e.target.value)} 
              disabled={detail.doNotKnow}
            />
          </Form.Item>

          <Form.Item>
            <Button type="link" onClick={() => addLostPassportDetail()}>+ Add Another</Button>
            {lostPassportDetails.length > 1 && (
              <Button type="link" onClick={() => removeLostPassportDetail(detail.id)}>- Remove</Button>
            )}
          </Form.Item>
        </div>
      ))}
    </Form>
  );
};

export default PassportInformationForm;
