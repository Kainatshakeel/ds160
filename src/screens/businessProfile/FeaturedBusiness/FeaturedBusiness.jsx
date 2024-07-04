import React from 'react';
import { Row, Col, Card, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { images } from '../../../assets';
import "../../../style/home/FeaturedBusiness.scss";

const FeaturedBusiness = () => {
    const cardData = [
        {
            title: "Exclusive Coffee Beans",
            description: "Discover our unique selection of coffee beans sourced from around the world.",
            image: images.FeaturedBusiness 
        },
        {
            title: "Exclusive Coffee Beans",
            description: "Discover our unique selection of coffee beans sourced from around the world.",
            image: images.FeaturedBusiness
        },
        {
            title: "Exclusive Coffee Beans",
            description: "Discover our unique selection of coffee beans sourced from around the world.",
            image: images.FeaturedBusiness
        },
    ];

    return (
        <>
        <div className='FeaturedBusiness-Main'>
            <h1>Featured Business</h1>
            <Row gutter={[16, 16]} justify="center">
                {cardData.map((card, index) => (
                    <Col key={index} xs={24} sm={24} md={12} lg={8}>
                        <Card
                            className='card-feature-buiness'
                            hoverable
                            cover={<img alt={card.title} src={card.image} />}
                        >
                            <h2>{card.title}</h2>
                            <p>{card.description}</p>
                            <Button type="link" icon={<ArrowRightOutlined />}>
                                Learn More
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
        </>
    );
}

export default FeaturedBusiness;
