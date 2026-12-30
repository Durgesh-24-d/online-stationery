import React from "react";
import { Link } from "react-router-dom";

function Cart(props) {
    let total = 0;

    for (let i = 0; i < props.cart.length; i++) {
        const itemTotal =
            props.cart[i].price *
            props.cart[i].quantity;
        total = total + itemTotal;
    }

    if (props.cart.length === 0) {
        return (
            <div className="page-content cart-empty">
                <h1>Your Cart</h1>
                <p>Your cart is empty.</p>
                <Link
                    className="shop-button"
                    to="/products"
                >
                    Go to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="page-content">
            <h1>Your Cart</h1>

            {props.cart.map((product) => (
                <div
                    className="cart-item"
                    key={product.id}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                    />

                    <div className="cart-name">
                        <h3>{product.name}</h3>
                        <p>₹{product.price}</p>
                    </div>

                    <div className="quantity-buttons">
                        <button
                            onClick={() =>
                                props.decreaseQuantity(product.id)
                            }
                        >
                            -
                        </button>
                        <span>{product.quantity}</span>
                        <button
                            onClick={() =>
                                props.increaseQuantity(product.id)
                            }
                        >
                            +
                        </button>
                    </div>

                    <p>₹{product.price * product.quantity}</p>

                    <button
                        className="remove-button"
                        onClick={() =>
                            props.removeProduct(product.id)
                        }
                    >
                        Remove
                    </button>
                </div>
            ))}

            <h2 className="cart-total">
                Total: ₹{total}
            </h2>

            <div className="checkout-button-box">
                <Link
                    className="shop-button"
                    to="/checkout"
                >
                    Checkout
                </Link>
            </div>
        </div>
    );
}

export default Cart;
