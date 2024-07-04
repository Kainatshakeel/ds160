// src/components/Headers.js
import React, { useState, useEffect } from "react";
import "../../style/home/header.scss";
import { images } from "../../assets";
import { Button, Drawer, Input, Menu } from "antd";
import { MenuOutlined, SearchOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";

const { Item } = Menu;

export default function Headers() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState("HOME");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 750);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleClick = (e) => {
    setCurrent(e.key);
    setDrawerVisible(false);
    navigate(`/${e.key.toLowerCase().replace(' ', '-')}`);
  };

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const onCloseDrawer = () => {
    setDrawerVisible(false);
  };

  return (
    <header className="main-navbar">
      <div className="container-navbar">
        <div className="navbar-left">
          {isMobile && (
            <div className="menu-icon" onClick={showDrawer}>
              <MenuOutlined style={{ fontSize: "25px", color: "rgb(43, 172, 228)" }} />
            </div>
          )}
          <div className="navbar-brand">
            <img  alt="Website Logo" className="logo" />
          </div>
        </div>
        {!isMobile && (
          <div className="navbar-nav">
            <Menu
              onClick={handleClick}
              selectedKeys={[current]}
              mode="horizontal"
              className="nav-list"
            >
              <Item key="HOME">Home</Item>
              <Item key="ABOUT US">ABOUT US</Item>
              <Item key="CONTACT">Contact</Item>
              <Item key="BLOGS">Blogs</Item>
              <Item key="FAQ">FAQ</Item>
            </Menu>
          </div>
        )}
        <div className="navbar-action">
          <div className="search-wrapper">
            <Input
              placeholder="Search"
              suffix={<SearchOutlined />}
              className="search-input"
            />
          </div>
          <Button type="primary" className="login-btn">Proceed</Button>
        </div>
      </div>
      {/* Drawer for responsive menu */}
      <Drawer
        title="Menu"
        placement="left"
        closable={true}
        onClose={onCloseDrawer}
        visible={drawerVisible}
        className="mobile-drawer"
      >
        <Menu
          onClick={handleClick}
          selectedKeys={[current]}
          mode="vertical"
          className="nav-list"
        >
          <Item key="HOME">Home</Item>
          <Item key="ABOUT US">ABOUT US</Item>
          <Item key="CONTACT">Contact</Item>
          <Item key="BLOGS">Blogs</Item>
          <Item key="FAQ">FAQ</Item>
        </Menu>
      </Drawer>
    </header>
  );
}
