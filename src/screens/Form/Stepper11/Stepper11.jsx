import React from "react";
import { Form, Radio } from "antd";
import { useTranslation } from "react-i18next";
// import "./Family.scss";

const Stepper11 = ({ setRadioStateUsWorkSecurity, radioStateUsWorkSecurity  }) => {
  const { t } = useTranslation();

  const handleRadioChange = (field, e) => {
    setRadioStateUsWorkSecurity((prevState) => ({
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
          {t("Q: Do you have a communicable disease of public health significance? (Communicable diseases of public significance include chancroid, gonorrhea, granuloma inguinale, infectious leprosy, lymphogranuloma venereum, infectious stage syphilis, active tuberculosis, and other diseases as determined by the Department of Health and Human Services)?")}
        </div>
        <div className="answer">
          <Form.Item
            name="communicableDisease "
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("communicableDisease", e)}
              value={radioStateUsWorkSecurity.communicableDisease}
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
          {t("Q:Do you have a mental or physical disorder that poses or is likely to pose a threat to the safety or welfare of yourself or others?")}
        </div>
        <div className="answer">
          <Form.Item
            name="physicalDisorder"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("physicalDisorder", e)}
              value={radioStateUsWorkSecurity.physicalDisorder}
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
          {t("Q: Are you or have you ever been a drug abuser or addict? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="drugAddict"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("drugAddict", e)}
              value={radioStateUsWorkSecurity.drugAddict}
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
          {t("Q: Have you ever been arrested or convicted for any offense or crime, even though subject of a pardon, amnesty, or other similar action? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="arrestedConvicted"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("arrestedConvicted", e)}
              value={radioStateUsWorkSecurity.arrestedConvicted}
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
          {t("Q: Have you ever violated, or engaged in a conspiracy to violate, any law relating to controlled substances? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="violationEngagement"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("violationEngagement", e)}
              value={radioStateUsWorkSecurity.violationEngagement}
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
          {t("Q: Are you coming to the United States to engage in prostitution or unlawful commercialized vice or have you been engaged in prostitution or procuring prostitutes within the past 10 years? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="comingToUSA"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("comingToUSA", e)}
              value={radioStateUsWorkSecurity.comingToUSA}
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
          {t("Q: Have you ever been involved in, or do you seek to engage in, money laundering? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="moneyLaundering"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("moneyLaundering", e)}
              value={radioStateUsWorkSecurity.moneyLaundering}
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
          {t("Q: Have you ever committed or conspired to commit a human trafficking offense in the United States or outside the United States? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="humanTrafficking"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("humanTrafficking", e)}
              value={radioStateUsWorkSecurity.humanTrafficking}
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
          {t("Q: Have you ever knowingly aided, abetted, assisted or colluded with an individual who has committed, or conspired to commit a severe human trafficking offense in the United States or outside the United States? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="knowinglyAided"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("knowinglyAided", e)}
              value={radioStateUsWorkSecurity.knowinglyAided}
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
          {t("Q: Are you the spouse, son, or daughter of an individual who has committed or conspired to commit a human trafficking offense in the United States or outside the United States and have you within the last five years, knowingly benefited from the trafficking activities? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="relationIndividual"
            rules={[{ required: true, message: "Please select an option" }]}
          
            >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("relationIndividual", e)}
              value={radioStateUsWorkSecurity.relationIndividual}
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
          {t("Q:Do you seek to engage in espionage, sabotage, export control violations, or any other illegal activity while in the United States? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="belongedOrganizationEngagement"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("belongedOrganization", e)}
              value={radioStateUsWorkSecurity.belongedOrganization}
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
          {t("Q: Do you seek to engage in terrorist activities while in the United States or have you ever engaged in terrorist activities?")}
        </div>
        <div className="answer">
          <Form.Item
            name="specializedSkillsEngage"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("specializedSkills", e)}
              value={radioStateUsWorkSecurity.specializedSkills}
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
          {t("Q: Have you ever or do you intend to provide financial assistance or other support to terrorists or terrorist organizations? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="militaryServiceEver"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("militaryService", e)}
              value={radioStateUsWorkSecurity.militaryService}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 15 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Are you a member or representative of a terrorist organization?")}
        </div>
        <div className="answer">
          <Form.Item
            name="armedConflictMember"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("armedConflict", e)}
              value={radioStateUsWorkSecurity.armedConflict}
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
          {t("Q:Are you the spouse, son, or daughter of an individual who has engaged in terrorist activity, including providing financial assistance or other support to terrorists or terrorist organizations, in the last five years? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="terroristActivity"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("terroristActivity", e)}
              value={radioStateUsWorkSecurity.terroristActivity}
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
          {t("Q: Do Have you ever ordered, incited, committed, assisted, or otherwise participated in genocide? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="genocide"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("genocide", e)}
              value={radioStateUsWorkSecurity.genocide}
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
          {t("Q: Have you ever committed, ordered, incited, assisted, or otherwise participated in torture?  ")}
        </div>
        <div className="answer">
          <Form.Item
            name="torture"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("torture", e)}
              value={radioStateUsWorkSecurity.torture}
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
          {t("Q: Have you committed, ordered, incited, assisted, or otherwise participated in extrajudicial killings, political killings, or other acts of violence? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="violence"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("violence", e)}
              value={radioStateUsWorkSecurity.violence}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>















      
  {/* 15 */}
  <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever engaged in the recruitment or the use of child soldiers?  ")}
        </div>
        <div className="answer">
          <Form.Item
            name="recruitment"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("recruitment", e)}
              value={radioStateUsWorkSecurity.recruitment}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 16 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you, while serving as a government official, been responsible for or directly carried out, at any time, particularly severe violations of religious freedom? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="servingGovernmentOfficial"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("servingGovernmentOfficial", e)}
              value={radioStateUsWorkSecurity.servingGovernmentOfficial}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 17 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been directly involved in the establishment or enforcement of population controls forcing a woman to undergo an abortion against her free choice or a man or a woman to undergo sterilization against his or her free will? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="involvedInEstablishment"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("involvedInEstablishment", e)}
              value={radioStateUsWorkSecurity.involvedInEstablishment}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 18 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been directly involved in the coercive transplantation of human organs or bodily tissue? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="coerciveTransplantation"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("coerciveTransplantation", e)}
              value={radioStateUsWorkSecurity.coerciveTransplantation}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>
















  {/* 19 */}
  <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever sought to obtain or assist others to obtain a visa, entry into the United States, or any other United States immigration benefit by fraud or willful misrepresentation or other unlawful means? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="everSought"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("everSought", e)}
              value={radioStateUsWorkSecurity.everSought}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 20 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever been removed or deported from any country? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="removedDeported"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("removedDeported", e)}
              value={radioStateUsWorkSecurity.removedDeported}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 21 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever withheld custody of a U.S. citizen child outside the United States from a person granted legal custody by a U.S. court?  ")}
        </div>
        <div className="answer">
          <Form.Item
            name="withheldCustody"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("withheldCustody", e)}
              value={radioStateUsWorkSecurity.withheldCustody}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 22 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you voted in the United States in violation of any law or regulation? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="violatedregulation"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("violatedregulation", e)}
              value={radioStateUsWorkSecurity.violatedregulation}
            >
              <Radio.Button value="yes">Yes</Radio.Button>
              <Radio.Button value="no">No</Radio.Button>
            </Radio.Group>
          </Form.Item>
        </div>
      </div>

      {/* 23 */}
      <div className="qna-section">
        <div className="question">
          <span style={{ color: "red" }}>*</span>
          {t("Q: Have you ever renounced United States citizenship for the purposes of avoiding taxation? ")}
        </div>
        <div className="answer">
          <Form.Item
            name="renounced"
            rules={[{ required: true, message: "Please select an option" }]}
          >
            <Radio.Group
              buttonStyle="solid"
              onChange={(e) => handleRadioChange("renounced", e)}
              value={radioStateUsWorkSecurity.renounced}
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

export default Stepper11;

