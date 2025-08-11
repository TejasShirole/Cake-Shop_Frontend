import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import '../Styles/Footer.css';
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
        <footer className="footer">
            <div className="footer-container">
                {/* Logo / Brand */}
                <div className="footer-section brand">
                    <h2 className="logo">Cake<span>Shop</span></h2>
                    <p>Freshly baked happiness, delivered to your door.</p>
                </div>

                {/* Links */}
                <div className="footer-section links">
                    <h3>Quick Links</h3>
                    <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="#">Cakes</Link></li>
                    <li><Link to="#">About Us</Link></li>
                    <li><Link to="#">Contact</Link></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div className="footer-section social">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                        <a href="#"><FaFacebook/></a>
                        <a href="#"><FaInstagram/></a>
                        <a href="#"><FaTwitter/></a>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <p>{new Date().getFullYear()} Cake Shop. All right reserved.</p>
            </div>
        </footer>
        </>
    );
}