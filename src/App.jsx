import React, { useState, useContext } from 'react';
import { CartContext } from './context/CartContext.jsx';
import LoginPage from './Components/LoginPage';
import MenuPage from './Components/MenuPage';
import Cart from './Components/Cart';
import './App.css'; // We will create this file next

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [view, setView] = useState('menu'); // 'menu' or 'cart'

    const { cartItems } = useContext(CartContext);
    const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    const handleLogin = (name) => {
        setUsername(name);
        setIsLoggedIn(true);
    };

    if (!isLoggedIn) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="App">
            <nav className="navbar">
                <h1 className="logo">FoodCorner</h1>
                <div className="nav-links">
                    <button onClick={() => setView('menu')}>Menu</button>
                    <button onClick={() => setView('cart')} className="cart-button">
                        Cart ({totalCartItems})
                    </button>
                </div>
                <div className="profile-card">
                    Welcome, {username}!
                </div>
            </nav>

            <main className="container">
                {view === 'menu' ? <MenuPage /> : <Cart />}
            </main>
        </div>
    );
}

export default App;
