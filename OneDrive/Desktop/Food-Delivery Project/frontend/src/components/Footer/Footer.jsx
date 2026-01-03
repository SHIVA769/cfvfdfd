import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                {/* { <p>
        HungryHub is a trusted online food delivery platform dedicated to bringing your favorite meals straight to your doorstep. 
        We partner with top-rated restaurants to ensure every dish is fresh, flavorful, and prepared with the highest quality standards. 
        With quick delivery, secure payments, and exceptional customer service, HungryHub makes your dining experience convenient, enjoyable, and reliable — anytime, anywhere.
      </p>} */}
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 7719770296</li>
                    <li>Zomato56@gmail.com</li>
                </ul>
            </div>
           
        </div>
        <hr />
        <p className="footer-copyright">
            Copyright 2025 &copy;  Zomato - All Right Reserved.
        </p>
    </div>
  )
}

export default Footer