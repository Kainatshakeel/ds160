import React from 'react';
import { Breadcrumb, Dropdown, Menu, Row, Col } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import '../../style/shop/shop.scss';
import CountryShop from './CountryShop';
import { useNavigate } from 'react-router-dom';

const menu = (
  <Menu>
    <Menu.Item key="1">Default sorting</Menu.Item>
    <Menu.Item key="2">Sort by popularity</Menu.Item>
    <Menu.Item key="3">Sort by average rating</Menu.Item>
    <Menu.Item key="4">Sort by latest</Menu.Item>
    <Menu.Item key="5">Sort by price: low to high</Menu.Item>
    <Menu.Item key="6">Sort by price: high to low</Menu.Item>
  </Menu>
);

function Shop() {
    const navigate = useNavigate()
    
  return (
    <>
      <div className="shop-container">
        <Row justify="center" align="middle" className="shop-header">
          <Col xs={24} sm={12} md={8}>
            <Breadcrumb>
              <Breadcrumb.Item onClick={() => navigate("/")}>HOME</Breadcrumb.Item>
              <Breadcrumb.Item>SHOP</Breadcrumb.Item>
              <Breadcrumb.Item>PAGE-1</Breadcrumb.Item>
            </Breadcrumb>
          </Col>
          <Col xs={24} sm={12} md={8} className="shop-header-right">
            <span className="results-text">Showing 1-12 of 194 results</span>
            <Dropdown overlay={menu}>
              <button className="ant-dropdown-link" onClick={e => e.preventDefault()}>
                Default sorting <DownOutlined />
              </button>
            </Dropdown>
          </Col>
        </Row>
      </div>
      <CountryShop/>
    </>
  );
}

export default Shop;
