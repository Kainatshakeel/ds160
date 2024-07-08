import React, { useState } from 'react';
import { Steps, Button, Form, Input, Select, DatePicker } from 'antd';
import jsPDF from 'jspdf';
import './Stepper.scss';

const { Step } = Steps;
const { Option } = Select;

const CustomForm = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({});

  const steps = [
    {
      title: 'Personnel Information 1',
      content: (
        <>
          <div className="form-row">
            <Form.Item
              label="First Name"
              name="firstName"
              rules={[{ required: true, message: 'First name is required' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Last Name"
              name="lastName"
              rules={[{ required: true, message: 'Last name is required' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Email is required' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Phone Number"
              name="phoneNumber"
              rules={[{ required: true, message: 'Phone number is required' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            label="Address"
            name="address"
            rules={[{ required: true, message: 'Address is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="City"
            name="city"
            rules={[{ required: true, message: 'City is required' }]}
          >
            <Input />
          </Form.Item>
          <div className="form-row">
            <Form.Item
              label="State/Province"
              name="stateProvince"
              rules={[{ required: true, message: 'State/Province is required' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Zip/Postal Code"
              name="zipPostalCode"
              rules={[{ required: true, message: 'Zip/Postal code is required' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            label="Country"
            name="country"
            rules={[{ required: true, message: 'Country is required' }]}
          >
            <Select placeholder="Select your country">
              <Option value="usa">United States</Option>
              <Option value="canada">Canada</Option>
              <Option value="uk">United Kingdom</Option>
              <Option value="australia">Australia</Option>
              {/* Add more options as needed */}
            </Select>
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Personnel Information 2',
      content: (
        <>
          <div className="form-row">
            <Form.Item
              label="Date of Birth"
              name="dob"
              rules={[{ required: true, message: 'Date of Birth is required' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true, message: 'Gender is required' }]}
            >
              <Select placeholder="Select your gender">
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="other">Other</Option>
              </Select>
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label="Nationality"
              name="nationality"
              rules={[{ required: true, message: 'Nationality is required' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Passport Number"
              name="passportNumber"
              rules={[{ required: true, message: 'Passport number is required' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label="Issue Date"
              name="issueDate"
              rules={[{ required: true, message: 'Issue date is required' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              label="Expiry Date"
              name="expiryDate"
              rules={[{ required: true, message: 'Expiry date is required' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </div>
          <Form.Item
            label="Place of Issue"
            name="placeOfIssue"
            rules={[{ required: true, message: 'Place of issue is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Occupation"
            name="occupation"
            rules={[{ required: true, message: 'Occupation is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Company Name"
            name="companyName"
            rules={[{ required: true, message: 'Company name is required' }]}
          >
            <Input />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Completed',
      content: (
        <>
          <Form.Item
            label="Emergency Contact Name"
            name="emergencyContactName"
            rules={[{ required: true, message: 'Emergency contact name is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Emergency Contact Phone"
            name="emergencyContactPhone"
            rules={[{ required: true, message: 'Emergency contact phone is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Emergency Contact Email"
            name="emergencyContactEmail"
            rules={[{ required: true, message: 'Emergency contact email is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Relationship with Emergency Contact"
            name="emergencyContactRelationship"
            rules={[{ required: true, message: 'This field is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Health Insurance Provider"
            name="healthInsuranceProvider"
            rules={[{ required: true, message: 'Health insurance provider is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Health Insurance Number"
            name="healthInsuranceNumber"
            rules={[{ required: true, message: 'Health insurance number is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Known Allergies"
            name="knownAllergies"
            rules={[{ required: true, message: 'This field is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Current Medications"
            name="currentMedications"
            rules={[{ required: true, message: 'This field is required' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Additional Notes"
            name="additionalNotes"
            rules={[{ required: true, message: 'This field is required' }]}
          >
            <Input />
          </Form.Item>
        </>
      ),
    },
  ];

  const next = () => {
    form.validateFields().then((values) => {
      setFormData({ ...formData, ...values });
      setCurrent(current + 1);
    });
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = (values) => {
    const finalData = { ...formData, ...values };
    setFormData(finalData);
    const doc = new jsPDF();
    doc.text('Form Data', 10, 10);
    doc.text(JSON.stringify(finalData, null, 2), 10, 20);
    doc.save('form-data.pdf');
  };

  return (
    <div className="form-container">
      <Steps current={current}>
        {steps.map((item) => (
          <Step key={item.title} title={item.title} />
        ))}
      </Steps>
      <Form form={form} layout="vertical" onFinish={onFinish} initialValues={formData}>
        {steps[current].content}
        <Form.Item className="form-buttons">
          <div className="buttons-container">
            {current > 0 && (
              <Button style={{ marginRight: 8, background: "none", color:"#000000E0", border:"1px solid #f0f2f5" }} onClick={prev}>
                Previous
              </Button>
            )}
            {current < steps.length - 1 && (
              <Button type="primary" onClick={next}>
                Next
              </Button>
            )}
            {current === steps.length - 1 && (
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            )}
          </div>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CustomForm;
