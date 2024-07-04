import React from 'react'
import "../../../style/home/EdgeBusiness.scss"
import { Avatar } from 'antd';
import { Card } from 'antd';
import { images } from '../../../assets';
import { Rate } from 'antd';
export default function EdgeBusiness() {
    return (
        <div className='EdgeBusiness-main'>
            <div className='EdgeBusiness-inner'>
                <div className='anvtar-div-Bussiness'>
                    <img className='avatar-image'  src={images.avatorImg} alt='avatar' style={{ width:"120px", height:"120px"}}/>
                    <Card
                        title="Jose Antonio MontásJose Antonio Montás"
                        // extra={<a href="#">More</a>}
                        style={{
                            width: 400,
                            height: 120,
                        }}
                    >
                        <h4 className='card-heading-h4'>
                            CEO, Edge Businesses Platform
                        </h4>
                        <h5 className='card-heading-h4'>
                            Johannesburg, South Africa
                        </h5>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Rate defaultValue={4.8} />
                            <span>4.8 (73)</span>
                        </div>
                    </Card>
                </div>
                <h2>
                    Edge Businesses
                </h2>
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum
                </p>
            </div>
        </div>
    )
}
