import React from "react";
import {  Form, Radio } from "antd";
import "../../../screens/Form/Stepper.scss";
import { useTranslation } from "react-i18next";



const Stepper11 = ({ setRadioStateUsWorkSerurity, radioStateUsWorkSecurity }) => {
  const { t } = useTranslation();

  return (
    <>
  <div className="qna-section" style={{ display: "block", marginTop: "50px" }}>
        <div className="question">
          {t("Q: Is your father live in US?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="fatherLive" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, fatherLive: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>


      
{/* 2 */}
<div className="qna-section">
        <div className="question">
          {t("Q: Is your mother live in US??")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="motherLive" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, motherLive: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>


     
{/* 3 */}

<div className="qna-section">
        <div className="question">
          {t("Q: Do you have immediate relatives, not including parents, in the United States? ")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="immediateRelatives" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, immediateRelatives: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>




        {/* 4 */}
        <div className="qna-section">
        <div className="question">
          {t(" Q: Do you have any other relatives in the US?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="otherRelatives" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, otherRelatives: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>

{/* 5 */}

<div className="qna-section" style={{ display: "block" }}>
        <div className="question">{t("Q: Do you have spouse?")}</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
          {t("A")}:
          </span>
          <Form.Item name="spouse" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, spouse: e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>

      {/* 6 */}

<div className="qna-section" style={{ display: "block" }}>
        <div className="question">{t(" Q: Do you have current Work/Education/Training? ")}</div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
          {t("A")}:
          </span>
          <Form.Item name="currentWork" rules={[{ required: true, message: "Please select an option" }]}>
              <Radio.Group onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, currentWork : e.target.value }))}>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
        </div>
      </div>









    {/* 7 */}
    <div className="qna-section" style={{ display: "block" }}>
        <div className="question">
          Q: Where you previously employed? 
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            A:
          </span>
          <Form.Item name="previouslyEmployed" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, previouslyEmployed : e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 8 */}
      <div className="qna-section">
        <div className="question">
          {t("Q: Have you attended any educational institutions at a secondary level or above?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="attendedEducation" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState,attendedEducation : e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

       {/* 8 */}
       <div className="qna-section">
        <div className="question">
          {t("Q: Do you belong to a tribe or a clan?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="clanTribe" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, clanTribe : e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
          {/* 8 */}
          <div className="qna-section">
        <div className="question">
          {t("Q: Have you traveled to any countries/regions within the last five years?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="traveledCountries" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, traveledCountries : e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>


        {/* 9 */}
        <div className="qna-section">
        <div className="question">
          {t("Q: Have you belonged to, contributed to, or worked for any professional, social or charitable organization?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="contributedOrganization" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState, contributedOrganization : e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
           {/* 10*/}
           <div className="qna-section">
        <div className="question">
          {t("Q: Have you ever served in the military?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="servedMilitary" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState,  servedMilitary: e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

           {/* 11*/}
           <div className="qna-section">
        <div className="question">
          {t("Q: Do you have any specialized skills oe training, such as firearms, explosives, nuclear, biological or chemical experience?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="specializedSkills" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState,  specializedSkills: e.target.value }))}
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

         {/* 12*/}
         <div className="qna-section">
        <div className="question">
          {t("Q: Have you ever served in, been a member of, or been involved with a paramilitary unit, vigilante unit, rebel group, guerrilla group, insurgent organization?  ?")}
        </div>
        <div className="answer">
          <span className="question" style={{ margin: "0 5px 20px 0" }}>
            {t("A")}:
          </span>
          <Form.Item name="involvedOther" rules={[{ required: true, message: "Please select an option" }]}>
            <Radio.Group
             onChange={(e) => setRadioStateUsWorkSerurity((prevState) => ({ ...prevState,  involvedOther: e.target.value }))}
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

export default Stepper11;

