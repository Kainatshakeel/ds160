import React, { useState } from 'react';
import { Steps, Button, Form, Input, Select, DatePicker } from 'antd';
import jsPDF from 'jspdf';
import './Stepper.scss';
import { useTranslation } from 'react-i18next';

const { Step } = Steps;
const { Option } = Select;

const CustomForm = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({});
  const { t } = useTranslation();

  const steps = [
    {
      title: t('personnelInformation1'),
      content: (
        <>
          <div className="form-row">
            <Form.Item
              label={t('firstName')}
              name="firstName"
              rules={[{ required: true, message: t('firstName') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label={t('lastName')}
              name="lastName"
              rules={[{ required: true, message: t('lastName') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label={t('email')}
              name="email"
              rules={[{ required: true, message: t('email') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label={t('phoneNumber')}
              name="phoneNumber"
              rules={[{ required: true, message: t('phoneNumber') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            label={t('address')}
            name="address"
            rules={[{ required: true, message: t('address') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('city')}
            name="city"
            rules={[{ required: true, message: t('city') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <div className="form-row">
            <Form.Item
              label={t('stateProvince')}
              name="stateProvince"
              rules={[{ required: true, message: t('stateProvince') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label={t('zipPostalCode')}
              name="zipPostalCode"
              rules={[{ required: true, message: t('zipPostalCode') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            label={t('country')}
            name="country"
            rules={[{ required: true, message: t('country') + ' ' + t('is required') }]}
          >
            <Select placeholder={t('selectCountry')}>
              <Option value="usa">{t('United States')}</Option>
              <Option value="canada">{t('Canada')}</Option>
              <Option value="uk">{t('United Kingdom')}</Option>
              <Option value="australia">{t('Australia')}</Option>
              {/* Add more options as needed */}
            </Select>
          </Form.Item>
        </>
      ),
    },
    {
      title: t('personnelInformation2'),
      content: (
        <>
          <div className="form-row">
            <Form.Item
              label={t('dob')}
              name="dob"
              rules={[{ required: true, message: t('dob') + ' ' + t('is required') }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              label={t('gender')}
              name="gender"
              rules={[{ required: true, message: t('gender') + ' ' + t('is required') }]}
            >
              <Select placeholder={t('selectGender')}>
                <Option value="male">{t('male')}</Option>
                <Option value="female">{t('female')}</Option>
                <Option value="other">{t('other')}</Option>
              </Select>
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label={t('nationality')}
              name="nationality"
              rules={[{ required: true, message: t('nationality') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label={t('passportNumber')}
              name="passportNumber"
              rules={[{ required: true, message: t('passportNumber') + ' ' + t('is required') }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="form-row">
            <Form.Item
              label={t('issueDate')}
              name="issueDate"
              rules={[{ required: true, message: t('issueDate') + ' ' + t('is required') }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              label={t('expiryDate')}
              name="expiryDate"
              rules={[{ required: true, message: t('expiryDate') + ' ' + t('is required') }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </div>
          <Form.Item
            label={t('placeOfIssue')}
            name="placeOfIssue"
            rules={[{ required: true, message: t('placeOfIssue') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('occupation')}
            name="occupation"
            rules={[{ required: true, message: t('occupation') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('companyName')}
            name="companyName"
            rules={[{ required: true, message: t('companyName') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
        </>
      ),
    },
    {
      title: t('completed'),
      content: (
        <>
          <Form.Item
            label={t('emergencyContactName')}
            name="emergencyContactName"
            rules={[{ required: true, message: t('emergencyContactName') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('emergencyContactPhone')}
            name="emergencyContactPhone"
            rules={[{ required: true, message: t('emergencyContactPhone') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('emergencyContactEmail')}
            name="emergencyContactEmail"
            rules={[{ required: true, message: t('emergencyContactEmail') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('emergencyContactRelationship')}
            name="emergencyContactRelationship"
            rules={[{ required: true, message: t('emergencyContactRelationship') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('healthInsuranceProvider')}
            name="healthInsuranceProvider"
            rules={[{ required: true, message: t('healthInsuranceProvider') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('healthInsuranceNumber')}
            name="healthInsuranceNumber"
            rules={[{ required: true, message: t('healthInsuranceNumber') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('knownAllergies')}
            name="knownAllergies"
            rules={[{ required: true, message: t('knownAllergies') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('currentMedications')}
            name="currentMedications"
            rules={[{ required: true, message: t('currentMedications') + ' ' + t('is required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label={t('additionalNotes')}
            name="additionalNotes"
            rules={[{ required: true, message: t('additionalNotes') + ' ' + t('is required') }]}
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
    doc.text(t('formData'), 10, 10);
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
                {t('previous')}
              </Button>
            )}
            {current < steps.length - 1 && (
              <Button type="primary" onClick={next}>
                {t('next')}
              </Button>
            )}
            {current === steps.length - 1 && (
              <Button type="primary" htmlType="submit">
                {t('submit')}
              </Button>
            )}
          </div>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CustomForm;
