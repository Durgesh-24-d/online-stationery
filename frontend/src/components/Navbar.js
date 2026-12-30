import React from "react";
import { Link } from "react-router-dom";

function Navbar(props) {
    function logout() {
        props.setCurrentUser("");
        localStorage.removeItem("stationeryUser");
    }

    return (
        <div className="navbar">
            <Link
                className="logo"
                to="/"
            >
                Paper &amp; Pen
            </Link>

            <div className="nav-links">
                <Link to="/">
                    Home
                </Link>
                <Link to="/products">
                    Products
                </Link>
                <Link to="/about">
                    About
                </Link>
                <Link to="/contact">
                    Contact
                </Link>
                <Link to="/cart">
                    Cart ({props.cartCount})
                </Link>

                {props.currentUser !== "" ? (
                    <span className="nav-user">
                        <span>{props.currentUser}</span>
                        <button
                            className="nav-auth-button"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </span>
                ) : (
                    <span className="nav-auth">
                        <Link
                            className="nav-auth-button"
                            to="/login"
                        >
                            Login
                        </Link>
                        <Link
                            className="nav-auth-button"
                            to="/signup"
                        >
                            Signup
                        </Link>
                    </span>
                )}
            </div>
        </div>
    );
}

export default Navbar;
