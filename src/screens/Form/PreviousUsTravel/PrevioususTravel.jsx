import React, { useState } from "react";
import { Button, Form, Input, Radio, Select, Checkbox, DatePicker } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "./PreviousUSTravel.scss";
import useUSTravelInfo from "../../../Hooks/useUSTravelInfo"; // Adjust the path as needed
import { states, lengthOfStayOptions } from "../../../assets/StaticData"; // Import necessary static data

const { Option } = Select;

const PreviousUSTravel = () => {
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
  };

  const handleRevokedVisaChange = (e) => {
    setRevokedVisaDetails(e.target.value === "yes");
  };

  const handleRefusedVisaChange = (e) => {
    setRefusedVisaDetails(e.target.value === "yes");
  };

  const handlePermanentResidentChange = (e) => {
    setPermanentResidentDetails(e.target.value === "yes");
  };

  const handleImmigrantPetitionChange = (e) => {
    setImmigrantPetitionDetails(e.target.value === "yes");
  };

  return (
    <>
      <h1 className="center-heading">Previous U.S. Travel Information</h1>
      <div className="us-travel-previous-us-travel">
        <div className="us-travel-question">
          <p>Q: Have you ever been in the U.S.?</p>
          <div className="us-travel-answer">
            <Form.Item name="been_in_us" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleRadioChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        {showTravelInfo && (
          <div className="us-travel-highlighted-section">
            <div className="us-travel-travel-info">
              {/* <p>Provide information on your last five U.S. visits:</p> */}
              {visits.map((visit) => (
                <div key={visit.id} className="us-travel-visit-info">
                  <Form.Item label="Date Arrived" required>
                    <DatePicker
                      placeholder="Select Date"
                      value={visit.date}
                      onChange={(date) => handleVisitChange(visit.id, 'date', date)}
                      format="YYYY-MM-DD"
                    />
                  </Form.Item>
                  <Form.Item label="Length of Stay" required>
                    <div className="us-travel-length-of-stay">
                      <Input
                        placeholder="Length of Stay"
                        value={visit.stay}
                        onChange={(e) => handleVisitChange(visit.id, 'stay', e.target.value)}
                      />
                      <Select
                        placeholder="-SELECT ONE-"
                        value={visit.stayUnit}
                        onChange={(value) => handleVisitChange(visit.id, 'stayUnit', value)}
                        dropdownAlign={{ offset: [0, 4] }}
                      >
                        {lengthOfStayOptions.map((option, index) => (
                          <Option key={index} value={option}>{option}</Option>
                        ))}
                      </Select>
                    </div>
                  </Form.Item>
                  <div className="us-travel-visit-buttons">
                    <Button type="dashed" icon={<PlusOutlined />} onClick={addVisit}>
                      Add Another
                    </Button>
                    {visits.length > 1 && (
                      <Button type="dashed" icon={<MinusOutlined />} onClick={() => removeVisit(visit.id)}>
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="us-travel-question">
              <p>Q: Do you or did you ever hold a U.S. Driver’s License?</p>
              <div className="us-travel-answer">
                <Form.Item name="drivers_license" rules={[{ required: true, message: "Please select an option" }]}>
                  <Radio.Group onChange={handleDriversLicenseChange}>
                    <Radio value="yes">Yes</Radio>
                    <Radio value="no">No</Radio>
                  </Radio.Group>
                </Form.Item>
              </div>
            </div>

            {driversLicenseDetails && (
              <div className="us-travel-drivers-license-info">
                <p>Provide the following information:</p>
                <Form.Item label="Driver's License Number">
                  <Input placeholder="Driver's License Number" />
                  <Checkbox>Do Not Know</Checkbox>
                </Form.Item>
                <Form.Item label="State of Driver's License" className="us-travel-center-select">
                  <Select placeholder="-SELECT ONE-" dropdownAlign={{ offset: [0, 4] }}>
                    {states.map((state) => (
                      <Option key={state} value={state}>{state}</Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            )}
          </div>
        )}

        <div className="us-travel-question">
          <p>Q: Have you ever been issued a U.S. Visa?</p>
          <div className="us-travel-answer">
            <Form.Item name="issued_us_visa" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleVisaChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        {showVisaInfo && (
          <div className="us-travel-visa-info">
            <p>Provide the following information about your U.S. Visa:</p>
            <Form.Item label="Date Last Visa Was Issued" required>
              <DatePicker
                placeholder="Select Date"
                format="YYYY-MM-DD"
                dropdownAlign={{ offset: [0, 4] }}
              />
            </Form.Item>
            <Form.Item label="Visa Number">
              <Input placeholder="Visa Number" />
              <Checkbox>Do Not Know</Checkbox>
            </Form.Item>
            <div className="us-travel-additional-visa-questions">
              <div className="us-travel-question">
                <p>Q: Are you applying for the same type of visa?</p>
                <div className="us-travel-answer">
                  <Form.Item name="same_visa_type" rules={[{ required: true, message: "Please select an option" }]}>
                    <Radio.Group>
                      <Radio value="yes">Yes</Radio>
                      <Radio value="no">No</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              </div>
              <div className="us-travel-question">
                <p>Q: Are you applying in the same country or location where the visa above was issued, and is this country or location your place of principal of residence?</p>
                <div className="us-travel-answer">
                  <Form.Item name="same_country" rules={[{ required: true, message: "Please select an option" }]}>
                    <Radio.Group>
                      <Radio value="yes">Yes</Radio>
                      <Radio value="no">No</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              </div>
              <div className="us-travel-question">
                <p>Q: Have you been ten-printed?</p>
                <div className="us-travel-answer">
                  <Form.Item name="ten_printed" rules={[{ required: true, message: "Please select an option" }]}>
                    <Radio.Group>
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
                  {lostVisaDetails && (
                    <>
                      <Form.Item label="Enter year visa was lost or stolen:">
                        <Input placeholder="Year" />
                      </Form.Item>
                      <Form.Item label="Explain" className="us-travel-explain-input">
                        <Input.TextArea placeholder="Explain" />
                      </Form.Item>
                    </>
                  )}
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
                  {revokedVisaDetails && (
                    <>
                      <Form.Item label="Explain" className="us-travel-explain-input">
                        <Input.TextArea placeholder="Explain" />
                      </Form.Item>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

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

        {refusedVisaDetails && (
          <div className="us-travel-highlighted-section">
            <Form.Item label="Explain" className="us-travel-explain-input">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </div>
        )}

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

        {permanentResidentDetails && (
          <div className="us-travel-highlighted-section">
            <Form.Item label="Explain" className="us-travel-explain-input">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </div>
        )}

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

        {immigrantPetitionDetails && (
          <div className="us-travel-highlighted-section">
            <Form.Item label="Explain" className="us-travel-explain-input">
              <Input.TextArea placeholder="Explain" />
            </Form.Item>
          </div>
        )}
      </div>
    </>
  );
};

export default PreviousUSTravel;
