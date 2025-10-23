import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';

const Cart = () => {
    const { cartItems, deleteFromCart, placeOrder, cancelOrder, getTotalPrice } = useContext(CartContext);

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <span>{item.name} (x{item.quantity})</span>
                            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                            <button onClick={() => deleteFromCart(item.id)} className="btn-delete">
                                Delete
                            </button>
                        </div>
                    ))}
                    <hr />
                    <div className="cart-total">
                        <strong>Total: ₹{getTotalPrice()}</strong>
                    </div>
                    <div className="cart-actions">
                        <button onClick={placeOrder} className="btn-place-order">
                            Place Order
                        </button>
                        <button onClick={cancelOrder} className="btn-cancel">
                            Cancel Order
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;