import React from "react";
import { Row, Col, Card, Form, Input, Button } from "antd";
import { useTranslation } from "react-i18next";
import "../../style/contact/ContactUs.scss";

const { TextArea } = Input;

const ContactUs = () => {
  const { t } = useTranslation();

  const onFinish = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="contact-us-container">
      <div className="hero-section">
        <h1>{t("contactUsTitle")}</h1>
        <p>{t("contactUsIntro")}</p>
      </div>

      <div className="form-section">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card className="contact-card">
              <h2>{t("getInTouch")}</h2>
              <Form
                name="contact"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                layout="vertical"
              >
                <Form.Item
                  name="name"
                  label={t("name")}
                  rules={[{ required: true, message: t("nameRequired") }]}
                >
                  <Input />
                </Form.Item>
                <Form.Item
                  name="email"
                  label={t("email")}
                  rules={[{ required: true, message: t("emailRequired") }]}
                >
                  <Input />
                </Form.Item>
                <Form.Item
                  name="message"
                  label={t("message")}
                  rules={[{ required: true, message: t("messageRequired") }]}
                >
                  <TextArea rows={4} />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit" style={{padding:"1px"}}>
                    {t("sendMessage")}
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="info-card">
              <h2>{t("contactInfo")}</h2>
              <p>{t("address")}</p>
              <p>{t("phone")}</p>
              <p>{t("email")}</p>
              <h2>{t("officeHours")}</h2>
              <p>{t("hours")}</p>
            </Card>
          </Col>
        </Row>
      </div>

      <div className="map-section">
        <iframe
          title="Company Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509454!2d144.956054315504!3d-37.81627974202192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577e09df1b85b0!2sGoogle!5e0!3m2!1sen!2sus!4v1602817772847!5m2!1sen!2sus"
          allowFullScreen=""
          aria-hidden="false"
          tabIndex="0"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
