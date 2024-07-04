import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card, Row, Col, Typography } from 'antd';
import { EnvironmentOutlined, EditOutlined } from '@ant-design/icons';
import '../../../style/home/LocationHours.scss';
import 'leaflet/dist/leaflet.css';

const { Title, Text } = Typography;

const LocationHours = () => {
    const position = [37.6879, -122.4702]; // Daly City coordinates

    return (
        <div>

        <Card className="location-hours-card">
            <Row>
                <Col span={12} className="map-col">
                    <MapContainer center={position} zoom={13} className="map">
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position}>
                            <Popup>255 San Pedro Rd, Daly City, CA 94014</Popup>
                        </Marker>
                    </MapContainer>
                </Col>
                <Col span={12} className="info-col">
                    <div className="info-section">
                        <div className="header">
                            <Title level={4}>Location & Hours</Title>
                            <EditOutlined className="edit-icon" />
                        </div>
                        <div className="address">
                            <EnvironmentOutlined />
                            <Text>255 San Pedro Rd, Daly City, CA 94014</Text>
                        </div>
                        <div className="hours">
                            <Text>Mon: 7:00 AM - 8:00 PM</Text>
                            <Text>Tue: 7:00 AM - 8:00 PM</Text>
                            <Text>Wed: 7:00 AM - 8:00 PM</Text>
                            <Text>Thu: 7:00 AM - 8:00 PM <span className="open-now">Open Now</span></Text>
                            <Text>Fri: 7:00 AM - 8:00 PM</Text>
                            <Text>Sat: 7:00 AM - 8:00 PM</Text>
                            <Text>Sun: 7:00 AM - 8:00 PM</Text>
                        </div>
                    </div>
                </Col>
            </Row>
        </Card>
        <div>
            
        </div>
        </div>
    );
};

export default LocationHours;
