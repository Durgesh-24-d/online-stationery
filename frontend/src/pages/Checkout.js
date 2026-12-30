import React from "react";
import { useState } from "react";

function Checkout(props) {
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [status, setStatus] = useState("");

    function placeOrder(event) {
        event.preventDefault();

        if (name === "") {
            setStatus("Please enter your name.");
            return;
        }

        if (address === "") {
            setStatus("Please enter your address.");
            return;
        }

        if (phone === "") {
            setStatus("Please enter your phone number.");
            return;
        }

        if (props.cart.length === 0) {
            setStatus("Your cart is empty.");
            return;
        }

        let total = 0;

        for (let i = 0; i < props.cart.length; i++) {
            total =
                total +
                props.cart[i].price *
                props.cart[i].quantity;
        }

        const oldOrders = JSON.parse(
            localStorage.getItem("stationeryOrders") || "[]"
        );

        const newOrder = {
            name: name,
            address: address,
            phone: phone,
            items: props.cart,
            total: total
        };

        oldOrders.push(newOrder);

        localStorage.setItem(
            "stationeryOrders",
            JSON.stringify(oldOrders)
        );

        props.clearCart();
        setName("");
        setAddress("");
        setPhone("");
        setStatus(
            "Order placed successfully! Thank you for shopping."
        );
    }

    return (
        <div className="page-content">
            <h1>Checkout</h1>

            <form
                className="auth-box"
                onSubmit={placeOrder}
            >
                <label>Full Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <label>Address</label>
                <textarea
                    rows="4"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                ></textarea>

                <label>Phone Number</label>
                <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                />

                <button
                    className="auth-button"
                    type="submit"
                >
                    Place Order
                </button>

                <p className="form-status">{status}</p>
            </form>
        </div>
    );
}

export default Checkout;
