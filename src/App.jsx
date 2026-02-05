import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

function App() {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        setCartItems([...cartItems, product]);
        setIsCartOpen(true);
    };

    const removeFromCart = (index) => {
        const newCart = [...cartItems];
        newCart.splice(index, 1);
        setCartItems(newCart);
    };

    return (
        <div className="App">
            <Navbar cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
            <Hero />
            <ProductGrid addToCart={addToCart} />
            <About />
            <Footer />
            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onRemove={removeFromCart}
            />
        </div>
    );
}

export default App;
