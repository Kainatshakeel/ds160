import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";
import "./Family.scss";

const Family = ({ setRadioStateUsContact, radioStateUsContact }) => {
  const { t } = useTranslation();

  const handleRadioChange = (field, e) => {
    setRadioStateUsContact((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
  };

  return (
    <>
      {/* 1 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Is your father live in US?")}
        </div>
        <div className="answer">
          <Form.Item
            name="fatherLive"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("fatherLive", e)}
              value={radioStateUsContact.fatherLive}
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
          {t("Q: Is your mother live in US?")}
        </div>
        <div className="answer">
          <Form.Item
            name="motherLive"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("motherLive", e)}
              value={radioStateUsContact.motherLive}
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
          {t("Q: Do you have immediate relatives, not including parents, in the United States?")}
        </div>
        <div className="answer">
          <Form.Item
            name="immediateRelatives"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("immediateRelatives", e)}
              value={radioStateUsContact.immediateRelatives}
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
          {t("Q: Do you have any other relatives in the US?")}
        </div>
        <div className="answer">
          <Form.Item
            name="otherRelatives"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("otherRelatives", e)}
              value={radioStateUsContact.otherRelatives}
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
          {t("Q: Do you have spouse?")}
        </div>
        <div className="answer">
          <Form.Item
            name="spouse"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("spouse", e)}
              value={radioStateUsContact.spouse}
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
          {t("Q: Do you have current Work/Education/Training?")}
        </div>
        <div className="answer">
          <Form.Item
            name="currentWork"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("currentWork", e)}
              value={radioStateUsContact.currentWork}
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
          {t("Q: Where you previously employed?")}
        </div>
        <div className="answer">
          <Form.Item
            name="previouslyEmployed"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("previouslyEmployed", e)}
              value={radioStateUsContact.previouslyEmployed}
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
          {t("Q: Have you attended any educational institutions at a secondary level or above?")}
        </div>
        <div className="answer">
          <Form.Item
            name="attendedEducation"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("attendedEducation", e)}
              value={radioStateUsContact.attendedEducation}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 9 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Do you belong to a tribe or a clan?")}
        </div>
        <div className="answer">
          <Form.Item
            name="clanTribe"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("clanTribe", e)}
              value={radioStateUsContact.clanTribe}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>



          {/* 10 */}
        {/* 10 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you traveled to any countries/regions within the last five years?")}
        </div>
        <div className="answer">
          <Form.Item
            name="traveledCountries"
            rules={[{ required: true, message: "Please select an option" }]}
          
            >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("traveledCountries", e)}
              value={radioStateUsContact.traveledCountries}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

  {/* 11 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you belonged to, contributed to, or worked for any professional, social, or charitable organization?")}
        </div>
        <div className="answer">
          <Form.Item
            name="belongedOrganization"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("belongedOrganization", e)}
              value={radioStateUsContact.belongedOrganization}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 12 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Do you have any specialized skills or training, including firearms, explosives, nuclear, biological, or chemical experience?")}
        </div>
        <div className="answer">
          <Form.Item
            name="specializedSkills"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("specializedSkills", e)}
              value={radioStateUsContact.specializedSkills}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 13 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever served in the military?")}
        </div>
        <div className="answer">
          <Form.Item
            name="militaryService"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("militaryService", e)}
              value={radioStateUsContact.militaryService}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 14 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been involved in an armed conflict?")}
        </div>
        <div className="answer">
          <Form.Item
            name="armedConflict"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("armedConflict", e)}
              value={radioStateUsContact.armedConflict}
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

export default Family;

