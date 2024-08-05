import React, { useState, useEffect } from "react";
import { Steps, Button, Form } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Stepper.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from "../../redux/formSlice/FormSlice";
import PersonalInfo from "./PersonalInformation/PersonalInfo";
import Travel from "./Travel/Travel";
import PreviousUSTravel from "./PreviousUsTravel/PrevioususTravel"; // Correct case
import AddressAndPhone from "./AddressAndPhone/AddressAndPhone";
import Passport from "./Passport/Passport";
import USContact from "./USConatct/USContact";
import Family from "./Family/Family";
import WorkEducationTraining from "./WorkEducationTraining/WorkEducationTraining";
import SecurityAndBackground from "./SecurityAndBackground/SecurityAndBackground";
import TravelInfo from "./Travel/TravelInfo";
import TravelNew from "./Travel/TravelNew";
import TravelCompanionsNew from "./Travelcompanions/TravelCompanionsNew";

const { Step } = Steps;

const Stepper = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);
  const { t } = useTranslation();
  const [radioState, setRadioState] = useState({});
  const [radioStateTravel, setRadioStateTravel] = useState({});
  const [radioStateUsContact, setRadioStateUsContact] = useState({});

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [form, formData]);

  const steps = [
    {
      title: t("Step "),
      content: <PersonalInfo form={form} />,
    },
    // {
    //   title: t("Step 2"),
    //   content: <TravelInfo form={form} />,
    // },
    {
      title: t("Step "),
      content: <TravelNew form={form} radioStateTravel={radioStateTravel} setRadioStateTravel={setRadioStateTravel} />,
    },
    {
      title: t("Step "),
      content: <TravelCompanionsNew form={form} radioStateTravel={radioStateTravel} />,
    },

    // {
    //   title: t("Step 3"),
    //   content: <Travel form={form} />,
    // },
    {
      title: t("Step "),
      content: <PreviousUSTravel radioState={radioState} setRadioState={setRadioState} />,
    },
    
    {
      title: t("Step "),
      content: <AddressAndPhone radioState={radioState} />,
    },
    {
      title: t("Step "),
      content: <Passport inputData={formData} />,
    },

    // step 7
    {
      title: t("Step "),
      content: <USContact form={form}   />,
    },
    // step 8
    {
      title: t("Step "),
      content: <Family form={form}  radioStateUsContact={radioStateUsContact} setRadioStateUsContact={setRadioStateUsContact}/>,
    },
    {
      title: t("Step "),
      content: <WorkEducationTraining form={form} radioStateUsContact={radioStateUsContact}/>,
    },
    {
      title: t("Step "),
      content: <SecurityAndBackground form={form} radioStateUsContact={radioStateUsContact}/>,
    },
  ];

  const next = () => {
    form.validateFields().then((values) => {
      dispatch(saveFormData({ ...formData, ...values }));
      setCurrent(current + 1);
      console.log("Current form data: ", { ...formData, ...values });
    });
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = (values) => {
    const finalData = { ...formData, ...values };
    dispatch(saveFormData(finalData));
    console.log("Final form data: ", finalData);

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(t("Form Data"), 10, 10);
    const addSection = (title, data) => {
      doc.setFontSize(14);
      doc.text(title, 10, doc.autoTable.previous.finalY + 10 || 20);
      const rows = Object.entries(data).map(([key, value]) => [key, value]);
      doc.autoTable({
        startY: doc.autoTable.previous.finalY + 15 || 25,
        head: [[t("Field"), t("Value")]],
        body: rows,
        theme: "grid",
      });
    };

    addSection(t("Personal Information 1"), {
      [t("Sur Names")]: finalData.surnames,
      [t("Given Names")]: finalData.givenNames,
      [t("Full Name in Native Alphabet")]: finalData.fullNameInNative,
      [t("Other Surnames Used")]: finalData.otherSurNames || (finalData.otherNames === 'yes' ? 'Yes' : 'No'),
      [t("Telecode Surnames")]: finalData.telecodeSurNames || (finalData.telecode === 'yes' ? 'Yes' : 'No'),
      [t("Sex")]: finalData.sex,
      [t("Marital Status")]: finalData.maritalStatus,
      [t("Date of Birth")]: finalData.dob,
      [t("City of Birth")]: finalData.city,
      [t("State/Province of Birth")]: finalData.stateProvince,
      [t("Country/Region of Birth")]: finalData.countryRegion,
    });
    doc.save("form-data.pdf");
  };

  const firstHalfSteps = steps.slice(0, 5);
  const secondHalfSteps = steps.slice(5);

  return (
    <>
      <div>
        <div className="steps-wrapper">
          <div className="steps-container">
            <Steps current={current < 5 ? current : -1}>
              {firstHalfSteps.map((item, index) => (
                <Step
                  key={item.title}
                  title={item.title}
                  icon={
                    <div
                    >
                      {index + 1}
                    </div>
                  }
                />
              ))}
            </Steps>
          </div>
          <div className="steps-container">
            <Steps current={current >= 5 ? current - 5 : -1}>
              {secondHalfSteps.map((item, index) => (
                <Step
                  key={item.title}
                  title={item.title}
                  icon={
                    <div
                    >
                      {index + 6}
                    </div>
                  }
                />
              ))}
            </Steps>
          </div>
        </div>
        <div className="form-container">
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={formData}
          >
            {steps[current].content}
            <Form.Item className="form-buttons">
              <div className="buttons-container">
                {current > 0 && (
                  <Button style={{ marginRight: 8 }} onClick={prev}>
                    {t("previous")}
                  </Button>
                )}
                {current < steps.length - 1 && (
                  <Button type="primary" onClick={next}>
                    {t("next")}
                  </Button>
                )}
                {current === steps.length - 1 && (
                  <Button type="primary" htmlType="submit">
                    {t("submit")}
                  </Button>
                )}
              </div>
            </Form.Item>
          </Form>
        </div>
      </div>
    </>
  );
};

export default Stepper;
