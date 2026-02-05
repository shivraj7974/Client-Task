import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-section section-padding" id="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Our Heritage</h2>
                        <p>
                            At Radhe Saree, we believe that a saree is not just a piece of cloth, but a canvas of culture and tradition.
                            Founded in 1985, we have been draping elegance for generations. Our sarees are handpicked from the finest weavers
                            across India, ensuring that every thread tells a story of craftsmanship and heritage.
                        </p>
                        <p>
                            Whether it's the royal silk of Banaras, the intricate weaves of Kanchipuram, or the breezy cottons of Bengal,
                            we bring you an exquisite collection that blends tradition with modern aesthetics.
                        </p>
                        <button className="btn-primary" style={{ marginTop: '20px' }}>Read Our Story</button>
                    </div>
                    <div className="about-image">
                        <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR-2DTH5rvZQjsUinPmQjv5sV4Hh0hRslc1WG21rGeLg1BUNzNGFhLZxltxhiOKhxG6zba7TZIuC6hpR-O11ir-rdNZrIJnVxU7xVH7W9Jk3b_nQh4xvdbw" alt="Saree Weaving" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
