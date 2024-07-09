import React, { useState, useEffect } from "react";
import {
  MenuOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLanguage } from '@fortawesome/free-solid-svg-icons';
import { Button, Drawer, Input, Menu, Select } from "antd";
import { useNavigate } from "react-router-dom";
import "../../style/home/header.scss";
import { useTranslation } from "react-i18next";
import { dispatchlanguage } from "../../redux/reduxSlice/languageSlice";
import i18next from "../../services/i18next";
import { useDispatch, useSelector } from "react-redux";
import { images } from "../../assets";

const { Item } = Menu;
const { Option } = Select;

export default function Headers() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState("HOME");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const language = useSelector((state) => state.lang.language);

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
    if (e.key === "HOME") {
      navigate("/");
    } else {
      navigate(`/${e.key.toLowerCase().replace(" ", "-")}`);
    }
  };

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const onCloseDrawer = () => {
    setDrawerVisible(false);
  };

  const handleLanguageChange = (value) => {
    dispatch(dispatchlanguage(value));
    i18n.changeLanguage(value);
  };

  return (
    <header className="main-navbar">
      <div className="container-navbar">
        <div className="navbar-left">
          {isMobile && (
            <div className="menu-icon" onClick={showDrawer}>
              <MenuOutlined
                style={{ fontSize: "25px", color: "rgb(43, 172, 228)" }}
              />
            </div>
          )}
          <div className="navbar-brand">
            <img
              src={images.mainlogowhite}
              alt="Website Logo"
              className="logo"
              style={{ width: "80px", height: "65px", marginTop: "15px" }}
            />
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
              <Item key="HOME">{t("home")}</Item>
              <Item key="ABOUT US">{t("aboutus")}</Item>
              <Item key="CONTACT">{t("contact")}</Item>
              <Item key="BLOGS">{t("blog")}</Item>
              <Item key="FAQ">{t("faq")}</Item>
            </Menu>
          </div>
        )}
        <div className="navbar-action">
          <div className="search-wrapper">
            <Input
              placeholder={t("search")}
              suffix={<SearchOutlined />}
              className="search-input"
            />
          </div>
          <Select
            className="language-select"
            value={language}
            style={{ width: 120 }}
            suffixIcon={<img src={images.languageIcon} alt="Language" style={{ width: '20px', height: '20px' }} />}

            onChange={handleLanguageChange}
          >
            <Option value="en">English</Option>
            <Option value="fr">French</Option>
            <Option value="es">Spanish</Option>
            <Option value="de">German</Option>
          </Select>
          <Button
            type="primary"
            className="login-btn"
            onClick={() => navigate("/form")}
          >
            {t("proceed")}
          </Button>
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
          <Item key="HOME" onClick={() => navigate("/")}>
            {t("home")}
          </Item>
          <Item key="ABOUT US">{t("aboutus")}</Item>
          <Item key="CONTACT">{t("contact")}</Item>
          <Item key="BLOGS">{t("blog")}</Item>
          <Item key="FAQ">{t("faq")}</Item>
        </Menu>
      </Drawer>
    </header>
  );
}
