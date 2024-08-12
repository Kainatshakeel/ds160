import React, { useState, useEffect } from "react";
import { Steps, Button, Form, notification } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Stepper.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from "../../redux/formSlice/FormSlice";
import PersonalInfo from "./PersonalInformation/PersonalInfo";
// import PreviousUSTravel from "./PreviousUsTravel/PrevioususTravel"; // Correct case
// import AddressAndPhone from "./AddressAndPhone/AddressAndPhone";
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
    //   [t("Length of Stay")]: finalData.usVisits.lengthOfStay,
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
      // [t("City")]: finalData.city,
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
       
        [t("Organization Name")]: finalData.organizationName,
        [t("Do Not Know Organization")]: finalData.doNotKnowOrganization,
        [t("U.S. Street Address (Line 1)")]: finalData.relationaddress1,
        [t("U.S. Street Address (Line 2)")]: finalData.relationaddress2,
        // [t("City")]: finalData.address.City,
        // [t("State")]: finalData.address.stateProvince,
        // [t("ZIP Code (if known)")]: finalData.address.zipCodeContact,
        [t("Phone Number")]: finalData.phoneNumberContact,
        [t("Email Address")]: finalData.emailAddressContact,
        [t("Does Not Apply Email")]: finalData.doesNotApplyEmail
      });
      addSection(t("Family Information: Relatives"), {
        
        [t("Surnames")]: finalData.FatherSurname,
       
        [t("Given Names")]: finalData.FatherGivenName,
        
        [t("Date of Birth")]: finalData.FatherDOB,
       
        
        [t("Father's Status")]: finalData.fatherStatus,


        [t("Is your mother in the U.S.?")]: finalData.motherLive,
        [t("Surnames")]: finalData.MotherSurname,
  
  [t("Given Names")]: finalData.MotherGivenName,

  [t("Date of Birth")]: finalData.MotherDOB,
 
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
        // [t("Country/Region of Origin (Nationality)")]: finalData.formerSpouseDetails[0].countryRegionOfOrigin,
        [t("City")]: finalData.spouseCity,
        [t("Country/Region")]: finalData.spouseCountry,
        // [t("Do Not Know")]: finalData.formerSpouseDetails[0].placeOfBirth.doNotKnow,
        // [t("Date of Marriage")]: finalData.formerSpouseDetails[0].dateOfMarriage,
        // [t("Date Marriage Ended")]: finalData.formerSpouseDetails[0].dateMarriageEnded,
        // [t("How the Marriage Ended")]: finalData.formerSpouseDetails[0].howMarriageEnded,
        // [t("Country/Region Marriage was Terminated")]: finalData.formerSpouseDetails[0].countryRegionMarriageTerminated
      });
      addSection(t("Present Work/Education/Training Information"), {
        [t("Present Employer or School Name")]: finalData.present,
        [t("Street Address (Line 1)")]: finalData.addressOccupation1,
        [t("Street Address (Line 2)")]: finalData.addressOccupation2,
        [t("City")]: finalData.cityOccupation,
        [t("State/Province")]: finalData.stateOccupation,
        [t("Postal Zone/ZIP Code")]: finalData.zipOccupation,
        
        [t("Phone Number")]: finalData.phoneNumberOccupation,
        [t("Country/Region")]: finalData.CountryRegionOccupation,
        [t("Start Date")]: finalData.startDateOccupation,
        [t("Monthly Income in Local Currency (if employed)")]: finalData.monthlyIncomeInLocalCurrency,
        [t("Briefly describe your duties")]: finalData.brieflyDescribe,
        // [t("Were you previously employed?")]: finalData.previousEmployment.wasPreviouslyEmployed,
              
      });
      addSection(t("Previous Work/Education/Training Information"), {
        [t("Where you previously employed?")]: finalData.previouslyEmployed,
        [t("Previous Employer Name")]: finalData.employerName,
        [t("Street Address (Line 1)")]: finalData.addressEmployer1,
        [t("Street Address (Line 2)")]: finalData.addressEmployer2,
        [t("City")]: finalData.cityEmployer,
        [t("Phone Number")]: finalData.teleNumber,
        [t("State/Province")]: finalData.statePreviously,
        [t("Postal Zone/ZIP Code")]: finalData.zipOccupation,
        [t("Country/Region")]: finalData.CountryRegionPreviouly,
        [t("Start Date")]: finalData.startDateEmployment,
        [t("Briefly describe your duties")]: finalData.brieflyDescribePreviously,
        [t("Have you attended any educational institutions at a secondary level or above?")]: finalData.attendedEducation,
        [t("Name of Institution")]: finalData.institutionName,
        [t("Course of Study")]: finalData.studyCourse,
        [t("Institute Street Address 1")]: finalData.addressInstitute1,
        [t("Institute Street Address 2")]: finalData.addressInstitute2,
        [t("City")]: finalData.cityInstitute,
        [t("TelePhone Number")]: finalData.instituteNumber,
        [t("Zip Code")]: finalData.zipInstitute,
        [t("State/Province")]: finalData.statePreviouslyInstitute,
        [t("Country/Region")]: finalData.countryRegionPreviouslyInstitute,
        [t("Date of Attendance from")]: finalData.startDateEmployment,
        [t("Date of Attendance to")]: finalData.endDateEmployment

      
      });
      addSection(t("Additional Work/Education/Training Information"), {
        [t("Do you belong to a tribe or a clan?")]: finalData.clanTribe,
        [t("Tribe or Clan Name")]: finalData.clanName,
        [t("Tribe or Clan Language Name")]: finalData.clanLanguageName,
        [t("Traveled Country/region")]: finalData.traveledCountry,
        // [t("Explain your Specialized Skills")]: finalData.clanName,
  [t("Have you traveled to any countries/regions within the last five years?")]: finalData.traveledCountries,
  [t("Have you belonged to, contributed to, or worked for any professional, social, or charitable organization?")]: finalData.belongedOrganization,
  [t("Do you have any specialized skills or training, including firearms, explosives, nuclear, biological, or chemical experience?")]: finalData.specializedSkills,
  [t("Have you ever served in the military?")]: finalData.militaryService,
  [t("Have you ever been involved in an armed conflict?")]: finalData.armedConflict,
  // [t("Country/Region")]: detail.countryOrRegion,
  // [t("Branch of Service")]: detail.branchOfService,

      });
      addSection(t("Security and Background: Part 1"), {
        [t("Do you have a communicable disease of public health significance?")]: finalData.communicableDisease,
        [t("Explain Communicable Disease")]: finalData.communicableDiseaseEver,
        [t("Do you have a mental or physical disorder that poses or is likely to pose a threat to the safety or welfare of yourself or others?")]: finalData.physicalDisorder,
        [t("Explain Physical Disorder")]: finalData.physicalDisorderEver,
        [t("Are you or have you ever been a drug abuser or addict?")]: finalData.drugAddict,
        [t("Explain Your Drug Abuser And Addict")]: finalData.drugAddictEver
      });
      addSection(t("Security and Background: Part 2"), {
        [t("Have you ever been arrested or convicted for any offense or crime, even though subject of a pardon, amnesty, or other similar action?")]: finalData.arrestedConvicted,
        [t("Explain Arrested Convicted")]: finalData.arrestedConvictedOffense,
        [t("Have you ever violated, or engaged in a conspiracy to violate, any law relating to controlled substances?")]: finalData.violationEngagement,
        [t("Explain Violation Engagement")]: finalData.violationEngagementConspiracy,
        [t("Are you coming to the United States to engage in prostitution or unlawful commercialized vice or have you been engaged in prostitution or procuring prostitutes within the past 10 years?")]: finalData.comingToUSA,
        [t("Explain Engaged in prostitution")]: finalData.comingToUSAEngaged,
        [t("Have you ever been involved in, or do you seek to engage in, money laundering?")]: finalData.moneyLaundering,
        [t("Explain Involvement In Money Laundering")]: finalData.moneyLaunderingInvolvement,
        [t("Have you ever committed or conspired to commit a human trafficking offense in the United States or outside the United States?")]: finalData.humanTrafficking,
        [t("Explain Human Trafficking")]: finalData.humanTraffickingCommitted,
        [t("Have you ever knowingly aided, abetted, assisted or colluded with an individual who has committed, or conspired to commit a severe human trafficking offense in the United States or outside the United States?")]: finalData.knowinglyAided,
        [t("Explain Knowingly Aided Abetted Assisted")]: finalData.knowinglyAidedAbetted,
        [t("Are you the spouse, son, or daughter of an individual who has committed or conspired to commit a human trafficking offense in the United States or outside the United States and have you within the last five years, knowingly benefited from the trafficking activities?")]: finalData.relationIndividual,
        [t("Explain Your trafficking offense in the United States or outside")]: finalData.relationIndividual,
      });

addSection(t("Security and Background: Part 3"), {
  [t("Do you seek to engage in espionage, sabotage, export control violations, or any other illegal activity while in the United States?")]: finalData.belongedOrganizationEngagement,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.terroristActivitySpouse,
  [t("Do you seek to engage in terrorist activities while in the United States or have you ever engaged in terrorist activities?")]: finalData.specializedSkillsEngage,
  [t("Have you ever or do you intend to provide financial assistance or other support to terrorists or terrorist organizations?")]: finalData.militaryServiceEver,
  [t("Are you a member or representative of a terrorist organization?")]: finalData.armedConflictMember,

  [t("Are you the spouse, son, or daughter of an individual who has engaged in terrorist activity, including providing financial assistance or other support to terrorists or terrorist organizations, in the last five years?")]: finalData.terroristActivity,
   [t("Have you ever ordered, incited, committed, assisted, or otherwise participated in genocide?")]: finalData.genocide,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.genocideParticipation,
  [t("Have you ever committed, ordered, incited, assisted, or otherwise participated in torture?")]: finalData.torture,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.tortureParticipation,
  [t("Have you committed, ordered, incited, assisted, or otherwise participated in extrajudicial killings, political killings, or other acts of violence?")]: finalData.violence,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.violenceParticipation,
  [t("Have you ever engaged in the recruitment or the use of child soldiers?")]: finalData.recruitment,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.recruitmentSoldiers,
  [t("Have you, while serving as a government official, been responsible for or directly carried out, at any time, particularly severe violations of religious freedom?")]: finalData.servingGovernmentOfficial,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.servingGovernmentOfficial1,
  [t("Have you ever been directly involved in the establishment or enforcement of population controls forcing a woman to undergo an abortion against her free choice or a man or a woman to undergo sterilization against his or her free will?")]: finalData.involvedInEstablishment,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.involvedInEstablishmentDirectly,
  [t("Have you ever been directly involved in the coercive transplantation of human organs or bodily tissue?")]: finalData.coerciveTransplantation,
  [t("Explain Knowingly Aided Abetted Assisted")]: finalData.coerciveTransplantationDirectly,
});
addSection(t("Security and Background: Part 4"), {
  [t("Have you ever sought to obtain or assist others to obtain a visa, entry into the United States, or any other United States immigration benefit by fraud or willful misrepresentation or other unlawful means?")]: finalData.everSought,
  [t("Explain Visa Fraud")]: finalData.everSoughtObtain,
  [t("Have you ever been removed or deported from any country?")]: finalData.removedDeported,
  [t("Explain Removal or Deportation")]: finalData.removedDeportedFrom
});
addSection(t("Security and Background: Part 5"), {
  [t("Have you ever withheld custody of a U.S. citizen child outside the United States from a person granted legal custody by a U.S. court?")]: finalData.withheldCustody,
  [t("Explain Withheld Custody")]: finalData.withheldCustodyUs,
  [t("Have you voted in the United States in violation of any law or regulation?")]: finalData.violatedregulation,
  [t("Have you ever renounced United States citizenship for the purposes of avoiding taxation?")]: finalData.renounced,
  [t("Explain Renounced Citizenship")]: finalData.renouncedCitizenship
});
addSection(t("Upload Image"), () => {
  if (finalData.uploadedImage) {
    doc.setFontSize(14);
    const previousY = doc.autoTable.previous ? doc.autoTable.previous.finalY : 0;
    doc.text(t("Uploaded Image"), 10, previousY + 20 || 30);
    doc.addImage(finalData.uploadedImage, 'JPEG', 10, previousY + 30 || 40, 180, 160);
  }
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
