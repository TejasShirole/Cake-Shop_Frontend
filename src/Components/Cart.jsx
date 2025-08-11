import React from "react";
import '../Styles/Cart.css';

const Cart = ({ cartItems, removeFromCart }) => {
    const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

    return (
    <div className="cart-container">
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
            <p className="empty-msg">Your cart is empty.</p>
        ) : (
            <>
            <div className="cart-items">
                {cartItems.map((item, index) => (
                    <div className="cart-item" key={index}>
                        <img src={item.image} alt={item.name}/>
                        <div>
                            <h3>{item.name}</h3>
                            <p className="cart-description">{item.description}</p>
                            <p>${item.price}</p>
                            <button onClick={() => removeFromCart(index)}>Remove</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="cart-total">
                <strong>Total:</strong> ${total}
            </div>
            </>
        )}
    </div>
);
};

export default Cart;
