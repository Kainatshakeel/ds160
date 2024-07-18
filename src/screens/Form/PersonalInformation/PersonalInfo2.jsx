import React from 'react';
import { Form, Input, Select, DatePicker } from 'antd';
import { useTranslation } from 'react-i18next';
import "../Stepper.scss"

const { Option } = Select;

const PersonalInfo2 = ({ form }) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="form-row">
        <Form.Item
          label={t('dob')}
          name="dob"
          rules={[{ required: true, message: `${t('dob')} ${t('is required')}` }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label={t('gender')}
          name="gender"
          rules={[{ required: true, message: `${t('gender')} ${t('is required')}` }]}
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
          rules={[{ required: true, message: `${t('nationality')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('passportNumber')}
          name="passportNumber"
          rules={[{ required: true, message: `${t('passportNumber')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          label={t('issueDate')}
          name="issueDate"
          rules={[{ required: true, message: `${t('issueDate')} ${t('is required')}` }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label={t('expiryDate')}
          name="expiryDate"
          rules={[{ required: true, message: `${t('expiryDate')} ${t('is required')}` }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
      </div>
      <Form.Item
        label={t('placeOfIssue')}
        name="placeOfIssue"
        rules={[{ required: true, message: `${t('placeOfIssue')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('occupation')}
        name="occupation"
        rules={[{ required: true, message: `${t('occupation')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('companyName')}
        name="companyName"
        rules={[{ required: true, message: `${t('companyName')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
    </>
  );
};

export default PersonalInfo2;
