import React from 'react';
import "../../style/home/footer.scss";
import { useNavigate } from 'react-router-dom';
export default function Footers() {
const navigate = useNavigate()

  return (
    <div className='Footers'>
      <h1>GET IN TOUCH</h1>
      <div className='footer-links'>
        <p><a href="/about-us" className='footer-link' onClick={()=> navigate('/about-us')}>About</a></p>
        <p><a href="/privacy-policy" className='footer-link'>Privacy Policy</a></p>
        <p><a href="/terms-and-conditions" className='footer-link'>Terms and Conditions</a></p>
      </div>
    </div>
  );
}
