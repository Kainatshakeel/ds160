import React from "react";
import { Card, Avatar, Rate, Button } from "antd";
import "../../style/home/UserProfile.scss";
import { images } from "../../assets";
import { IoLocationOutline } from "react-icons/io5";
import { ArrowRightOutlined } from "@ant-design/icons";
const { Meta } = Card;
const Profile = () => {
  return (
    <>

    <Card className="user-profile" bordered={false}>
      <Meta
        avatar={<Avatar src={images.avatorImg} size={60} shape="square" />}
        title="James Daniel"
        description={
          <>
            <p>Open Until 4:00</p>
           <span> <IoLocationOutline /></span> <span>195 min</span>
           <br></br>
          </>
        }
      />
      <Rate style={{marginTop:"10px"}} disabled defaultValue={5} /> <span>5.2 (600 reviews)</span>
      <p>
        The Edge Calendar Page is a yearly calendar designed for users to view
        and keep track of events posted by all subscribers. It aims to ensure
        that no one misses any important events. Subscribers can post their
        events, making them visible to everyone who accesses the calendar. This
        feature promotes community engagement and helps users stay informed
        about upcoming activities, ensuring they don't overlook any significant
        dates or gatherings.<Button type="link">
                                Read more.....
                            </Button>
      </p>
    </Card>
    </>
  );
};

export default Profile;
