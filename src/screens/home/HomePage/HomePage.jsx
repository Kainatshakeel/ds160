import React, { useEffect, useState } from "react";
import { Row, Col, Card, Button } from "antd";
import { images } from "../../../assets";
import "../../../style/home/HomePage.scss";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const { Meta } = Card;
const imageList = [
  {
    name: "Philippines Facts for Kids",
    img: images.logo,
    description: "In this section you’ll learn about the Philippines. You’ll learn where it is, their current population, what language is spoken there and other Philippines facts."
  },
  {
    name: "Poland Facts for Kids",
    img: images.sectionSideImg,
    description: "In this section you’ll learn about the Poland. You’ll learn where Poland is, their current population, what language is spoken there and other Poland facts."
  },
  {
    name: "Panama Facts for Kids",
    img: images.section,
    description: "In this section you’ll learn about Panama. You’ll learn where Panama is, the current population of Panama, what language is spoken in Panama and other Panama facts."
  },
  {
    name: "North America Facts for Kids",
    img: images.sectionSideImg,
    description: "In this section you’ll learn about North America. You’ll learn about the countries that make up North America, their populations, and other interesting facts."
  },
  {
    name: "Ad Facts for Kids",
    img: images.section,
    description: "In this section you’ll learn about the country Ad. You’ll learn where it is, their current population, and other interesting facts about Ad."
  },
  {
    name: "Avatar Facts for Kids",
    img: images.avatorImg,
    description: "In this section you’ll learn about Avatar. You’ll learn where it is, their current population, and other interesting facts about Avatar."
  },
  {
    name: "Icon 1 Facts for Kids",
    img: images.icon1Home,
    description: "In this section you’ll learn about Icon 1. You’ll learn where it is, their current population, and other interesting facts about Icon 1."
  },
  {
    name: "Icon 2 Facts for Kids",
    img: images.icon2Home,
    description: "In this section you’ll learn about Icon 2. You’ll learn where it is, their current population, and other interesting facts about Icon 2."
  },
  {
    name: "Armenia Facts for Kids",
    img: images.icon3Home,
    description: "In this section you’ll learn about Armenia. You’ll learn where it is, their current population, what language is spoken there and other Armenia facts."
  },
  {
    name: "Australia Facts for Kids",
    img: images.icon4Home,
    description: "In this section you’ll learn about Australia. You’ll learn where it is, their current population, what language is spoken there and other Australia facts."
  },
  {
    name: "Algeria Facts for Kids",
    img: images.icon5Home,
    description: "In this section you’ll learn about Algeria. You’ll learn where it is, their current population, what language is spoken there and other Algeria facts."
  },
  {
    name: "Albania Facts for Kids",
    img: images.icon6Home,
    description: "In this section you’ll learn about Albania. You’ll learn where it is, their current population, what language is spoken there and other Albania facts."
  },
];

const languageFlags = {
  en: images.flagEnglishIcon,
  fr: images.flagFrenchIcon,
  es: images.flagSpanishIcon,
  de: images.flagGermanIcon,
};
 

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [language, setLanguage] = useState('en');
  // const language = location.state?.language || 'en';
  useEffect(() => {
    const selectedLanguage = location.state?.language || localStorage.getItem("selectedLanguage") || 'en';
    setLanguage(selectedLanguage);
  }, [location]);

  return (
    <div className="home-container">

      <div className="solution-section">
        <div className="solution-content">
          <h1>#1 Solution & Development Company</h1>
          <p>
          {t("solutionanddevelopment")}
          </p>
          <Button
            className="learn-more-button"
            type="primary"
            size="large"
            onClick={() => navigate("/form")}
          >
            {t("applyForB1B2")}
            <img
              src={languageFlags[language]}
              alt="Language"
              style={{ width: '40px', marginLeft: '20px' }}
            />
          </Button>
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
                <Meta title={item.name} description={item.description} />
                <Button type="primary" size="small" className="learn-more-button" style={{margin:"",justifyContent:"center"}}>
                  {item.name}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default HomePage;
