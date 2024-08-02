import React from 'react';
import { Form, Input, Select, DatePicker, Checkbox } from 'antd';

const { Option } = Select;

const AddressAndPhoneInformation = ({ radioState }) => {
  return (
    <div>
      <h1 style={{ textAlign: 'left' }}>Address and Phone Information</h1>

      {radioState.driversLicense === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Driver’s License Information</h2>
          <Form layout="vertical">
            <Form.Item label="Driver's License Number">
              <Input placeholder="Driver's License Number" />
              <Checkbox>Do Not Know</Checkbox>
            </Form.Item>
            <Form.Item label="State of Driver's License">
              <Select placeholder="-SELECT ONE-">
                <Option value="california">California</Option>
                <Option value="texas">Texas</Option>
              </Select>
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.issuedUSVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>U.S. Visa Information</h2>
          <Form layout="vertical">
            <Form.Item label="Date Last Visa Was Issued" required>
              <DatePicker placeholder="Select Date" format="YYYY-MM-DD" />
            </Form.Item>
            <Form.Item label="Visa Number">
              <Input placeholder="Visa Number" />
              <Checkbox>Do Not Know</Checkbox>
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.lostVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Lost U.S. Visa Information</h2>
          <Form layout="vertical">
            <Form.Item label="Enter year visa was lost or stolen:">
              <Input placeholder="Year" />
            </Form.Item>
            <Form.Item label="Explain">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.revokedVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Revoked U.S. Visa Information</h2>
          <Form layout="vertical">
            <Form.Item label="Explain">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.refusedVisa === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Refused U.S. Visa Information</h2>
          <Form layout="vertical">
            <Form.Item label="Explain">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.permanentResident === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Permanent Resident Information</h2>
          <Form layout="vertical">
            <Form.Item label="Explain">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </Form>
        </div>
      )}

      {radioState.immigrantPetition === "yes" && (
        <div>
          <h2 style={{ textAlign: 'left' }}>Immigrant Petition Information</h2>
          <Form layout="vertical">
            <Form.Item label="Explain">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </Form>
        </div>
      )}
    </div>
  );
};

export default AddressAndPhoneInformation;
