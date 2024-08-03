import React from "react";
import { Form, Radio } from "antd";
import "../Stepper.scss";

const PreviousUSTravel = ({ setRadioState }) => {
  return (
    <>
      {/* <h1 className="center-heading" style={{ fontWeight: "bold" }}>Previous U.S. Travel Information</h1> */}
      <div className="us-travel-previous-us-travel">
        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Have you ever been in the U.S.?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="been_in_us"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    beenInUS: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Do you or did you ever hold a U.S. Driver’s License?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="drivers_license"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    driversLicense: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Have you ever been issued a U.S. Visa?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="issued_us_visa"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    issuedUSVisa: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Has your U.S. Visa ever been lost or stolen?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="visa_lost_stolen"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    lostVisa: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Has your U.S. Visa ever been cancelled or revoked?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="visa_cancelled_revoked"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    revokedVisa: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="refused_us_visa"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    refusedVisa: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Are you or have you ever been a U.S. legal permanent resident?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="us_permanent_resident"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    permanentResident: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="immigrant_petition"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    immigrantPetition: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        {/* New Mailing Address Question */}
        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Is your Mailing Address the same as your Home Address?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="mailing_address_same"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    mailingAddressSame: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>

        {/* New Phone Number Question */}
        <div className="us-travel-question">
          <p style={{ fontWeight: "bold" }}>Q: Have you used any other phone numbers in the last five years?</p>
          <div className="us-travel-answer">
            <Form.Item
              name="other_phone_numbers"
              rules={[{ required: true, message: "Please select an option" }]}
            >
              <Radio.Group
                onChange={(e) =>
                  setRadioState((prevState) => ({
                    ...prevState,
                    otherPhoneNumbers: e.target.value,
                  }))
                }
              >
                <Radio value="yes" style={{ fontWeight: "bold" }}>Yes</Radio>
                <Radio value="no" style={{ fontWeight: "bold" }}>No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>
      </div>
    </>
  );
};

export default PreviousUSTravel;
