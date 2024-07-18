import React from 'react';
import { Form, Input, Select } from 'antd';
import { useTranslation } from 'react-i18next';
import "../Stepper.scss"

const { Option } = Select;

const PersonalInfo = ({ form }) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="form-row">
        <Form.Item
          label={t('firstName')}
          name="firstName"
          rules={[{ required: true, message: `${t('firstName')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('lastName')}
          name="lastName"
          rules={[{ required: true, message: `${t('lastName')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
      </div>
      <div className="form-row">
        <Form.Item
          label={t('email')}
          name="email"
          rules={[{ required: true, message: `${t('email')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('phoneNumber')}
          name="phoneNumber"
          rules={[{ required: true, message: `${t('phoneNumber')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
      </div>
      <Form.Item
        label={t('address')}
        name="address"
        rules={[{ required: true, message: `${t('address')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('city')}
        name="city"
        rules={[{ required: true, message: `${t('city')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <div className="form-row">
        <Form.Item
          label={t('stateProvince')}
          name="stateProvince"
          rules={[{ required: true, message: `${t('stateProvince')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('zipPostalCode')}
          name="zipPostalCode"
          rules={[{ required: true, message: `${t('zipPostalCode')} ${t('is required')}` }]}
        >
          <Input />
        </Form.Item>
      </div>
      <Form.Item
        label={t('country')}
        name="country"
        rules={[{ required: true, message: `${t('country')} ${t('is required')}` }]}
      >
        <Select placeholder={t('selectCountry')}>
          <Option value="usa">{t('United States')}</Option>
          <Option value="canada">{t('Canada')}</Option>
          <Option value="uk">{t('United Kingdom')}</Option>
          <Option value="australia">{t('Australia')}</Option>
        </Select>
      </Form.Item>
    </>
  );
};

export default PersonalInfo;
