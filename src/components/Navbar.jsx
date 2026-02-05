import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ cartCount, onCartClick }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                <a href="#" className="navbar-logo">
                    Radhe Saree
                </a>
                <div className="menu-icon" onClick={toggleMenu}>
                    {isOpen ? '✕' : '☰'}
                </div>
                <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <a href="#" className="nav-links" onClick={toggleMenu}>Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#collection" className="nav-links" onClick={toggleMenu}>Collection</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-links" onClick={toggleMenu}>About</a>
                    </li>
                    <li className="nav-item">
                        <div className="nav-links cart-icon" onClick={onCartClick}>
                            Cart ({cartCount})
                        </div>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
