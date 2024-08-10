import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";
import "./PreviousUSTravel.scss";

const PreviousUSTravel = ({ setRadioState, radioState }) => {
  const { t } = useTranslation();

  const handleRadioChange = (field, e) => {
    setRadioState((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
  };

  return (
    <>
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been in the U.S.?")}
        </div>
        <div className="answer">
          <Form.Item
            name="been_in_us"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("beenInUS", e)}
              value={radioState.beenInUS}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 2 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Do you or did you ever hold a U.S. Driver’s License?")}
        </div>
        <div className="answer">
          <Form.Item
            name="drivers_license"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("driversLicense", e)}
              value={radioState.driversLicense}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 3 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been issued a U.S. Visa?")}
        </div>
        <div className="answer">
          <Form.Item
            name="issued_us_visa"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("issuedUSVisa", e)}
              value={radioState.issuedUSVisa}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 4th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Has your U.S. Visa ever been lost or stolen?")}
        </div>
        <div className="answer">
          <Form.Item
            name="visa_lost_stolen"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("lostVisa", e)}
              value={radioState.lostVisa}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 5th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Has your U.S. Visa ever been cancelled or revoked?")}
        </div>
        <div className="answer">
          <Form.Item
            name="visa_cancelled_revoked"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("revokedVisa", e)}
              value={radioState.revokedVisa}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 6th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?")}
        </div>
        <div className="answer">
          <Form.Item
            name="refused_us_visa"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("refusedVisa", e)}
              value={radioState.refusedVisa}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 7th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Are you or have you ever been a U.S. legal permanent resident?")}
        </div>
        <div className="answer">
          <Form.Item
            name="permanentResidentLegal"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("permanentResident", e)}
              value={radioState.permanentResident}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 8th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?")}
        </div>
        <div className="answer">
          <Form.Item
            name="immigrant_petition"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("immigrantPetition", e)}
              value={radioState.immigrantPetition}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 9th */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Is your Mailing Address the same as your Home Address?")}
        </div>
        <div className="answer">
          <Form.Item
            name="mailing_address_same"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("mailingAddressSame", e)}
              value={radioState.mailingAddressSame}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
{/* 10 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you used any other phone numbers in the last five years?")}
        </div>
        <div className="answer">
          <Form.Item
            name="other_phone_numbers"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("otherPhoneNumbers", e)}
              value={radioState.otherPhoneNumbers}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
    </>
  );
};

export default PreviousUSTravel;
