import React from "react";
import { Row, Col, Card } from "antd";
import { images } from "../../assets";
import "../../style/about/About.scss";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="about-us-container">
      <div className="hero-section">
        <h1>{t("aboutUsTitle")}</h1>
        <p>{t("aboutUsIntro")}</p>
      </div>

      <div className="mission-section">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card hoverable className="mission-card">
              <h2>{t("ourMissionTitle")}</h2>
              <p>{t("ourMissionDesc")}</p>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card hoverable className="mission-card">
              <h2>{t("ourVisionTitle")}</h2>
              <p>{t("ourVisionDesc")}</p>
            </Card>
          </Col>
        </Row>
      </div>

      <div className="team-section">
        <h2>{t("meetOurTeam")}</h2>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="team-card" cover={<img alt="Team Member" src={images.team1} />}>
              <Card.Meta title="John Doe" description="CEO" />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="team-card" cover={<img alt="Team Member" src={images.team2} />}>
              <Card.Meta title="Jane Smith" description="CTO" />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="team-card" cover={<img alt="Team Member" src={images.team3} />}>
              <Card.Meta title="Mike Johnson" description="Lead Developer" />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="team-card" cover={<img alt="Team Member" src={images.team4} />}>
              <Card.Meta title="Emily Davis" description="Designer" />
            </Card>
          </Col>
        </Row>
      </div>

      <div className="contact-section">
        <h2>{t("contactUsTitle")}</h2>
        <p>{t("contactUsDesc")}</p>
      </div>
    </div>
  );
};

export default About;
