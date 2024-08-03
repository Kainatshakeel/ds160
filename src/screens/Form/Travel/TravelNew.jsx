import React, { useState } from "react";
import { Button, Form, Radio, DatePicker, Input, Checkbox, Select } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import useUSTravelInfo from "../../../Hooks/useUSTravelInfo";
import { states, lengthOfStayOptions } from "../../../assets/StaticData";
import "../../../screens/Form/Stepper.scss";
import { useTranslation } from "react-i18next";


const { Option } = Select;

const TravelNew = ({ setRadioState, radioState }) => {
  const { t } = useTranslation();
  

  const handleRadioChange = (e, field) => {
    setRadioState((prevState) => ({ ...prevState, [field]: e.target.value }));
  };



  return (
    <>
  <div className="qna-section" style={{ display: "block", marginTop: "50px" }}>
        <div className="question">
          {t("Q: Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="been_in_us" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, telecodesurnames: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>


      
{/* 2 */}
<div className="qna-section">
        <div className="question">
          {t("Q: Do you have a telecode that represents your name?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="drivers_license" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, issuedUSVisa: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>


     
{/* 3 */}

<div className="qna-section">
        <div className="question">
          {t("Do you hold a passport for the other country/region of origin (nationality) indicated above? ")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="issued_us_visa" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, passportNumber: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>




        {/* 4 */}
        <div className="qna-section">
        <div className="question">
          {t(" Q: Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="visa_lost_stolen" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, permanentResident: e.target.value }))}>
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
          <Form.Item name="visa_cancelled_revoked" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioState((prevState) => ({ ...prevState, specificTravel: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>









    {/* 6 */}
    <div className="qna-section" style={{ display: "block" }}>
        <div className="question">
          Q: Are there other persons traveling with you? 
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item name="us_permanent_resident" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
              onChange={(e) => handleRadioChange(e, "permanentResident")}
              value={radioState.permanentResident}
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
          <Form.Item name="refused_visa" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioState((prevState) => ({ ...prevState, travelWithPerson: e.target.value }))}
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
