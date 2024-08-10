import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";

const Previous = ({ setRadioStatePrevious, radioStatePrevious }) => {
  const { t } = useTranslation();

  const handleRadioChange = (field, e) => {
    setRadioStatePrevious((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
  };

  return (
    <>
      <div className="qna-section" >
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been in the U.S.?")}
        </div>
        <div className="answer">
          <Form.Item
            name="everBeenInUs"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("everBeenInUs", e)}
              value={radioStatePrevious.everBeenInUs}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 2 */}
      <div className="qna-section" >
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Do you or did you ever hold a U.S. Driver's License?")}
        </div>
        <div className="answer">
          <Form.Item
            name="usDriverLicense"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("usDriverLicense", e)}
              value={radioStatePrevious.usDriverLicense}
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
              value={radioStatePrevious.issuedUSVisa}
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
            name="usViseLost"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("usViseLost", e)}
              value={radioStatePrevious.usViseLost}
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
              value={radioStatePrevious.revokedVisa}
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
              value={radioStatePrevious.refusedVisa}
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
              value={radioStatePrevious.permanentResident}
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
              value={radioStatePrevious.immigrantPetition}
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
              value={radioStatePrevious.mailingAddressSame}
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
              onChange={(e) => handleRadioChange("otherPhoneNumbersFiveYears", e)}
              value={radioStatePrevious.otherPhoneNumbersFiveYears}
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

export default Previous;
