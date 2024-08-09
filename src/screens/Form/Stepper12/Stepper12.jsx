import React, { useState } from "react";
import { Form, Input, Select, DatePicker } from "antd";
import { useTranslation } from "react-i18next";
import {
  countries,
  fatherStatus,
  relationShip,
  spouseAddress,
} from "../../../assets/StaticData";
import TextArea from "antd/es/input/TextArea";

const { Option } = Select;

const validateAlphabets = (_, value) => {
  const regex = /^[A-Za-z\s]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter a valid alphabet"));
};

const validateNumbers = (_, value) => {
  const regex = /^[0-9]*$/;
  if (!value || regex.test(value)) {
    return Promise.resolve();
  }
  return Promise.reject(new Error("Please enter a valid numeric value"));
};

const Stepper12 = ({ setRadioStateUsWorkSerurity, radioStateUsWorkSecurity  }) => {
  const { t } = useTranslation();
  const [telecodeInputs, setTelecodeInputs] = useState([{ id: 1 }]);

  return (
    <>
      <div>
        {radioStateUsWorkSecurity.communicableDisease === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Communicable Disease")}
                  name={`communicableDisease${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Diseases chancroid, gonorrhea, granuloma inguinale, infectious leprosy, lymphogranuloma venereum, infectious stage syphilis, tuberculosis, other diseases as determined by the Department of Health and Human Services?")} />
                </Form.Item>
              </div>
           
            </div>
          ))}

        {/* 2nd */}
        {radioStateUsWorkSecurity.physicalDisorder === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Physical Disorder")}
                  name={`physicalDisorder${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                     message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Do you have a mental or physical disorder that poses or is likely to pose a threat to the safety or welfare of yourself or others?")} />
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 3 */}
        {radioStateUsWorkSecurity.drugAddict === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Your Drug Abuser And Addict")}
                  name={`drugAddict${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea
                    placeholder={t("Are you or have you ever been a drug abuser or addict? ")}
                  />
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 4th */}
        {radioStateUsWorkSecurity.arrestedConvicted === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Arrested Convicted")}
                  name={`arrestedConvicted${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Have you ever been arrested or convicted for any offense or crime, even though subject of a pardon, amnesty, or other similar action?")} />
                </Form.Item>
               
              </div>
            </div>
          ))}

        {/* 5th */}
        {radioStateUsWorkSecurity.violationEngagement === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Violation Engagement")}
                  name={`violationEngagement${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Have you ever violated, or engaged in a conspiracy to violate, any law relating to controlled substances? ")} />
                </Form.Item>
               
              </div>
            </div>
          ))}

        <div className="additional-input-row">
            {/* 6th */}
            {radioStateUsWorkSecurity.comingToUSA === "yes" &&
              telecodeInputs.map((input, index) => (
        <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Engaged in prostitution ")}
                  name={`comingToUSA${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                  ]}
                >
                  <TextArea
                    placeholder={t("Are you coming to the United States to engage in prostitution or unlawful commercialized vice or have you been engaged in prostitution or procuring prostitutes within the past 10 years? ")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
          </div>
              ))}


            {/* 7th */}
            {radioStateUsWorkSecurity.moneyLaundering === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Explain Involvement In Money Laundering ")}
                  name={`moneyLaundering${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                     message: t("Required Area"),
                    },
                  ]}
                >
                  <TextArea placeholder={t("Have you ever been involved in, or do you seek to engage in, money laundering?")} />
                </Form.Item>
              ))}
        </div>
      </div>

      {/* 8th */}
      {radioStateUsWorkSecurity.humanTrafficking === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            
            <div className='travel-info-form-row' >
            
              <Form.Item
                label={t("Explain Human Trafficking")}
                name={`humanTrafficking${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                  message: t("Required Area"),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t("Have you ever committed or conspired to commit a human trafficking offense in the United States or outside the United States?")} />
              </Form.Item>
            </div>
          </div>
        ))}

      {/* 9th */}
      {radioStateUsWorkSecurity.knowinglyAided === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain Knowingly Aided Abetted Assisted")}
                name={`knowinglyAided${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                   message: t("Required Area"),
                  },
                ]}
              >
                <TextArea placeholder={t("Have you ever knowingly aided, abetted, assisted or colluded with an individual who has committed, or conspired to commit a severe human trafficking offense in the United States or outside the United States?")} />
              </Form.Item>
            </div>
          </div>
        ))}
      {/* 10th */}
      {radioStateUsWorkSecurity.relationIndividual === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain Your trafficking offense in the United States or outside")}
                name={`relationIndividual${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                   message: t("Required Area"),
                  },
                ]}
              >
                <TextArea placeholder={t("Are you the spouse, son, or daughter of an individual who has committed or conspired to commit a human trafficking offense inside or outside the United States within the last five years?")} />
              </Form.Item>
            </div>
          </div>
        ))}


        {/* 11 */}
        <div>
        {radioStateUsWorkSecurity.terroristActivity === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Terrorist Activity ")}
                  name={`terroristActivity${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Are you the spouse, son, or daughter of an individual who has engaged in terrorist activity, including providing financial assistance or other support to terrorists or terrorist organizations?")} />
                </Form.Item>
              </div>
           
            </div>
          ))}
        {/* 12*/}
        {radioStateUsWorkSecurity.genocide === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Participation in genocide ")}
                  name={`genocide${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Do Have you ever ordered, incited, committed, assisted, or otherwise participated in genocide?")} />
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 13 */}
        {radioStateUsWorkSecurity.torture === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Participation in torture ")}
                  name={`torture${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                     message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea
                    placeholder={t("Have you ever committed, ordered, incited, assisted, or otherwise participated in torture? ")}
                  />
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 14 */}
        {radioStateUsWorkSecurity.violence === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Participation in violence ")}
                  name={`violence${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Have you committed, ordered, incited, assisted, or otherwise participated in extrajudicial killings, political killings, or other acts of violence? ")} />
                </Form.Item>
               
              </div>
            </div>
          ))}

        {/* 15 */}
        {radioStateUsWorkSecurity.recruitment === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
              <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Recruitment or the use of child soldiers")}
                  name={`recruitment${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t(" Have you ever engaged in the recruitment or the use of child soldiers?  ")} />
                </Form.Item>
               
              </div>
            </div>
          ))}

        <div className="additional-input-row">
            {/* 16 */}
            {radioStateUsWorkSecurity.servingGovernmentOfficial === "yes" &&
              telecodeInputs.map((input, index) => (
        <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain Serving as a government official ")}
                  name={`servingGovernmentOfficial${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                  ]}
                >
                  <TextArea
                    placeholder={t("Have you, while serving as a government official, been responsible for or directly carried out, at any time, particularly severe violations of religious freedom? ")}
                    style={{ height: "40px" }}
                  />
                </Form.Item>
          </div>
              ))}


            {/* 17 */}
            {radioStateUsWorkSecurity.involvedInEstablishment === "yes" &&
              telecodeInputs.map((input, index) => (
                <Form.Item
                  label={t("Explain involved in the establishment ")}
                  name={`involvedInEstablishment${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                  ]}
                >
                  <TextArea placeholder={t("Have you ever been directly involved in the establishment or enforcement of population controls forcing a woman to undergo an abortion against her free choice or a man or a woman to undergo sterilization against his or her free will?")} />
                </Form.Item>
              ))}
        </div>
      </div>

      {/* 18th */}
      {radioStateUsWorkSecurity.coerciveTransplantation === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
            
              <Form.Item
                label={t("Explain coercive transplantation")}
                name={`coerciveTransplantation${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Required Area"),
                  },
                  { validator: validateAlphabets },
                ]}
              >
                <Input placeholder={t("Have you ever been directly involved in the coercive transplantation of human organs or bodily tissue?")} />
              </Form.Item>
            </div>
          </div>
        ))}

      {/* 19th */}
      {radioStateUsWorkSecurity.everSought === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain Ever Sought")}
                name={`everSought${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                    message: t("Required Area"),
                  },
                ]}
              >
                <TextArea placeholder={t("Have you ever sought to obtain or assist others to obtain a visa, entry into the United States, or any other United States immigration benefit by fraud or willful misrepresentation or other unlawful means?")} />
              </Form.Item>
            </div>
          </div>
        ))}
      {/* 20th */}
      {radioStateUsWorkSecurity.removedDeported === "yes" &&
        telecodeInputs.map((input, index) => (
          <div className="additional-input-row" key={input.id}>
          <div className='travel-info-form-row' >
              <Form.Item
                label={t(" Explain Removed Or Deported")}
                name={`removedDeported${input.id}`}
                className='travel-input'
                rules={[
                  {
                    required: true,
                   message: t("Required Area"),
                  },
                ]}
              >
                <TextArea placeholder={t("removedDeported")} />
              </Form.Item>
            </div>
          </div>
        ))}








        {/* 21 */}
                <div>
        {radioStateUsWorkSecurity.withheldCustody === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Withheld Custody ")}
                  name={`withheldCustody${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t("Have you ever withheld custody of a U.S. citizen child outside the United States from a person granted legal custody by a U.S. court?")} />
                </Form.Item>
              </div>
           
            </div>
          ))}
        {/* 22*/}
        {radioStateUsWorkSecurity.renounced === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t("Explain  renounced United States citizenship")}
                  name={`renounced${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                      message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea placeholder={t(" Have you ever renounced United States citizenship for the purposes of avoiding taxation?")} />
                </Form.Item>
              </div>
            </div>
          ))}

        {/* 23 */}
        {radioStateUsWorkSecurity.torture === "yes" &&
          telecodeInputs.map((input, index) => (
            <div className="additional-input-row" key={input.id}>
            <div className='travel-info-form-row' >
                <Form.Item
                  label={t(" Explain Participation in torture ")}
                  name={`torture${input.id}`}
                  className='travel-input'
                  rules={[
                    {
                      required: true,
                     message: t("Required Area"),
                    },
                    { validator: validateAlphabets },
                  ]}
                >
                  <TextArea
                    placeholder={t("Have you ever committed, ordered, incited, assisted, or otherwise participated in torture? ")}
                  />
                </Form.Item>
              </div>
            </div>
          ))}

      
            </div>

       



      
    </>
  );
};

export default Stepper12;
