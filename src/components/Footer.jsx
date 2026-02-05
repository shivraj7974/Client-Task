import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container footer-container">
                <div className="footer-col">
                    <h3>Radhe Saree</h3>
                    <p>We bring you the finest collection of traditional sarees, handpicked for quality and elegance. Visit us to experience the heritage.</p>
                </div>
                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#collection">Collection</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3>Contact Us</h3>
                    <p>123 Saree Bazaar, Thread Lane</p>
                    <p>Textile City, India 400001</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Email: info@radhesaree.com</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Radhe Saree. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
