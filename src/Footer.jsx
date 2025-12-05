import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      {/* 3 Column Row */}
      <div className="footer-row">

        {/* Column 1 - About */}
        <div className="footer-col">
          <h3>About Us</h3>
          <p>
            We are dedicated to improving the lives of children through 
            education, healthcare, and protection initiatives.
          </p>
          <p><strong>Address:</strong> Patna, Bihar, India</p>
          <p><strong>Email:</strong> support@ngo.org</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>

        {/* Column 2 - Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#footer">About Us</a></li>
            <li><a href="/#donate">Donate</a></li>
            <li><a href="/#footer">Contact</a></li>
            <li><a href="/#mission">Our Work</a></li>
          </ul>
        </div>

        {/* Column 3 - Resources */}
        <div className="footer-col">
          <h3>Resources</h3>
          <ul>
            <li><a href="/reports">Annual Reports</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/blogs">Blogs</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>

      </div>

      {/* Divider Line */}
      <hr className="footer-line" />

      {/* Social Icons */}
      <div className="footer-social">
        <a href="https://www.instagram.com/code_collect_with_rahul"><FaInstagram /></a>
        <a href="https://www.facebook.com/code_collect_with_rahul"><FaFacebookF /></a>
        <a href="https://www.linkedin.com/in/rahul-kumar-04feb2004/"><FaLinkedin /></a>  {/* NEW LINKEDIN ICON */}
      </div>

      {/* Copyright */}
      <p className="footer-copy">
        © 2025 Your NGO Name. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;
