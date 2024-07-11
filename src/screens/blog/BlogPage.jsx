import React from 'react';
import { Row, Col, Card, Button } from 'antd';
import { useTranslation } from 'react-i18next';
import '../../style/blog/BlogPage.scss';
import { useNavigate } from 'react-router-dom';
import { images } from "../../assets";

const { Meta } = Card;

const blogPosts = [
  {
    title: "Rumi - Poet of Joy and Love",
    author: "By Julie Yeros",
    img: images.blog1, // Use images.blog1
    description: "Rumi Poet of Joy and Love by Rashin Kheiriyeh is a captivating picture book that introduces readers to the 13th-century Persian mystic and poet, Rumi.",
    readMoreLink: "#"
  },
  {
    title: "Ganesha Goes Green Book Review & Activities",
    author: "By Julie Yeros",
    img: images.blog2, // Use images.blog2
    description: "Lakshmi Thamizhmani's Ganesha Goes Green is a beautiful picture book introducing young readers to the importance of environmental consciousness through the beloved Hindu deity, Ganesha.",
    readMoreLink: "#"
  },
  {
    title: "Rumi - Poet of Joy and Love",
    author: "By Julie Yeros",
    img: images.blog3, // Use images.blog1
    description: "Rumi Poet of Joy and Love by Rashin Kheiriyeh is a captivating picture book that introduces readers to the 13th-century Persian mystic and poet, Rumi.",
    readMoreLink: "#"
  },
  {
    title: "Ganesha Goes Green Book Review & Activities",
    author: "By Julie Yeros",
    img: images.blog4, // Use images.blog2
    description: "Lakshmi Thamizhmani's Ganesha Goes Green is a beautiful picture book introducing young readers to the importance of environmental consciousness through the beloved Hindu deity, Ganesha.",
    readMoreLink: "#"
  },
  {
    title: "Rumi - Poet of Joy and Love",
    author: "By Julie Yeros",
    img: images.blog5, // Use images.blog1
    description: "Rumi Poet of Joy and Love by Rashin Kheiriyeh is a captivating picture book that introduces readers to the 13th-century Persian mystic and poet, Rumi.",
    readMoreLink: "#"
  },
  {
    title: "Ganesha Goes Green Book Review & Activities",
    author: "By Julie Yeros",
    img: images.blog6, // Use images.blog2
    description: "Lakshmi Thamizhmani's Ganesha Goes Green is a beautiful picture book introducing young readers to the importance of environmental consciousness through the beloved Hindu deity, Ganesha.",
    readMoreLink: "#"
  },
  {
    title: "Rumi - Poet of Joy and Love",
    author: "By Julie Yeros",
    img: images.blog7, // Use images.blog1
    description: "Rumi Poet of Joy and Love by Rashin Kheiriyeh is a captivating picture book that introduces readers to the 13th-century Persian mystic and poet, Rumi.",
    readMoreLink: "#"
  },
  {
    title: "Ganesha Goes Green Book Review & Activities",
    author: "By Julie Yeros",
    img: images.blog2, // Use images.blog2
    description: "Lakshmi Thamizhmani's Ganesha Goes Green is a beautiful picture book introducing young readers to the importance of environmental consciousness through the beloved Hindu deity, Ganesha.",
    readMoreLink: "#"
  },
];

const BlogPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="blog-container">
      <Row gutter={[16, 16]}>
        {blogPosts.map((post, index) => (
          <Col  xs={24} key={index} className="blog-post">
            <Card hoverable className="blog-card">
              <Meta
                title={post.title}
                description={<div className="post-content">
                  <p>{post.author}</p>
                  <img src={post.img} alt={post.title} className="post-image" />
                  <p>{post.description}</p>
                  <Button type="link" href={post.readMoreLink} className="read-more-button">Read More</Button>
                </div>}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default BlogPage;
