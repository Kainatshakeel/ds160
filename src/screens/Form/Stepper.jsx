import React, { useState, useEffect } from "react";
import { Steps, Button, Form, notification } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Stepper.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from "../../redux/formSlice/FormSlice";
import PersonalInfo from "./PersonalInformation/PersonalInfo";
// import Travel from "./Travel/Travel";
import PreviousUSTravel from "./PreviousUsTravel/PrevioususTravel"; // Correct case
import AddressAndPhone from "./AddressAndPhone/AddressAndPhone";
import Passport from "./Passport/Passport";
import USContact from "./USConatct/USContact";
import Family from "./Family/Family";
import WorkEducationTraining from "./WorkEducationTraining/WorkEducationTraining";
import SecurityAndBackground from "./SecurityAndBackground/SecurityAndBackground";
// import TravelInfo from "./Travel/TravelInfo";
import TravelNew from "./Travel/TravelNew";
import TravelCompanionsNew from "./Travelcompanions/TravelCompanionsNew";
import Stepper11 from "./Stepper11/Stepper11";
import Stepper12 from "./Stepper12/Stepper12";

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
  const [radioStateUsWorkSecurity, setRadioStateUsWorkSerurity] = useState({});

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [form, formData]);

  const steps = [
    {
      title: t("Step "),
      content: <PersonalInfo form={form} />,
    },
    {
      title: t("Step "),
      content: <TravelNew form={form} radioStateTravel={radioStateTravel} setRadioStateTravel={setRadioStateTravel} />,
    },
    {
      title: t("Step "),
      content: <TravelCompanionsNew form={form} radioStateTravel={radioStateTravel} />,
    },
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
    {
      title: t("Step "),
      content: <Stepper11 form={form}  radioStateUsWorkSecurity={radioStateUsWorkSecurity} setRadioStateUsWorkSerurity={setRadioStateUsWorkSerurity}/>,
    },
    {
      title: t("Step "),
      content: <Stepper12 form={form} radioStateUsWorkSecurity={radioStateUsWorkSecurity}/>,
    },
  ];
  const next = () => {
    form.validateFields()
      .then((values) => {
        dispatch(saveFormData({ ...formData, ...values }));
        setCurrent(current + 1);
        console.log("Current form data: ", { ...formData, ...values });
      })
      .catch((errorInfo) => {
        console.log("Validation Failed:", errorInfo);
        notification.error({
          message: t("Validation Error"),
          description: t("Please ensure all required fields are filled correctly before proceeding to the next step."),
        });
      });
  };
  
  // const next = () => {
  //   form.validateFields().then((values) => {
  //     dispatch(saveFormData({ ...formData, ...values }));
  //     setCurrent(current + 1);
  //     console.log("Current form data: ", { ...formData, ...values });
  //   });
  // };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = (values) => {
    const finalData = { ...formData, ...values };
    dispatch(saveFormData(finalData));
    console.log("Final form data: ", finalData);

    const doc = new jsPDF();
    doc.setFontSize(16);
    // doc.text(t("Form Data"), 10, 10);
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

    addSection(t("personal information 1"), {
      [t("Sur Names")]: finalData.surnames,
      [t("Given Names")]: finalData.givenNames,
      [t("Full Name in Native Alphabet")]: finalData.fullNameInNative,
      // [t("Other Surnames Used")]: finalData.otherSurNames || (finalData.otherNames === 'yes' ? 'Yes' : 'No'),
      // [t("Telecode Surnames")]: finalData.telecodeSurNames || (finalData.telecode === 'yes' ? 'Yes' : 'No'),
      [t("Sex")]: finalData.sex,
      [t("Marital Status")]: finalData.maritalStatus,
      [t("Date of Birth")]: finalData.dob,
      [t("City of Birth")]: finalData.City,
      [t("State/Province of Birth")]: finalData.stateProvince,
      [t("country Region By Nationality")]: finalData.countryRegionByNationality,
      [t("National number")]: finalData.nationalnumber,
      [t("State U.S. Social Security Number")]: finalData.StateUsSocialSecurityNumber,
      [t("U.S. Taxpayer ID Number")]: finalData.usTaxPayerIdNumber,
    });
    addSection(t("personal  information 2"), {
      [t("Tele Code SurNames")]: finalData.telecodeSurNames,
      [t("Tele Code GivenNames")]: finalData.telecodeGivenNames,
      [t("Permanent resident of a country/region other than your country/region of origin (nationality) indicated above")]: finalData.countryRegion,
      // [t("Date of Arrival in U.S.")]: finalData.arrivalDate,
      [t("Arrival Flight (if known)")]: finalData.arrivalFlight,
      [t("Arrival City")]: finalData.arrivalCity,
      [t("Date of Departure in U.S.")]: finalData.departureDate,
      [t("Departure Flight (if known)")]: finalData.departureFlight,
      [t("Departure City")]: finalData.departureCity,
      [t("Location")]: finalData.location,
      [t("Street Address Line 1")]: finalData.streetAddress1,
      [t("Street Address Line 2 (optional)")]: finalData.streetAddress2,
      [t("City")]: finalData.citystreetAddresss,
      [t("State")]: finalData.stateTravel,
      [t("ZIP Code (if known)")]: finalData.zipCodeTravel,
      [t("Intended date of Arrival")]: finalData.intendedDate,
      [t("Intended Length of Stay")]: finalData.intendedLengthOfStay,
      [t("Length of Stay")]: finalData.lengthOfStay,
      [t("Street Address Line 1")]: finalData.streetAddressStay,
      [t("Street Address Line 2 (optional)")]: finalData.streetAddressTravel22,
      [t("Stay City")]: finalData.stayCity,
      [t("ZIP Code (if known)")]: finalData.zIPCodeStay,
      [t("Other Country/Region of Origin (Nationality)")]: finalData.otherCountryRegionTravel,
      [t("Passport Number")]: finalData.passportNumber,
      [t("Enter the name of the group you are traveling with")]: finalData.nameOfGroupTravelling,
      // [t("Stay State")]: finalData.stayState,
      // [t("Stay State")]: finalData.stayState,
      // [t("Stay State")]: finalData.stayState,
      // [t("Stay State")]: finalData.stayState,
      // [t("Stay State")]: finalData.stayState,
      
    });
    
    doc.save("form-data.pdf");
  };

  const firstHalfSteps = steps.slice(0, 5);
  const secondHalfSteps = steps.slice(5);

  return (
    <>
      <div>
        <div className="steps-wrapper" >
          <div className="steps-container" style={{padding:"20px 20px 0 20px"}}>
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
          <div className="steps-container" style={{padding:"20px 20px 0 20px"}}>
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
