import React from "react";
// import { Card, Button, Typography, Space, Divider, Row, Col, Icon } from 'antd';
import "../../style/home/BusinessCard.scss";
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Divider,
  Row,
  Space,
  Typography,
} from "antd";
import {
  PictureOutlined,
  SaveOutlined,
  StarOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { IoIosInformationCircle, IoMdCall } from "react-icons/io";
import { FiDollarSign } from "react-icons/fi";
import { BsChatRightText } from "react-icons/bs";
import { CiCalendar, CiParking1, CiShoppingTag } from "react-icons/ci";
import { TinyColor } from "@ctrl/tinycolor";
import { VscPin } from "react-icons/vsc";
import { LuArrowDownRightSquare } from "react-icons/lu";
const { Title, Text } = Typography;
const BusinessCard = () => {
  const colors1 = ["#6253E1", "#04BEFE"];
  const getHoverColors = (colors) =>
    colors.map((color) => new TinyColor(color).lighten(5).toString());
  return (
    <div className="business-card">
      <Space direction="vertical" style={{ width: "100%" }}>
        <div style={{ display: "flex" }}>
          <div className="main-write">
            <Space className="actions" align="center">
              <Button type="primary" icon={<StarOutlined />}>
                Write a review
              </Button>
              <Button
                icon={<PictureOutlined style={{ color: "primary" }} />}
                style={{ color: "primary" }}
              >
                Add a Photo
              </Button>
              <Button icon={<UploadOutlined />}>Share</Button>
              <Button icon={<SaveOutlined />}>Save</Button>
            </Space>
            <Divider />

            <Title style={{ marginLeft: "30px" }} level={4}>
              Highlights from the Business
              <IoIosInformationCircle
                style={{
                  marginLeft: "5px",
                  fontSize: "20px",
                  color: "#3c9afb",
                }}
              />
            </Title>
            <div className="highlights">
              <div className="highlight-item">
                <BsChatRightText className="icon" />
                <Text>Speaks Mandarin</Text>
              </div>
              <div className="highlight-item">
                <BsChatRightText className="icon" />

                <Text>Speaks Spanish</Text>
              </div>
              <div className="highlight-item">
                <FiDollarSign className="icon" />
                <Text>Free estimates</Text>
              </div>
              <div className="highlight-item">
                <CiShoppingTag className="icon" />
                <Text>Discounts available</Text>
              </div>
              <div className="highlight-item">
                <CiParking1 className="icon" />
                <Text>Free parking</Text>
              </div>
            </div>
            <Divider />

            <Title style={{ marginLeft: "30px" }} level={4}>
              Services Offered
            </Title>

            <div className="highlights">
              <div className="highlight-item">
                <Text style={{ display: "flex" }}>
                  Services Toyota{" "}
                  <h4 className="link-change"> in 116 reviews</h4>
                </Text>
              </div>
              <div className="highlight-item">
                <Text style={{ display: "flex" }}>
                  Hybrid Car Repair<h4 className="link-change">in 2 reviews</h4>
                </Text>
              </div>
              <div className="highlight-item">
                <Text>Services Scion</Text>
              </div>
            </div>
            <Divider />
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", width: "300px" }}
          >
            <Space direction="vertical">
              <Card className="card-bussincesCard">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-evenly",
                    marginTop: "10px",
                  }}
                >
                  {" "}
                  <CiCalendar
                    style={{ color: "#3c9afb ", fontSize: "30px" }}
                  />{" "}
                  <h4 style={{ margin: "4px" }}>Schedule Appointment Online</h4>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "5px",
                  }}
                >
                  <ConfigProvider
                    theme={{
                      components: {
                        Button: {
                          colorPrimary: `linear-gradient(135deg, ${colors1.join(
                            ", "
                          )})`,
                          colorPrimaryHover: `linear-gradient(135deg, ${getHoverColors(
                            colors1
                          ).join(", ")})`,
                          lineWidth: 0,
                        },
                      },
                    }}
                  >
                    <Button type="primary" size="large" shape="round">
                      Subscribe Now
                    </Button>
                  </ConfigProvider>
                </div>
                {/* <p>Card content</p>
                                <p>Card content</p>
                                <p>Card content</p> */}
              </Card>
            </Space>

            {/* <Divider /> */}

            <Space direction="vertical" size="small" className="contact-info">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text style={{ color: "#3c9afb", fontSize: "17px" }}>
                  citytoyota.com
                </Text>
                <VscPin style={{ color: "#3c9afb", fontSize: "25px" }} />
              </div>
              <Divider />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text style={{ color: "#3c9afb", fontSize: "17px" }}>
                  (650) 744-2913
                </Text>
                <IoMdCall style={{ color: "#3c9afb", fontSize: "25px" }} />
              </div>

              <Divider />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Text style={{ color: "#3c9afb", fontSize: "17px" }}>
                  255 San Pedro Rd Daly City, CA 94014
                </Text>

                <LuArrowDownRightSquare
                  style={{ color: "#3c9afb", fontSize: "25px" }}
                />
              </div>
              <Divider />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "5px",
                }}
              >
                <ConfigProvider
                  theme={{
                    components: {
                      Button: {
                        colorPrimary: `linear-gradient(135deg, ${colors1.join(
                          ", "
                        )})`,
                        colorPrimaryHover: `linear-gradient(135deg, ${getHoverColors(
                          colors1
                        ).join(", ")})`,
                        lineWidth: 0,
                      },
                    },
                  }}
                >
                  <Button type="primary" size="large" shape="round">
                    Suggest an edit
                  </Button>
                </ConfigProvider>
              </div>
            </Space>
          </div>
        </div>
      </Space>
    </div>
  );
};

export default BusinessCard;
