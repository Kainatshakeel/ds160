// import React from 'react';
// import { Form, Input, Button, Select, Checkbox } from 'antd';
// import useContactForm from '../../../Hooks/useContact';

// const { Option } = Select;

// const USContactForm = () => {
//   const [form] = Form.useForm();
//   const {
//     showAdditionalFields,
//     handleRelationshipChange,
//     disableSurname,
//     setDisableSurname,
//     disableGivenNames,
//     setDisableGivenNames,
//     disableOrganizationName,
//     setDisableOrganizationName,
//     disableEmailAddress,
//     setDisableEmailAddress,
//     onFormValuesChange,
//   } = useContactForm(form);

//   const onFinish = (values) => {
//     console.log('Form Values:', values);
//   };

//   return (
//     <div>
//       <h2 style={{ color: 'black', textAlign: 'left' }}>U.S. Point of Contact Information</h2>
//       <Form
//         layout="vertical"
//         form={form}
//         onFinish={onFinish}
//         onValuesChange={onFormValuesChange}
//       >
//         <Form.Item label="Surnames" name="surnames">
//           <Input disabled={disableSurname} />
//         </Form.Item>
//         <Form.Item name="doNotKnowSurname" valuePropName="checked">
//           <Checkbox onChange={(e) => setDisableSurname(e.target.checked)}>Do Not Know</Checkbox>
//         </Form.Item>

//         <Form.Item label="Given Names" name="givenNames">
//           <Input disabled={disableGivenNames} />
//         </Form.Item>
//         <Form.Item name="doNotKnowGivenNames" valuePropName="checked">
//           <Checkbox onChange={(e) => setDisableGivenNames(e.target.checked)}>Do Not Know</Checkbox>
//         </Form.Item>

//         <Form.Item label="Organization Name" name="organizationName">
//           <Input disabled={disableOrganizationName} />
//         </Form.Item>
//         <Form.Item name="doNotKnowOrganizationName" valuePropName="checked">
//           <Checkbox onChange={(e) => setDisableOrganizationName(e.target.checked)}>Do Not Know</Checkbox>
//         </Form.Item>

//         <Form.Item
//           name="relationship"
//           label="Relationship to You"
//           rules={[{ required: true, message: 'Please select your relationship!' }]}
//         >
//           <Select placeholder="- SELECT ONE -" onChange={handleRelationshipChange}>
//             <Option value="relative">RELATIVE</Option>
//             <Option value="spouse">SPOUSE</Option>
//             <Option value="friend">FRIEND</Option>
//             <Option value="businessAssociate">BUSINESS ASSOCIATE</Option>
//             <Option value="employer">EMPLOYER</Option>
//             <Option value="schoolOfficial">SCHOOL OFFICIAL</Option>
//             <Option value="other">OTHER</Option>
//           </Select>
//         </Form.Item>

//         {showAdditionalFields && (
//           <>
//             <h3 style={{ color: 'black', textAlign: 'left' }}>Address and Phone Number of Point of Contact</h3>
//             <Form.Item label="U.S. Street Address (Line 1)" name="streetAddress1">
//               <Input />
//             </Form.Item>
//             <Form.Item label="U.S. Street Address (Line 2) *Optional" name="streetAddress2">
//               <Input />
//             </Form.Item>
//             <Form.Item label="City" name="city">
//               <Input />
//             </Form.Item>
//             <Form.Item label="State" name="state">
//               <Select placeholder="- SELECT ONE -">
//                 <Option value="state1">State 1</Option>
//                 <Option value="state2">State 2</Option>
//                 <Option value="state3">State 3</Option>
               
//               </Select>
//             </Form.Item>
//             <Form.Item label="ZIP Code (if known)" name="zipCode">
//               <Input placeholder="e.g., 55555 or 55555-5555" />
//             </Form.Item>
//             <Form.Item label="Phone Number" name="phoneNumber">
//               <Input placeholder="e.g., 5555555555" />
//             </Form.Item>
//             <Form.Item label="Email Address" name="email">
//               <Input placeholder="e.g., emailaddress@example.com" disabled={disableEmailAddress} />
//             </Form.Item>
//             <Form.Item name="doesNotApplyEmail" valuePropName="checked">
//               <Checkbox onChange={(e) => setDisableEmailAddress(e.target.checked)}>Does Not Apply</Checkbox>
//             </Form.Item>
//           </>
//         )}
        
//       </Form>
//     </div>
//   );
// };

// export default USContactForm;

import React, { useState } from "react";
import { Button, Form, Radio, DatePicker, Input, Checkbox, Select } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import useUSTravelInfo from "../../../Hooks/useUSTravelInfo";
import { states, lengthOfStayOptions } from "../../../assets/StaticData";
import "../../../screens/Form/Stepper.scss";
import { useTranslation } from "react-i18next";


const { Option } = Select;

const Family = ({ setRadioStateUsContact, radioStateUsContact }) => {
  const { t } = useTranslation();
  

  const handleRadioChange = (e, field) => {
    setRadioStateUsContact((prevState) => ({ ...prevState, [field]: e.target.value }));
  };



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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, fatherLive: e.target.value }))}>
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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, motherLive: e.target.value }))}>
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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, immediateRelatives: e.target.value }))}>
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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, otherRelatives: e.target.value }))}>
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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, spouse: e.target.value }))}>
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
              <Radio.Group onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, currentWork : e.target.value }))}>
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
             onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, previouslyEmployed : e.target.value }))}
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
             onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState,attendedEducation : e.target.value }))}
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
             onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, clanTribe : e.target.value }))}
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
             onChange={(e) => setRadioStateUsContact((prevState) => ({ ...prevState, traveledCountries : e.target.value }))}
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

export default Family;

