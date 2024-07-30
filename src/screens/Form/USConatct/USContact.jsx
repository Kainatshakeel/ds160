import React from 'react';
import { Form, Input, Button, Select, Checkbox } from 'antd';
import useContactForm from '../../../Hooks/useContact';

const { Option } = Select;

const USContactForm = () => {
  const [form] = Form.useForm();
  const {
    showAdditionalFields,
    handleRelationshipChange,
    disableSurname,
    setDisableSurname,
    disableGivenNames,
    setDisableGivenNames,
    disableOrganizationName,
    setDisableOrganizationName,
    disableEmailAddress,
    setDisableEmailAddress,
    onFormValuesChange,
  } = useContactForm(form);

  const onFinish = (values) => {
    console.log('Form Values:', values);
  };

  return (
    <div>
      <h2 style={{ color: 'black', textAlign: 'left' }}>U.S. Point of Contact Information</h2>
      <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
        onValuesChange={onFormValuesChange}
      >
        <Form.Item label="Surnames" name="surnames">
          <Input disabled={disableSurname} />
        </Form.Item>
        <Form.Item name="doNotKnowSurname" valuePropName="checked">
          <Checkbox onChange={(e) => setDisableSurname(e.target.checked)}>Do Not Know</Checkbox>
        </Form.Item>

        <Form.Item label="Given Names" name="givenNames">
          <Input disabled={disableGivenNames} />
        </Form.Item>
        <Form.Item name="doNotKnowGivenNames" valuePropName="checked">
          <Checkbox onChange={(e) => setDisableGivenNames(e.target.checked)}>Do Not Know</Checkbox>
        </Form.Item>

        <Form.Item label="Organization Name" name="organizationName">
          <Input disabled={disableOrganizationName} />
        </Form.Item>
        <Form.Item name="doNotKnowOrganizationName" valuePropName="checked">
          <Checkbox onChange={(e) => setDisableOrganizationName(e.target.checked)}>Do Not Know</Checkbox>
        </Form.Item>

        <Form.Item
          name="relationship"
          label="Relationship to You"
          rules={[{ required: true, message: 'Please select your relationship!' }]}
        >
          <Select placeholder="- SELECT ONE -" onChange={handleRelationshipChange}>
            <Option value="relative">RELATIVE</Option>
            <Option value="spouse">SPOUSE</Option>
            <Option value="friend">FRIEND</Option>
            <Option value="businessAssociate">BUSINESS ASSOCIATE</Option>
            <Option value="employer">EMPLOYER</Option>
            <Option value="schoolOfficial">SCHOOL OFFICIAL</Option>
            <Option value="other">OTHER</Option>
          </Select>
        </Form.Item>

        {showAdditionalFields && (
          <>
            <h3 style={{ color: 'black', textAlign: 'left' }}>Address and Phone Number of Point of Contact</h3>
            <Form.Item label="U.S. Street Address (Line 1)" name="streetAddress1">
              <Input />
            </Form.Item>
            <Form.Item label="U.S. Street Address (Line 2) *Optional" name="streetAddress2">
              <Input />
            </Form.Item>
            <Form.Item label="City" name="city">
              <Input />
            </Form.Item>
            <Form.Item label="State" name="state">
              <Select placeholder="- SELECT ONE -">
                <Option value="state1">State 1</Option>
                <Option value="state2">State 2</Option>
                <Option value="state3">State 3</Option>
               
              </Select>
            </Form.Item>
            <Form.Item label="ZIP Code (if known)" name="zipCode">
              <Input placeholder="e.g., 55555 or 55555-5555" />
            </Form.Item>
            <Form.Item label="Phone Number" name="phoneNumber">
              <Input placeholder="e.g., 5555555555" />
            </Form.Item>
            <Form.Item label="Email Address" name="email">
              <Input placeholder="e.g., emailaddress@example.com" disabled={disableEmailAddress} />
            </Form.Item>
            <Form.Item name="doesNotApplyEmail" valuePropName="checked">
              <Checkbox onChange={(e) => setDisableEmailAddress(e.target.checked)}>Does Not Apply</Checkbox>
            </Form.Item>
          </>
        )}
        
      </Form>
    </div>
  );
};

export default USContactForm;
