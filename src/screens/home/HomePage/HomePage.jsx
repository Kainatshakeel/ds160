import React from "react";
import { Row, Col, Card, Button } from "antd";
import { images } from "../../../assets";
import "../../../style/home/HomePage.scss";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const { Meta } = Card;
const imageList = [
  { name: "Asia", img: images.logo },
  { name: "North America", img: images.sectionSideImg },
  { name: "Ad", img: images.section },
  { name: "Avatar", img: images.avatorImg },
  { name: "Icon 1", img: images.icon1Home },
  { name: "Icon 2", img: images.icon2Home },
  { name: "Armenia Flag", img: images.icon3Home },
  { name: "Australia", img: images.icon4Home },
  { name: "Algeria", img: images.icon5Home },
  { name: "Albania", img: images.icon6Home },
];

const HomePage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>{t("welcomeMessage")}</h1>
        <p>{t("gatewayMessage")}</p>
        <Button type="primary" size="large" onClick={() => navigate("/form")}>
          {t("applyForB1B2")}
        </Button>

      </div>
      <div className="solution-section">
        <div className="solution-content">
          <h1>#1 Solution & Development Company</h1>
          <p>
            We are an Information technology outsourcing website and mobile app
            Development Company. Innovation, technology, and design to build the
            most complex business solutions. Our specialized development team
            leads the perfect web and mobile app development solutions. We merge
            creative design with technical expertise to deliver unparalleled web
            and mobile app development services.
          </p>
          <Button className="learn-more-button">Learn More</Button>
        </div>

        <div className="stats-section">
          <div className="stat">
            <h2>100%</h2>
            <p>Satisfaction Guarantee</p>
          </div>
          <div className="images">
            <img src={images.mainlogo} alt="Solution" />
            <img src={images.mainlogowhite} alt="Happy Clients" />
          </div>
          <div className="stat">
            <h2>500+</h2>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>

      <div className="features-section">
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable className="feature-card">
              <Meta
                title={t("highQuality")}
                description={t("highQualityDesc")}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable className="feature-card">
              <Meta
                title={t("diverseCategories")}
                description={t("diverseCategoriesDesc")}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable className="feature-card">
              <Meta
                title={t("userFriendly")}
                description={t("userFriendlyDesc")}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className="images-section">
        <Row gutter={[16, 16]}>
          {imageList.map((item) => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.name}>
              <Card
                hoverable
                cover={<img alt={item.name} src={item.img} />}
                className="image-card"
              >
                <Meta title={t(item.name)} />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default HomePage;
