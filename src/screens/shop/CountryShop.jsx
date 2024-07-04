import React from 'react';
import { Pagination } from 'antd';
import "../../style/shop/countryshop.scss";

const data = [
  { region: "Asia", country: "Armenia", price: "10.40 $", imgSrc: "path/to/armenia-flag.jpg" },
  { region: "Asia", country: "Asia", price: "5.90 $", imgSrc: "path/to/asia-map.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  { region: "Oceania", country: "Australia", price: "3.70 $", imgSrc: "path/to/australia-flag.jpg" },
  // Add more items as needed
];

function CountryShop() {
  return (
    <div className="country-shop-container">
      <div className="country-cards">
        {data.map((item, index) => (
          <div className="country-card" key={index}>
            <div className="country-image" style={{ backgroundImage: `url(${item.imgSrc})` }}>
              <div className="price-tag">From 3.70 $</div>
            </div>
            <div className="country-info">
              <p className="region">{item.region}</p>
              <p className="country">{item.country}</p>
            </div>
          </div>
        ))}
      </div>
      <Pagination defaultCurrent={1} total={50} className="pagination" />
    </div>
  );
}

export default CountryShop;
