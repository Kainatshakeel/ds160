import React from "react";
import { Form, Input, Radio } from "antd";
import { useTranslation } from "react-i18next";
import "../Stepper.scss";
import useCompanions from "../../../Hooks/useCompanions";

const TravelCompanions = ({ form }) => {
  const { t } = useTranslation();

  const {
    showAdditionalInputs,
    additionalInputs,
    showSecondaryQuestion,
    secondaryAnswer,
    handlePrimaryRadioChange,
    handleSecondaryRadioChange,
  } = useCompanions(form);

  return (
    <>
      <h1>Travel Information</h1>

      <div className="qna-section" style={{ display: "block" }}>
        <div className="question">Q: Are there other persons traveling with you? </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item
            name="otherNames"
            rules={[
              {
                required: true,
                message: `${t("this field")} ${t("is required")}`,
              },
            ]}
          >
            <Radio.Group
              onChange={handlePrimaryRadioChange}
              value={showAdditionalInputs ? "yes" : "no"}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {showSecondaryQuestion && (
        <div className="qna-section" style={{ display: "block" }}>
          <div className="question">Are you traveling as part of a group or organization? </div>
          <div className="answer">
            <span className="question" style={{ margin: "0 5px 20px 0" }}>
              A:
            </span>
            <Form.Item>
              <Radio.Group
                onChange={handleSecondaryRadioChange}
                value={secondaryAnswer}
              >
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        </div>
      )}

      {secondaryAnswer === "yes" &&
        additionalInputs.map((input) => (
          <div className="additional-input-row" key={input.id}>
            <p>Enter the name of the group you are traveling with</p>
            <div className="form-row" style={{ display: "block" }}>
              <div style={{ display: "flex", gap: "20px" }}>
                <Form.Item
                  label="Group Name "
                  name={`givenNamesUsed${input.id}`}
                  rules={[
                    {
                      required: true,
                      message: `${t("lastName")} ${t("is required")}`,
                    },
                  ]}
                >
                  <Input placeholder="Group Name " />
                </Form.Item>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default TravelCompanions;
