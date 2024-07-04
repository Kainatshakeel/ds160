import React from 'react'
// import './_boost-section.scss';
// import "../../../style/home/profileBanner.scss"
import "../../../style/home/profileBanner.scss"
// import "../../../style/"
import { images } from '../../../assets';
import { IoIosInformationCircle } from "react-icons/io";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
export default function ProfileBanner() {
    const { Search } = Input;
    const onSearch = (value, _e, info) => console.log(info?.source, value);
    return (
        <div>
            <section className="boost-section">
                <div className='sectionSideimg'>
                    <img src={images.sectionSideImg} alt="" />
                </div>
                <div className='search-div'>
                    <Input
                        className='seavh-div-input'
                        placeholder=" Search"
                        onSearch={onSearch}
                        suffix={<SearchOutlined />}
                    />
                </div>
                <div className='best-event-div'>
                    <div className='content-div'>
                        <div className='best-event-headingg'>
                            <h1>
                                Best Events Visit Here
                            </h1>
                            <div className='Claimed-div'>
                                <div className='inner-claimed-div'>
                                    <AiOutlineCheckCircle className='icon-blue-tick' />
                                    <h3>Claimed</h3>
                                </div>
                                <h3>
                                    Car Dealers, Auto Repair, Car Rental
                                </h3>
                            </div>
                            <div className='open-time-div'>
                                <h3>
                                    Open
                                </h3>
                                <h4>
                                    Open 7:00 AM - 8:00 PM
                                </h4>
                                <IoIosInformationCircle style={{ marginLeft: "20px", marginTop: "22px", fontSize: "20px", color: "#3c9afb" }} />
                                <h3 style={{ marginLeft: "20px" }}>
                                    Hours updated over 3 months

                                </h3 >
                            </div>
                            <div>
                            </div>
                        </div>
                        <div className='best-event-heading'>
                            <img src={images.topBoostImg} alt="" />
                        </div>
                    </div>

                </div>
                <div className='sectionleftSideImg'>
                    <img src={images.sectionrightsideImg} alt="" />
                </div>
            </section>
        </div>
    )
}
