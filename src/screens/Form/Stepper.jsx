import React, { useState } from "react";
import { Steps, Button, Form } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Stepper.scss";
import { useTranslation } from "react-i18next";
import PersonalInfo from "./PersonalInformation/PersonalInfo";
import PersonalInfo2 from "./PersonalInformation/PersonalInfo2";
import Travel from "./Travel/Travel";
import TravelCompanions from "./Travelcompanions/TravelCompanions";
import PrevioususTravel from "./PreviousUsTravel/PrevioususTravel";
import AddressAndPhone from "./AddressAndPhone/AddressAndPhone";
import Passport from "./Passport/Passport";
import USContact from "./USConatct/USContact";
import Family from "./Family/Family";
import WorkEducationTraining from "./WorkEducationTraining/WorkEducationTraining";
import SecurityAndBackground from "./SecurityAndBackground/SecurityAndBackground";

const { Step } = Steps;

const Stepper = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({});
  const { t } = useTranslation();

  const steps = [
    {
      title: t("PersonalInfo"),
      content: <PersonalInfo form={form} />,
    },
    // {
    //   title: t("PersonalInfo2"),
    //   content: <PersonalInfo2 form={form} />,
    // },
    {
      title: t("Travel"),
      content: <Travel form={form} />,
    },
    {
      title: t("TravelCompanions"),
      content: <TravelCompanions form={form} />,
    },
    {
      title: t("Previous US Travel"),
      content: <PrevioususTravel form={form} />,
    },
    {
      title: t("Address and Phone"),
      content: <AddressAndPhone form={form} />,
    },
    {
      title: t("Passport"),
      content: <Passport form={form} />,
    },
    {
      title: t("Passport"),
      content: <Passport form={form} />,
    },
    {
      title: t("Family"),
      content: <Family form={form} />,
    },
    {
      title: t(" Work/Education/Training"),
      content: <WorkEducationTraining form={form} />,
    },
    {
      title: t("Security And Backround"),
      content: <SecurityAndBackground form={form} />,
    },

  ];

  const next = () => {
    form.validateFields().then((values) => {
      setFormData({ ...formData, ...values });
      setCurrent(current + 1);
    });
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = (values) => {
    const finalData = { ...formData, ...values };
    setFormData(finalData);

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
      [t("firstName")]: finalData.firstName,
      [t("lastName")]: finalData.lastName,
      [t("email")]: finalData.email,
      [t("phoneNumber")]: finalData.phoneNumber,
      [t("address")]: finalData.address,
      [t("city")]: finalData.city,
      [t("stateProvince")]: finalData.stateProvince,
      [t("zipPostalCode")]: finalData.zipPostalCode,
      [t("country")]: finalData.country,
    });

    addSection(t("Personal Information 2"), {
      [t("dob")]: finalData.dob?.format("YYYY-MM-DD"),
      [t("gender")]: finalData.gender,
      [t("nationality")]: finalData.nationality,
      [t("passportNumber")]: finalData.passportNumber,
      [t("issueDate")]: finalData.issueDate?.format("YYYY-MM-DD"),
      [t("expiryDate")]: finalData.expiryDate?.format("YYYY-MM-DD"),
      [t("placeOfIssue")]: finalData.placeOfIssue,
      [t("occupation")]: finalData.occupation,
      [t("companyName")]: finalData.companyName,
    });

    addSection(t("Travel"), {
      [t("emergencyContactName")]: finalData.emergencyContactName,
      [t("emergencyContactPhone")]: finalData.emergencyContactPhone,
      [t("emergencyContactEmail")]: finalData.emergencyContactEmail,
      [t("emergencyContactRelationship")]:
        finalData.emergencyContactRelationship,
      [t("healthInsuranceProvider")]: finalData.healthInsuranceProvider,
      [t("healthInsuranceNumber")]: finalData.healthInsuranceNumber,
      [t("knownAllergies")]: finalData.knownAllergies,
      [t("currentMedications")]: finalData.currentMedications,
      [t("additionalNotes")]: finalData.additionalNotes,
    });

    doc.save("form-data.pdf");
  };

  return (
    <>
      <div>
        <div style={{margin:"20px"}} >
          <Steps current={current} >
            {steps.map((item) => (
              <Step key={item.title} title={item.title} />
            ))}
          </Steps>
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
