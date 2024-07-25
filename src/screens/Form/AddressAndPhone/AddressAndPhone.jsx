import React from 'react';
import { Form, Input, Checkbox, Radio, Select } from 'antd';

const { Option } = Select;

const AddressAndPhoneInformation = () => {
  return (
    <div>
      <h1 style={{ textAlign: 'left' }}>Address and Phone Information</h1>

      <div>
        <h2 style={{ textAlign: 'left' }}>Home Address</h2>
        <Form layout="vertical">
          <Form.Item label="Street Address (Line 1)" name="street1">
            <Input />
          </Form.Item>
          <Form.Item label="Street Address (Line 2) *Optional" name="street2">
            <Input />
          </Form.Item>
          <Form.Item label="City" name="city">
            <Input />
          </Form.Item>
          <Form.Item label="State/Province" name="state">
            <Input />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Postal Zone/ZIP Code" name="postal">
            <Input />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Country/Region" name="country">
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
            <Radio.Group name="mail_same">
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </div>

      <div>
        <h2 style={{ textAlign: 'left' }}>Phone</h2>
        <Form layout="vertical">
          <Form.Item label="Primary Phone Number" name="primary_phone">
            <Input type="tel" />
          </Form.Item>
          <Form.Item label="Secondary Phone Number" name="secondary_phone">
            <Input type="tel" />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Work Phone Number" name="work_phone">
            <Input type="tel" />
            <Checkbox>Does Not Apply</Checkbox>
          </Form.Item>
          <Form.Item label="Have you used any other phone numbers in the last five years?">
            <Radio.Group name="other_phone">
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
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
            <Radio.Group name="other_email">
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default AddressAndPhoneInformation;
