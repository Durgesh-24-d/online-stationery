import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
    const [cart, setCart] = useState(
        JSON.parse(localStorage.getItem("stationeryCart") || "[]")
    );

    const [currentUser, setCurrentUser] = useState(
        localStorage.getItem("stationeryUser") || ""
    );

    useEffect(() => {
        localStorage.setItem(
            "stationeryCart",
            JSON.stringify(cart)
        );
    }, [cart]);

    function addToCart(product) {
        let found = false;
        let newCart = [];

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === product.id) {
                found = true;
                const newProduct = {
                    ...cart[i],
                    quantity: cart[i].quantity + 1
                };
                newCart.push(newProduct);
            } else {
                newCart.push(cart[i]);
            }
        }

        if (found === false) {
            const newProduct = {
                ...product,
                quantity: 1
            };
            setCart([
                ...cart,
                newProduct
            ]);
        } else {
            setCart(newCart);
        }
    }

    function increaseQuantity(productId) {
        let newCart = [];

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === productId) {
                const newProduct = {
                    ...cart[i],
                    quantity: cart[i].quantity + 1
                };
                newCart.push(newProduct);
            } else {
                newCart.push(cart[i]);
            }
        }

        setCart(newCart);
    }

    function decreaseQuantity(productId) {
        let newCart = [];

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === productId) {
                const newQuantity = cart[i].quantity - 1;

                if (newQuantity > 0) {
                    const newProduct = {
                        ...cart[i],
                        quantity: newQuantity
                    };
                    newCart.push(newProduct);
                }
            } else {
                newCart.push(cart[i]);
            }
        }

        setCart(newCart);
    }

    function removeProduct(productId) {
        let newCart = [];

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id !== productId) {
                newCart.push(cart[i]);
            }
        }

        setCart(newCart);
    }

    function clearCart() {
        setCart([]);
        localStorage.setItem("stationeryCart", "[]");
    }

    let cartCount = 0;

    for (let i = 0; i < cart.length; i++) {
        cartCount = cartCount + cart[i].quantity;
    }

    return (
        <div>
            <Navbar
                cartCount={cartCount}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
            />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            addToCart={addToCart}
                        />
                    }
                />
                <Route
                    path="/products"
                    element={
                        <Products
                            addToCart={addToCart}
                        />
                    }
                />
                <Route
                    path="/products/:id"
                    element={
                        <ProductDetails
                            addToCart={addToCart}
                        />
                    }
                />
                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            increaseQuantity={increaseQuantity}
                            decreaseQuantity={decreaseQuantity}
                            removeProduct={removeProduct}
                        />
                    }
                />
                <Route
                    path="/checkout"
                    element={
                        <Checkout
                            cart={cart}
                            clearCart={clearCart}
                        />
                    }
                />
                <Route
                    path="/about"
                    element={<About />}
                />
                <Route
                    path="/contact"
                    element={<Contact />}
                />
                <Route
                    path="/login"
                    element={
                        <Login
                            setCurrentUser={setCurrentUser}
                        />
                    }
                />
                <Route
                    path="/signup"
                    element={
                        <Signup
                            setCurrentUser={setCurrentUser}
                        />
                    }
                />
            </Routes>

            <Footer />
        </div>
    );
}

export default App;
