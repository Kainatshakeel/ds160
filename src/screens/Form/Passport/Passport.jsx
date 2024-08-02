import React from 'react';
import { Form, Input, Select, Checkbox, DatePicker, Typography } from 'antd';
import moment from 'moment';

const { Option } = Select;
const { Title } = Typography;

const PassportInformationForm = ({ inputData }) => {
  const [form] = Form.useForm();

  return (
    <Form layout="vertical" form={form}>
      <Form.Item label="Passport/Travel Document Type">
        <Select placeholder="-SELECT ONE-" defaultValue="">
          <Option value="passport">Passport</Option>
          <Option value="travelDocument">Travel Document</Option>
        </Select>
      </Form.Item>
      <Form.Item label="Passport/Travel Document Number">
        <Input disabled={false} />
        <Checkbox>Does Not Apply</Checkbox>
      </Form.Item>
      <Form.Item label="Country/Authority that Issued Passport/Travel Document">
        <Select defaultValue="">
          <Option value="PAKISTAN">Pakistan</Option>
          <Option value="OTHER">Other</Option>
        </Select>
      </Form.Item>
      <Form.Item label="Where was the Passport/Travel Document Issued?">
        <Title level={5} style={{ marginTop: '20px' }}>City</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Input />
        </Form.Item>
        <Title level={5} style={{ marginTop: '20px' }}>State/Province *If shown on passport</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Input />
        </Form.Item>
        <Title level={5} style={{ marginTop: '20px' }}>Country/Region</Title>
        <Form.Item style={{ marginBottom: 0 }}>
          <Select defaultValue="">
            <Option value="PAKISTAN">Pakistan</Option>
            <Option value="OTHER">Other</Option>
          </Select>
        </Form.Item>
      </Form.Item>
      <Form.Item label="Issuance Date">
        <DatePicker format="DD-MMM-YYYY" />
      </Form.Item>
      <Form.Item label="Expiration Date">
        <DatePicker format="DD-MMM-YYYY" disabled={false} />
        <Checkbox style={{ marginTop: '10px' }}>No Expiration</Checkbox>
      </Form.Item>
      
      <div>
        <h2 style={{ textAlign: 'left' }}>Address and Phone Information</h2>
        <Form layout="vertical">
          <Form.Item label="Street Address (Line 1)">
            <Input value={inputData.home_street1} />
          </Form.Item>
          <Form.Item label="Street Address (Line 2) *Optional">
            <Input value={inputData.home_street2} />
          </Form.Item>
          <Form.Item label="City">
            <Input value={inputData.home_city} />
          </Form.Item>
          <Form.Item label="State/Province">
            <Input value={inputData.home_state} />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Postal Zone/ZIP Code">
            <Input value={inputData.home_postal} />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Country/Region">
            <Select placeholder="-SELECT ONE-" value={inputData.home_country}>
              <Option value="usa">USA</Option>
              <Option value="canada">Canada</Option>
            </Select>
          </Form.Item>
        </Form>

        <h2 style={{ textAlign: 'left' }}>Mailing Address</h2>
        <Form layout="vertical">
          {inputData.mail_same === "no" && (
            <>
              <Form.Item label="Street Address (Line 1)">
                <Input value={inputData.mail_street1} />
              </Form.Item>
              <Form.Item label="Street Address (Line 2) *Optional">
                <Input value={inputData.mail_street2} />
              </Form.Item>
              <Form.Item label="City">
                <Input value={inputData.mail_city} />
              </Form.Item>
              <Form.Item label="State/Province">
                <Input value={inputData.mail_state} />
                <Checkbox>Does Not Apply</Checkbox>
              </Form.Item>
              <Form.Item label="Postal Zone/ZIP Code">
                <Input value={inputData.mail_postal} />
                <Checkbox>Does Not Apply</Checkbox>
              </Form.Item>
              <Form.Item label="Country/Region">
                <Select placeholder="-SELECT ONE-" value={inputData.mail_country}>
                  <Option value="usa">USA</Option>
                  <Option value="canada">Canada</Option>
                </Select>
              </Form.Item>
            </>
          )}
        </Form>

        <h2 style={{ textAlign: 'left' }}>Phone</h2>
        <Form layout="vertical">
          <Form.Item label="Primary Phone Number">
            <Input value={inputData.primary_phone} />
          </Form.Item>
          <Form.Item label="Secondary Phone Number">
            <Input value={inputData.secondary_phone} />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Work Phone Number">
            <Input value={inputData.work_phone} />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
        </Form>

        <h2 style={{ textAlign: 'left' }}>Email Address</h2>
        <Form layout="vertical">
          <Form.Item label="Email Address">
            <Input value={inputData.email} />
          </Form.Item>
        </Form>
      </div>
    </Form>
  );
};

export default PassportInformationForm;
