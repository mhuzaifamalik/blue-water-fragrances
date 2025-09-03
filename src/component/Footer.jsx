import React from "react";
import { Row, Col } from "antd";
import { FaFacebookF, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import logo from "../images/logo.png";

function Footer() {
  return (
    <div className="bg-black">
      <div className="container mx-auto px-4">
        <footer className="bg-gradient-to-b from-white to-black text-white rounded-l-[42px] rounded-r-[42px]">
          <div className="max-w-7xl mx-auto px-4 py-10">
            <Row gutter={[32, 32]}>
              {/* Logo & Description */}
              <Col xs={24} md={6}>
                <div className="flex items-center space-x-2 mb-4">
                  <a href="/">
                    <img src={logo} alt="Logo" />
                  </a>
                </div>
                <p className="text-sm font-outfit text-black pt-4 pb-5">
                  Dive into a world of timeless elegance and fresh sophistication. 
                  Discover our signature scents crafted to leave a lasting impression.
                </p>
                <div className="flex space-x-4 mt-4">
                  <FaFacebookF className="hover:text-white cursor-pointer text-black text-[25px]" />
                  <FaInstagram className="hover:text-white cursor-pointer text-black text-[25px]" />
                </div>
              </Col>

              {/* Main Links */}
              <Col xs={24} md={6}>
                <h3 className="font-semibold mb-4 text-black font-syne">Main Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/" className="font-outfit text-black">Home</a></li>
                  <li><a href="/about" className="font-outfit text-black">About</a></li>
                  <li><a href="/Shop" className="font-outfit text-black">Shop</a></li>
                  <li><a href="/Contact" className="font-outfit text-black">Contact</a></li>
                </ul>
              </Col>

              {/* Quick Links */}
              <Col xs={24} md={6}>
                <h3 className="font-semibold mb-4 text-black font-syne">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/TermsConditions" className="font-outfit text-black">Terms & Conditions</a></li>
                  <li><a href="/PrivacyPolicy" className="font-outfit text-black">Privacy Policy</a></li>
                  <li><a href="/RefundPolicy" className="font-outfit text-black">Return Policy</a></li>
                
         
                </ul>
              </Col>

              {/* Contact Info */}
              <Col xs={24} md={6}>
                <h3 className="font-semibold mb-4 text-black font-syne">Reach Us Out</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center font-outfit text-black">
                    <FaMapMarkerAlt className="mr-2" />
                    <a href="/">123 Avenue Wilson Street, Springfield, WY</a>
                  </li>
                  <li className="flex items-center font-outfit text-black">
                    <FaEnvelope className="mr-2" />
                    <a href="/">info@bluewaterfragrances.com</a>
                  </li>
                  <li className="flex items-center font-outfit text-black">
                    <FaPhoneAlt className="mr-2" />
                    <a href="/">(774) 268-2232</a>
                  </li>
                </ul>
              </Col>
            </Row>
          </div>

          {/* Bottom Bar */}
          <div className="bg-black text-gray-400 text-sm text-center py-4 border-t border-gray-700 flex flex-row justify-between items-center px-4">
            <p className="font-outfit">© 2025 Copyright | Blue Water Fragrances | All Rights Reserved</p>
            <p className="font-outfit">
              Powered by{" "}
              <span className="text-white font-semibold">
                <a href="https://designversestudios.com/" target="__blank">
                  Design Verse Studios
                </a>
              </span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Footer;
