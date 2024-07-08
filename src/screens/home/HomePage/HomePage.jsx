import React from 'react';
import { Row, Col, Card, Button } from 'antd';
import { images } from '../../../assets';
import '../../../style/home/HomePage.scss';
import { useNavigate } from 'react-router-dom';

const { Meta } = Card;
const imageList = [
    { name: 'Asia', img: images.logo },
    { name: 'North America', img: images.sectionSideImg },
    { name: 'Ad', img: images.section },
    { name: 'Avatar', img: images.avatorImg },
    { name: 'Icon 1', img: images.icon1Home },
    { name: 'Icon 2', img: images.icon2Home },
    { name: 'Armenia Flag', img: images.icon3Home },
    { name: 'Australia', img: images.icon4Home },
    { name: 'Algeria', img: images.icon5Home },
    { name: 'Albania', img: images.icon6Home },
  ];
  
  const Home = () => {
    const navigate = useNavigate()
    return (
      <div className="home-container">
        <div className="hero-section">
          <h1>Welcome to Our Website</h1>
          <p>Your gateway to exploring the world through beautiful images.</p>
          <Button type="primary" size="large" onClick={()=> navigate("/")}>Get Started</Button>
        </div>
  
        <div className="features-section">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8}>
              <Card hoverable className="feature-card">
                <Meta title="High Quality" description="Experience the best quality images from around." />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card hoverable className="feature-card">
                <Meta title="Diverse Categories" description="Explore a wide range of categories and topics." />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card hoverable className="feature-card">
                <Meta title="User Friendly" description="Easily navigate and find what you're looking for." />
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
                  <Meta title={item.name} />
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    );
  };
  
  export default Home;