import React from 'react';
import './ProductGrid.css';

const products = [
    {
        id: 1,
        name: "Banarasi Silk",
        price: "₹12,499",
        // image: "https://images.unsplash.com/photo-1610030469983-98e55041d04b?auto=format&fit=crop&w=600&q=80"
                image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"

    },
    {
        id: 2,
        name: "Kanjivaram Gold",
        price: "₹15,999",
        // image: "https://images.unsplash.com/photo-1610189012393-31188a857087?auto=format&fit=crop&w=600&q=80"
                image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"

    },
    {
        id: 3,
        name: "Chanderi Cotton",
        price: "₹4,500",
        // image: "https://images.unsplash.com/photo-1583391725988-543084364022?auto=format&fit=crop&w=600&q=80"
                image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"

    },
    {
        id: 4,
        name: "Paithani Royal",
        price: "₹18,000",
        // image: "https://images.unsplash.com/photo-1583391787093-6b71891d1e44?auto=format&fit=crop&w=600&q=80"
                image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"

    },
    {
        id: 5,
        name: "Bandhani Red",
        price: "₹3,999",
        // image: "https://images.unsplash.com/photo-1610030470001-f2f7ec80775c?auto=format&fit=crop&w=600&q=80"
                image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"

    },
    {
        id: 6,
        name: "Mysore Silk",
        price: "₹8,200",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
    }
];

const ProductGrid = ({ addToCart }) => {
    return (
        <div className="product-section section-padding" id="collection">
            <div className="container">
                <h2 className="section-title">Exclusive Collection</h2>
                <div className="product-grid">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div className="product-img-wrapper">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.price}</p>
                                <button className="btn-card" onClick={() => addToCart(product)}>Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductGrid;
