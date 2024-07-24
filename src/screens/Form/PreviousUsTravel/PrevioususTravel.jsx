import React from "react";
import { Button, Form, Input, Radio, Select, Checkbox } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import "./PreviousUSTravel.scss";
import useUSTravelInfo from "../../../Hooks/useUSTravelInfo"; // Adjust the path as needed
import { states } from "../../../assets/StaticData"; // Import the list of states
import { months } from "../../../assets/StaticData"; // Import the list of months
import { lengthOfStayOptions } from "../../../assets/StaticData"; // Import the length of stay options

const { Option } = Select;

const PreviousUSTravel = () => {
  const {
    showTravelInfo,
    showDriversLicense,
    driversLicenseDetails,
    handleRadioChange,
    handleDriversLicenseChange,
    visits,
    addVisit,
    removeVisit,
    handleVisitChange,
  } = useUSTravelInfo();

  const dateOptions = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <>
      <h1 className="center-heading">Previous U.S. Travel Information</h1>
      <div className="previous-us-travel">
        <div className="question">
          <p>Q: Have you ever been in the U.S.?</p>
          <div className="answer">
            <Form.Item name="been_in_us" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={handleRadioChange}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        {showTravelInfo && (
          <>
            <div className="travel-info">
              <p>Provide information on your last five U.S. visits:</p>
              {visits.map((visit, index) => (
                <div key={visit.id} className="visit-info">
                  <Form.Item label="Date Arrived" required>
                    <div className="date-arrived">
                      <Select
                        placeholder="Day"
                        value={visit.date}
                        onChange={(value) => handleVisitChange(visit.id, 'date', value)}
                        dropdownAlign={{ offset: [0, 4] }}
                      >
                        {dateOptions.map((date) => (
                          <Option key={date} value={date}>{date}</Option>
                        ))}
                      </Select>
                      <Select
                        placeholder="Month"
                        value={visit.month}
                        onChange={(value) => handleVisitChange(visit.id, 'month', value)}
                        dropdownAlign={{ offset: [0, 4] }}
                      >
                        {months.map((month, index) => (
                          <Option key={index} value={month}>{month}</Option>
                        ))}
                      </Select>
                      <Input
                        placeholder="Year"
                        value={visit.year}
                        onChange={(e) => handleVisitChange(visit.id, 'year', e.target.value)}
                      />
                    </div>
                  </Form.Item>
                  <Form.Item label="Length of Stay" required>
                    <div className="length-of-stay">
                      <Input
                        placeholder="Length of Stay"
                        value={visit.stay}
                        onChange={(e) => handleVisitChange(visit.id, 'stay', e.target.value)}
                      />
                      <Select
                        placeholder="-SELECT ONE-"
                        onChange={(value) => handleVisitChange(visit.id, 'stayUnit', value)}
                        dropdownAlign={{ offset: [0, 4] }}
                      >
                        {lengthOfStayOptions.map((option, index) => (
                          <Option key={index} value={option}>{option}</Option>
                        ))}
                      </Select>
                    </div>
                  </Form.Item>
                  <div className="visit-buttons">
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

            {showDriversLicense && (
              <div className="question">
                <p>Q: Do you or did you ever hold a U.S. Driver’s License?</p>
                <div className="answer">
                  <Form.Item name="drivers_license" rules={[{ required: true, message: "Please select an option" }]}>
                    <Radio.Group onChange={handleDriversLicenseChange}>
                      <Radio value="yes">Yes</Radio>
                      <Radio value="no">No</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              </div>
            )}

            {driversLicenseDetails && (
              <div className="drivers-license-info">
                <p>Provide the following information:</p>
                <Form.Item label="Driver's License Number">
                  <Input placeholder="Driver's License Number" />
                  <Checkbox>Do Not Know</Checkbox>
                </Form.Item>
                <Form.Item label="State of Driver's License" className="center-select">
                  <Select placeholder="-SELECT ONE-" dropdownAlign={{ offset: [0, 4] }}>
                    {states.map((state) => (
                      <Option key={state} value={state}>{state}</Option>
                    ))}
                  </Select>
                </Form.Item>
                <div className="visit-buttons">
                  <Button type="dashed" icon={<PlusOutlined />} onClick={addVisit}>
                    Add Another
                  </Button>
                  {visits.length > 1 && (
                    <Button type="dashed" icon={<MinusOutlined />} onClick={() => removeVisit(visits[visits.length - 1].id)}>
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default PreviousUSTravel;

