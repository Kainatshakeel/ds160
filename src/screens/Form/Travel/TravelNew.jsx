import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";
import "./TravelQuestions.scss";

const TravelNew = ({ setRadioStateTravel, radioStateTravel }) => {
  const { t } = useTranslation();

  const handleRadioChange = (field, e) => {
    setRadioStateTravel((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
  };

  return (
    <>
      <div className="qna-section" >
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?")}
        </div>
        <div className="answer">
          <Form.Item
            name="telecodesurnames"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("telecodesurnames", e)}
              value={radioStateTravel.telecodesurnames}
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
          {t("Q: Do you have a telecode that represents your name?")}
        </div>
        <div className="answer">
          <Form.Item
            name="Telecoderepresents"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("Telecoderepresents", e)}
              value={radioStateTravel.Telecoderepresents}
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
          {t("Q: Do you hold a passport for the other country/region of origin (nationality) indicated above?")}
        </div>
        <div className="answer">
          <Form.Item
            name="passportNumber"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("passportNumber", e)}
              value={radioStateTravel.passportNumber}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 4 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?")}
        </div>
        <div className="answer">
          <Form.Item
            name="permanentResident"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("permanentResident", e)}
              value={radioStateTravel.permanentResident}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 5 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you made specific travel plans?")}
        </div>
        <div className="answer">
          <Form.Item
            name="specificTravel"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("specificTravel", e)}
              value={radioStateTravel.specificTravel}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 6 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Are there other persons traveling with you?")}
        </div>
        <div className="answer">
          <Form.Item
            name="us_permanent_resident"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("us_permanent_resident", e)}
              value={radioStateTravel.us_permanent_resident}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 7 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Are you traveling as part of a group or organization?")}
        </div>
        <div className="answer">
          <Form.Item
            name="refused_visa"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("refused_visa", e)}
              value={radioStateTravel.refused_visa}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 8 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you provided valid U.S. Social Security Number and U.S. Taxpayer ID Number?")}
        </div>
        <div className="answer">
          <Form.Item
            name="validSSNandTIN"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("validSSNandTIN", e)}
              value={radioStateTravel.validSSNandTIN}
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

export default TravelNew;
