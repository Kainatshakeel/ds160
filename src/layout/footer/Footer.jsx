import React from 'react';
import "../../style/home/footer.scss";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footers() {
  const socialIcons = [
    <FaFacebookF key="facebook" style={{ fontSize: "25px", cursor: "pointer" }} />,
    <FaInstagram key="instagram" style={{ fontSize: "25px", cursor: "pointer" }} />,
    <FaLinkedinIn key="linkedin" style={{ fontSize: "25px", cursor: "pointer" }} />,
    <FaTwitter key="twitter" style={{ fontSize: "25px", cursor: "pointer" }} />
  ];

  return (
    <div className='Footers'>
      <h1>GET IN TOUCH</h1>
      <div className='footer-links'>
        <p><a href="/about" className='footer-link'>About</a></p>
        <p><a href="/privacy-policy" className='footer-link'>Privacy Policy</a></p>
        <p><a href="/terms-and-conditions" className='footer-link'>Terms and Conditions</a></p>
      </div>
      <div className='inner-icons' style={{ width: "200px", display: "flex", justifyContent: "space-around",  }}>
        {socialIcons.map(icon => icon)}
      </div>
    </div>
  );
}
