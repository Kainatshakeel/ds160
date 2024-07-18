import React from 'react';
import { Form, Input } from 'antd';
import { useTranslation } from 'react-i18next';
import "../Stepper.scss"

const TravelCompanions = ({ form }) => {
  const { t } = useTranslation();

  return (
    <>
      <Form.Item
        label={t('emergencyContactName')}
        name="emergencyContactName"
        rules={[{ required: true, message: `${t('emergencyContactName')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('emergencyContactPhone')}
        name="emergencyContactPhone"
        rules={[{ required: true, message: `${t('emergencyContactPhone')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('emergencyContactEmail')}
        name="emergencyContactEmail"
        rules={[{ required: true, message: `${t('emergencyContactEmail')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('emergencyContactRelationship')}
        name="emergencyContactRelationship"
        rules={[{ required: true, message: `${t('emergencyContactRelationship')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('healthInsuranceProvider')}
        name="healthInsuranceProvider"
        rules={[{ required: true, message: `${t('healthInsuranceProvider')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('healthInsuranceNumber')}
        name="healthInsuranceNumber"
        rules={[{ required: true, message: `${t('healthInsuranceNumber')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('knownAllergies')}
        name="knownAllergies"
        rules={[{ required: true, message: `${t('knownAllergies')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('currentMedications')}
        name="currentMedications"
        rules={[{ required: true, message: `${t('currentMedications')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={t('additionalNotes')}
        name="additionalNotes"
        rules={[{ required: true, message: `${t('additionalNotes')} ${t('is required')}` }]}
      >
        <Input />
      </Form.Item>
    </>
  );
};

export default TravelCompanions;
