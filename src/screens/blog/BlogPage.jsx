import React from 'react';
import { Row, Col, Card, Avatar } from 'antd';
import { useTranslation } from 'react-i18next';
import '../../style/blog/BlogPage.scss';

const { Meta } = Card;

const BlogPage = () => {
  const { t } = useTranslation();

  const blogs = [
    {
      title: t("blogTitle1"),
      description: t("blogDescription1"),
      author: t("author1"),
      date: "June 30, 2024",
      image: "https://via.placeholder.com/400x200",
      avatar: "https://via.placeholder.com/50",
    },
    {
      title: t("blogTitle2"),
      description: t("blogDescription2"),
      author: t("author2"),
      date: "June 29, 2024",
      image: "https://via.placeholder.com/400x200",
      avatar: "https://via.placeholder.com/50",
    },
    {
      title: t("blogTitle3"),
      description: t("blogDescription3"),
      author: t("author3"),
      date: "June 28, 2024",
      image: "https://via.placeholder.com/400x200",
      avatar: "https://via.placeholder.com/50",
    },
    // Add more blog posts as needed
  ];

  return (
    <div className="blog-container">
      <div className="hero-section">
        <h1>{t("blogTitle")}</h1>
        <p>{t("blogDescription")}</p>
      </div>
      <div className="blog-section">
        <Row gutter={[16, 16]}>
          {blogs.map((blog, index) => (
            <Col xs={24} sm={12} md={8} lg={6} key={index}>
              <Card
                hoverable
                cover={<img alt={blog.title} src={blog.image} />}
                className="blog-card"
              >
                <Meta
                  avatar={<Avatar src={blog.avatar} />}
                  title={blog.title}
                  description={
                    <>
                      <p>{blog.description}</p>
                      <p className="blog-meta">
                        <span>{blog.author}</span> | <span>{blog.date}</span>
                      </p>
                    </>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default BlogPage;
