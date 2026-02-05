import React from 'react';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose, cartItems, onRemove }) => {
    const total = cartItems.reduce((sum, item) => {
        const price = parseInt(item.price.replace(/[^\d]/g, ''));
        return sum + price;
    }, 0);

    return (
        <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Your Cart ({cartItems.length})</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart">Your cart is empty.</p>
                    ) : (
                        cartItems.map((item, index) => (
                            <div className="cart-item" key={`${item.id}-${index}`}>
                                <img src={item.image} alt={item.name} />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p>{item.price}</p>
                                </div>
                                <button className="remove-btn" onClick={() => onRemove(index)}>Remove</button>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total">
                        <span>Total:</span>
                        <span>₹{total.toLocaleString()}</span>
                    </div>
                    <button className="btn-primary checkout-btn" disabled={cartItems.length === 0}>
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
