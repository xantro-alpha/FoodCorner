import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext.jsx';

const MenuItem = ({ item }) => {
    const { addToCart } = useContext(CartContext);
    
    return (
        <div className="menu-item-card">
            <img src={item.imageUrl} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="item-footer">
                <span className="price">₹{item.price.toFixed(2)}</span>
                <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
        </div>
    );
};

const MenuPage = () => {
    const [menu, setMenu] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8080/api/menu')
            .then(response => {
                setMenu(response.data);
            })
            .catch(error => {
                console.error("Error fetching menu:", error);
            });
    }, []);

    const filteredMenu = menu.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="menu-page">
            <input
                type="text"
                placeholder="Search food..."
                className="search-bar"
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="menu-grid">
                {filteredMenu.map(item => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default MenuPage;