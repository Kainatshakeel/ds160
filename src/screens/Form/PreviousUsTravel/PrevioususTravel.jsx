import React, { useState } from "react";
import { Button, Form, Radio, DatePicker, Input, Checkbox, Select } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import useUSTravelInfo from "../../../Hooks/useUSTravelInfo";
import { states, lengthOfStayOptions } from "../../../assets/StaticData";
import "../Stepper.scss";

const { Option } = Select;

const PreviousUSTravel = ({ setRadioState, radioState }) => {
  const [lostVisaDetails, setLostVisaDetails] = useState(false);
  const [revokedVisaDetails, setRevokedVisaDetails] = useState(false);
  const [refusedVisaDetails, setRefusedVisaDetails] = useState(false);
  const [permanentResidentDetails, setPermanentResidentDetails] = useState(false);
  const [immigrantPetitionDetails, setImmigrantPetitionDetails] = useState(false);

  const {
    showTravelInfo,
    driversLicenseDetails,
    showVisaInfo,
    handleRadioChange,
    handleDriversLicenseChange,
    handleVisaChange,
    visits,
    addVisit,
    removeVisit,
    handleVisitChange,
  } = useUSTravelInfo();

  const handleLostVisaChange = (e) => {
    setLostVisaDetails(e.target.value === "yes");
    setRadioState((prevState) => ({ ...prevState, lostVisa: e.target.value }));
  };

  const handleRevokedVisaChange = (e) => {
    setRevokedVisaDetails(e.target.value === "yes");
    setRadioState((prevState) => ({ ...prevState, revokedVisa: e.target.value }));
  };

  const handleRefusedVisaChange = (e) => {
    setRefusedVisaDetails(e.target.value === "yes");
    setRadioState((prevState) => ({ ...prevState, refusedVisa: e.target.value }));
  };

  const handlePermanentResidentChange = (e) => {
    setPermanentResidentDetails(e.target.value === "yes");
    setRadioState((prevState) => ({ ...prevState, permanentResident: e.target.value }));
  };

  const handleImmigrantPetitionChange = (e) => {
    setImmigrantPetitionDetails(e.target.value === "yes");
    setRadioState((prevState) => ({ ...prevState, immigrantPetition: e.target.value }));
  };

  return (
    <>
      <h1 className="center-heading">Previous U.S. Travel Information</h1>
      <div className="us-travel-previous-us-travel">
        <div className="us-travel-question">
          <p>Q: Have you ever been in the U.S.?</p>
          <div className="us-travel-answer">
            <Form.Item name="been_in_us" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, beenInUS: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Do you or did you ever hold a U.S. Driver’s License?</p>
          <div className="us-travel-answer">
            <Form.Item name="drivers_license" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, driversLicense: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Have you ever been issued a U.S. Visa?</p>
          <div className="us-travel-answer">
            <Form.Item name="issued_us_visa" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, issuedUSVisa: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Has your U.S. Visa ever been lost or stolen?</p>
          <div className="us-travel-answer">
            <Form.Item name="visa_lost_stolen" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleLostVisaChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Has your U.S. Visa ever been cancelled or revoked?</p>
          <div className="us-travel-answer">
            <Form.Item name="visa_cancelled_revoked" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleRevokedVisaChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?</p>
          <div className="us-travel-answer">
            <Form.Item name="refused_us_visa" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleRefusedVisaChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Are you or have you ever been a U.S. legal permanent resident?</p>
          <div className="us-travel-answer">
            <Form.Item name="us_permanent_resident" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handlePermanentResidentChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p>Q: Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?</p>
          <div className="us-travel-answer">
            <Form.Item name="immigrant_petition" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleImmigrantPetitionChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>
      </div>
    </>
  );
};

export default PreviousUSTravel;
