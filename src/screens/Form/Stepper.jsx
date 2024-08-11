import React, { useState, useEffect } from "react";
import { Steps, Button, Form, notification } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Stepper.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from "../../redux/formSlice/FormSlice";
import PersonalInfo from "./PersonalInformation/PersonalInfo";
import PreviousUSTravel from "./PreviousUsTravel/PrevioususTravel"; // Correct case
import AddressAndPhone from "./AddressAndPhone/AddressAndPhone";
import Passport from "./Passport/Passport";
import USContact from "./USConatct/USContact";
import Family from "./Family/Family";
import WorkEducationTraining from "./WorkEducationTraining/WorkEducationTraining";
import SecurityAndBackground from "./SecurityAndBackground/SecurityAndBackground";
import TravelNew from "./Travel/TravelNew";
import TravelCompanionsNew from "./Travelcompanions/TravelCompanionsNew";
import Stepper11 from "./Stepper11/Stepper11";
import Stepper12 from "./Stepper12/Stepper12";
import Addresses from "./AddressAndPhone/Addresses";
import Previous from "./PreviousUsTravel/Previous";
import PhotoUpload from "./PhotoUpload/PhotoUpload";

const { Step } = Steps;

const Stepper = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.form.formData);
  const { t } = useTranslation();
  const [radioStatePrevious, setRadioStatePrevious] = useState({});
  const [radioState, setRadioState] = useState({});
  const [radioStateTravel, setRadioStateTravel] = useState({});
  const [radioStateUsContact, setRadioStateUsContact] = useState({});
  const [radioStateUsWorkSecurity, setRadioStateUsWorkSecurity] = useState({});

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [form, formData]);

  const steps = [
    // {
    //   title: t("Step "), 
    //   content: <PhotoUpload form={form} />,
    // },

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
    // {
    //   title: t("Step "),
    //   content: <PreviousUSTravel form={form} radioState={radioState} setRadioState={setRadioState} />,
    // },
    // {
    //   title: t("Step "),
    //   content: <AddressAndPhone form={form} radioState={radioState} />,
    // },
    {
      title: t("Step "),
      content: <Previous form={form} radioStatePrevious={radioStatePrevious} setRadioStatePrevious={setRadioStatePrevious} />,
    },
     {
      title: t("Step "),
      content: <Addresses form={form} radioStatePrevious={radioStatePrevious}  />,
    },
    {
      title: t("Step "),
      content: <Passport form={form}  />,
    },
    {
      title: t("Step "),
      content: <USContact form={form} />,
    },
    {
      title: t("Step"),
      content: <Family form={form} radioStateUsContact={radioStateUsContact} setRadioStateUsContact={setRadioStateUsContact} />,
    },
    {
      title: t("Step "),
      content: <WorkEducationTraining form={form} radioStateUsContact={radioStateUsContact} />,
    },
    {
      title: t("Step "),
      content: <SecurityAndBackground form={form} radioStateUsContact={radioStateUsContact} />,
    },
    {
      title: t("Step "),
      content: <Stepper11 form={form} radioStateUsWorkSecurity={radioStateUsWorkSecurity} setRadioStateUsWorkSecurity={setRadioStateUsWorkSecurity} />,
    },
    {
      title: t("Step "),
      content: <Stepper12 form={form} radioStateUsWorkSecurity={radioStateUsWorkSecurity} />,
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

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = (values) => {
    const finalData = { ...formData, ...values };
    dispatch(saveFormData(finalData));
    console.log("Final form data: ", finalData);

    const doc = new jsPDF();
    doc.setFontSize(16);

    const addSection = (title, data) => {
      const filteredData = Object.entries(data).filter(([key, value]) => value); // Filter out empty fields
      if (filteredData.length === 0) return; // Skip if no data to show

      doc.setFontSize(14);
      doc.text(title, 10, doc.autoTable.previous.finalY + 10 || 20);
      const rows = filteredData.map(([key, value]) => [key, value]);
      doc.autoTable({
        startY: doc.autoTable.previous.finalY + 15 || 25,
        head: [[t("Field"), t("Value")]],
        body: rows,
        theme: "grid",
      });
    };

    addSection(t("Personal Information 1"), {
      [t("Surnames")]: finalData.surnames,
      [t("Given Names")]: finalData.givenNames,
      [t("Full Name in Native Alphabet ")]: finalData.fullNameInNative,  
      [t(" Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?")]: finalData.Telecoderepresents,
      [t("Other Surnames Used")]: finalData.otherSurNames,
      [t("Other Given Names Used")]: finalData.otherGivenNames,
      [t("Do you have a telecode that represents your name?")]: finalData.telecodesurnames,
      [t("Telecode Surnames Used")]: finalData.telecodeSurNames,
      [t("Telecode Given Names Used")]: finalData.telecodeGivenNames,
      [t("Sex")]: finalData.sex,
      [t("Marital Status")]: finalData.maritalStatus,
      [t("Date of Birth")]: finalData.dob,
      [t("City")]: finalData.City,
      [t("State/Province")]: finalData.stateProvince,
      [t("Country/Region of Origin (Nationality)")]: finalData.countryRegionByNationality,
    });

    addSection(t("Personal Information 2"), {
      [t("Country/Region by Nationality")]: finalData.countryRegionByNationality,
      
      [t("Do you hold or have you held any other nationality?")]: finalData.passportNumber2,
        [t("Other Country/Region of Origin (Nationality)")]: finalData.countryRegion1,
        
         
      
        [t("Do you hold a passport for the other country/region of origin (nationality) indicated above?")]: finalData.passportNumber1,
        [t("Passport Number")]: finalData.passportNumber,
        [t("Are you a permanent resident of another country/region?")]: finalData.permanentResident,
        [t("Input of Other Permanent Resident Country/Region")]: finalData.countryRegion,
        [t("National Number")]: finalData.nationalnumber, 
      [t("U.S. Social Security Number")]: finalData.usSSN,
      [t("U.S. Taxpayer ID Number")]: finalData.usTIN,
      
    });

    addSection(t("Travel Information"), {
      [t("Purpose of Trip to the U.S.")]: finalData.purposeOfTrip,
      [t("Specify")]: finalData.specify,
      [t("Have you made specific travel plans?")]: finalData.specificTravel,
      [t("Date of Arrival in U.S.")]: finalData.arrivalDate,
      [t("Arrival Flight (if known)")]: finalData.arrivalFlight,
      [t("Arrival City")]: finalData.arrivalCity,
      [t("Date of Departure from U.S.")]: finalData.departureDate,
      [t("Departure Flight (if known)")]: finalData.departureFlight,
      [t("Departure City")]: finalData.departureCity,
      [t("Street Address (Line 1)")]: finalData.streetAddress1,
  [t("Street Address (Line 2)")]: finalData.streetAddress2,
  [t("City")]: finalData.city,
  [t("State")]: finalData.stateTravel,
  [t("ZIP Code (if known)")]: finalData.zipCode,
  [t("Sponsoring Mission/Organization")]: finalData.sponsoringMissionOrganization,
  [t("Contact Surnames")]: finalData.contactSurnames,
  [t("Contact Given Names")]: finalData.contactGivenNames,
  [t("U.S. Address (Line 1)")]: finalData.usAddress1,
  [t("U.S. Address (Line 2)")]: finalData.usAddress2,
  [t("City")]: finalData.missionCity,
  [t("State")]: finalData.missionState,
  [t("Zip Code")]: finalData.missionZipCode,
  [t("Phone Number")]: finalData.phoneNumber,
  [t("Person/Entity Paying For Your Trip")]: finalData.Person,

    });

    addSection(t("Travel Companions"), {
      [t("Are there other persons traveling with you?")]: finalData.us_permanent_resident,
      [t("Are you traveling as part of a group or organization?")]: finalData.refused_visa,
      [t("Enter the name of the group you are traveling with")]: finalData.travelGroupName,
    });

    // addSection(t("Previous Us Travel"), {
    //   [t("Have you ever been in the U.S.?")]: finalData.been_in_us,
    //   // [t("Date Arrived")]: finalData.usVisits.dateArrived,
    //   // [t("Length of Stay")]: finalData.usVisits.lengthOfStay,
    //   [t("Do you or did you ever hold a U.S. Driver’s License?")]: finalData.drivers_license,
    //   [t("Driver's License Number")]: finalData.driversLicenses.driversLicenseNumber,
    //   [t("State of Driver's License")]: finalData.driversLicenses.stateOfDriversLicense,
    //   [t("Have you ever been issued a U.S. Visa?")]: finalData.issued_us_visa,
    //   [t("Date Last Visa Was Issued")]: finalData.previousUSVisas.dateLastVisaIssued,
    //   [t("Visa Number")]: finalData.previousUSVisas.visaNumber,
    //   [t("Has your U.S. Visa ever been lost or stolen?")]: finalData.previousUSVisas.visa_lost_stolen,
    //   [t("Enter year visa was lost or stolen")]: finalData.yearVisaLostOrStolen,
    //   [t("Explain")]: finalData.explainLostVisa,
    //   [t("Has your U.S. Visa ever been cancelled or revoked?")]: finalData.visa_cancelled_revoked,
    //    [t("Explain Revoked U.S. Visa Information")]: finalData.explainRevokedVisa,
    //    [t("Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?")]: finalData.refused_us_visa,
    //    [t("Explain Refused U.S. Visa Information")]: finalData.explainRefusedVisa,
    // });
    addSection(t("Adress And Phone"), { 
      [t("Street Address (Line 1)")]: finalData.streetAddress1,
      [t("Street Address (Line 2)")]: finalData.streetAddress2,
      [t("City")]: finalData.city,
      [t("State/Province")]: finalData.stateProvince,
      [t("Postal Zone/ZIP Code")]: finalData.postalCode,
      [t("Country/Region")]: finalData.countryRegion,
      [t("Is your Mailing Address the same as your Home Address?")]: finalData.mailing_address_same,
      [t("Primary Phone Number")]: finalData.primaryPhone,
      [t("Secondary Phone Number")]: finalData.secondaryPhone,
      [t("Work Phone Number")]: finalData.workPhone,
      [t("Have you used any other phone numbers in the last five years?")]: finalData.other_phone_numbers,
      [t("Additional Phone Number")]: finalData.additionalPhoneNumber, 
      });
      addSection(t("Passport Information"), {
        [t("Passport/Travel Document Type")]: finalData.passportType,
        [t("Passport/Travel Document Number")]: finalData.passportNumber,
        [t("Passport Book Number")]: finalData.passportBookNumber,
        [t("Country/Authority that Issued Passport/Travel Document")]: finalData.countryAuthority,
        [t("City")]: finalData.issuedCity,
        [t("State/Province *If shown on passport")]: finalData.issuedStateProvince,
        [t("Country/Region")]: finalData.issuedCountryRegion,
        [t("Issuance Date")]: finalData.issuanceDate,
        [t("Expiration Date")]: finalData.expirationDate,
        [t("No Expiration")]: finalData.noExpiration,
        [t("Have you ever lost a passport or had one stolen?")]: finalData.lostOrStolen

      });
      addSection(t("U.S. Point of Contact Information"), {
        [t("Surnames")]: finalData.contactPersonName,
        [t("Given Names")]: finalData.contactPersonGivenNames,
        [t("Do Not Know Person")]: finalData.contactPerson.doNotKnowPerson,
        [t("Organization Name")]: finalData.organizationName,
        [t("Do Not Know Organization")]: finalData.doNotKnowOrganization,
        [t("U.S. Street Address (Line 1)")]: finalData.relationaddress1,
        [t("U.S. Street Address (Line 2)")]: finalData.relationaddress2,
        [t("City")]: finalData.address.City,
        [t("State")]: finalData.address.stateProvince,
        [t("ZIP Code (if known)")]: finalData.address.zipCodeContact,
        [t("Phone Number")]: finalData.phoneNumberContact,
        [t("Email Address")]: finalData.emailAddressContact,
        [t("Does Not Apply Email")]: finalData.doesNotApplyEmail
      });
      addSection(t("Family Information: Relatives"), {
        [t("Is your father in the U.S.?")]: finalData.father.fatherLive,
        [t("Surnames")]: finalData.FatherSurname,
        [t("Do Not Know Surnames")]: finalData.father.doNotKnowSurnames,
        [t("Given Names")]: finalData.FatherGivenName,
        [t("Do Not Know Given Names")]: finalData.father.doNotKnowGivenNames,
        [t("Date of Birth")]: finalData.FatherDOB,
        [t("Do Not Know Date of Birth")]: finalData.father.doNotKnowDateOfBirth,
        
        [t("Father's Status")]: finalData.fatherStatus,


        [t("Is your mother in the U.S.?")]: finalData.motherLive,
        [t("Surnames")]: finalData.MotherSurname,
  [t("Do Not Know Surnames")]: finalData.mother.doNotKnowSurnames,
  [t("Given Names")]: finalData.MotherGivenName,
  [t("Do Not Know Given Names")]: finalData.mother.doNotKnowGivenNames,
  [t("Date of Birth")]: finalData.MotherDOB,
  [t("Do Not Know Date of Birth")]: finalData.mother.doNotKnowDateOfBirth,
  
  [t("Mother's Status")]: finalData.motherStatus
  ,
  [t("Q: Do you have immediate relatives, not including parents, in the United States?")]: finalData.immediateRelatives,
  [t("Surnames")]: finalData.immediateRelatives,
  [t("Given Names")]: finalData.immediateRelativesGivenName,
  [t("Relationship to You")]: finalData.relationship,
  [t("Relative's Status")]: finalData.relativeStatus,

      });
      addSection(t("Family Information: Former Spouse"), {
        [t("Number of Former Spouses")]: finalData.spouse,
        [t("Surnames")]: finalData.spouseSurname,
        [t("Given Names")]: finalData.spouseGivenName,
        [t("Date of Birth")]: finalData.spouseDOB,
        [t("Country/Region of Origin (Nationality)")]: finalData.formerSpouseDetails[0].countryRegionOfOrigin,
        [t("City")]: finalData.spouseCity,
        [t("Country/Region")]: finalData.spouseCountry,
        [t("Do Not Know")]: finalData.formerSpouseDetails[0].placeOfBirth.doNotKnow,
        [t("Date of Marriage")]: finalData.formerSpouseDetails[0].dateOfMarriage,
        [t("Date Marriage Ended")]: finalData.formerSpouseDetails[0].dateMarriageEnded,
        [t("How the Marriage Ended")]: finalData.formerSpouseDetails[0].howMarriageEnded,
        [t("Country/Region Marriage was Terminated")]: finalData.formerSpouseDetails[0].countryRegionMarriageTerminated
      });
      addSection(t("Present Employer or School"), {
        [t("Present Employer or School Name")]: finalData.presentEmployerOrSchool.name,
        [t("Street Address (Line 1)")]: finalData.presentEmployerOrSchool.address.streetAddress1,
        [t("Street Address (Line 2)")]: finalData.presentEmployerOrSchool.address.streetAddress2,
        [t("City")]: finalData.presentEmployerOrSchool.address.city,
        [t("State/Province")]: finalData.presentEmployerOrSchool.address.stateOrProvince,
        [t("Postal Zone/ZIP Code")]: finalData.presentEmployerOrSchool.address.postalCode,
        [t("Country/Region")]: finalData.presentEmployerOrSchool.address.countryRegion,
        [t("Phone Number")]: finalData.presentEmployerOrSchool.address.phoneNumber,
        [t("Start Date")]: finalData.presentEmployerOrSchool.startDate,
        [t("Monthly Income in Local Currency (if employed)")]: finalData.presentEmployerOrSchool.monthlyIncome,
        [t("Briefly describe your duties")]: finalData.presentEmployerOrSchool.dutiesDescription,
        [t("Were you previously employed?")]: finalData.previousEmployment.wasPreviouslyEmployed,
        [t("Previous Employer Name")]: finalData.previousEmployment.previousEmployers[0].name,
        [t("Street Address (Line 1)")]: finalData.previousEmployment.previousEmployers[0].address.streetAddress1,
        [t("Street Address (Line 2)")]: finalData.previousEmployment.previousEmployers[0].address.streetAddress2,
        [t("City")]: finalData.previousEmployment.previousEmployers[0].address.city,
        [t("State/Province")]: finalData.previousEmployment.previousEmployers[0].address.stateOrProvince,
        [t("Postal Zone/ZIP Code")]: finalData.previousEmployment.previousEmployers[0].address.postalCode,
        [t("Country/Region")]: finalData.previousEmployment.previousEmployers[0].address.countryRegion,
        [t("Phone Number")]: finalData.previousEmployment.previousEmployers[0].address.phoneNumber,
        [t("Start Date")]: finalData.previousEmployment.previousEmployers[0].startDate,
        [t("End Date")]: finalData.previousEmployment.previousEmployers[0].endDate,
        [t("Briefly describe your duties")]: finalData.previousEmployment.previousEmployers[0].dutiesDescription
      
      });
      
      

    doc.save("form-data.pdf");
  };

  const firstHalfSteps = steps.slice(0, 5);
  const secondHalfSteps = steps.slice(5);

  return (
    <>
      <div>
        <div className="steps-wrapper">
          <div className="steps-container" style={{ padding: "20px 20px 0 20px" }}>
            <Steps current={current < 5 ? current : -1}>
              {firstHalfSteps.map((item, index) => (
                <Step
                  key={item.title}
                  title={item.title}
                  icon={<div>{index + 1}</div>}
                />
              ))}
            </Steps>
          </div>
          <div className="steps-container" style={{ padding: "20px 20px 0 20px" }}>
            <Steps current={current >= 5 ? current - 5 : -1}>
              {secondHalfSteps.map((item, index) => (
                <Step
                  key={item.title}
                  title={item.title}
                  icon={<div>{index + 6}</div>}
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
                    {t("Previous")}
                  </Button>
                )}
                {current < steps.length - 1 && (
                  <Button type="primary" onClick={next}>
                    {t("Next")}
                  </Button>
                )}
                {current === steps.length - 1 && (
                  <Button type="primary" htmlType="submit">
                    {t("Submit")}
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
