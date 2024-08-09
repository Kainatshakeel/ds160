import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";
import "../../../screens/Form/Stepper.scss";

const TravelNew = ({ setRadioStateTravel, radioStateTravel }) => {
  const { t } = useTranslation();

  const handleRadioChange = (e, field) => {
    setRadioStateTravel((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
  };

  return (
    <>
      <div className="qna-section" style={{ display: "block", marginTop: "50px" }}>
        <div className="question">
          {t(
            "Q: Do you have a telecode that represents your name?"
          )}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="telecodesurnames"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  telecodesurnames: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 2 */}
      <div className="qna-section">
        <div className="question">
        {t(
          "Q: Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="Telecoderepresents"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  Telecoderepresents: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
      <div className="qna-section">
    <div className="question">
        {t(
            "Do you hold or have you held any nationality other than the one indicated above on nationality"
        )}
    </div>
    <div className="answer">
        <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
        </span>
        <Form.Item
            name="passportNumber2"
            rules={[{ required: true, message: "Please select an option" }]}
        >
            <Radio.Group
                onChange={(e) =>
                    setRadioStateTravel((prevState) => ({
                        ...prevState,
                        passportNumber2: e.target.value,
                    }))
                }
            >
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
            </Radio.Group>
        </Form.Item>
    </div>
</div>


      {/* 3 */}
      <div className="qna-section">
        <div className="question">
          {t(
            "Do you hold a passport for the other country/region of origin (nationality) indicated above?"
          )}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="passportNumber1"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  passportNumber: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>


      

      {/* 4 */}
      <div className="qna-section">
        <div className="question">
          {t(
            " Q: Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?"
          )}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="permanentResident"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  permanentResident: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 5 */}
      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">{t("Q: Have you made specific travel plans?")}</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="specificTravel"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  specificTravel: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 6 */}
      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">Q: Are there other persons traveling with you?</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item
            name="us_permanent_resident"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) => handleRadioChange(e, "permanentResident")}
              value={radioStateTravel.permanentResident}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 7 */}
      <div className="qna-section">
        <div className="question">
          {t("Q: Are you traveling as part of a group or organization?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="refused_visa"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) =>
                setRadioStateTravel((prevState) => ({
                  ...prevState,
                  travelWithPerson: e.target.value,
                }))
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 8 */}
      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">
          {t("Q: Have you provided valid U.S. Social Security Number and U.S. Taxpayer ID Number?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item
            name="validSSNandTIN"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              onChange={(e) => handleRadioChange(e, "validSSNandTIN")}
              value={radioStateTravel.validSSNandTIN}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
    </>
  );
};

export default TravelNew;
