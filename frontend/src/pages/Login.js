import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState("");

    function loginUser(event) {
        event.preventDefault();

        if (email === "") {
            setStatus("Please enter email.");
            return;
        }

        if (password === "") {
            setStatus("Please enter password.");
            return;
        }

        const savedUsers = JSON.parse(
            localStorage.getItem("stationeryUsers") || "[]"
        );

        let foundUser = null;

        for (let i = 0; i < savedUsers.length; i++) {
            if (
                savedUsers[i].email === email &&
                savedUsers[i].password === password
            ) {
                foundUser = savedUsers[i];
            }
        }

        if (foundUser !== null) {
            props.setCurrentUser(foundUser.fullName);
            localStorage.setItem(
                "stationeryUser",
                foundUser.fullName
            );
            setStatus("Login successful.");
        } else {
            setStatus("Email or password is incorrect.");
        }
    }

    return (
        <div className="page-content auth-page">
            <h1>Login</h1>

            <form
                className="auth-box"
                onSubmit={loginUser}
            >
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                <button
                    className="auth-button"
                    type="submit"
                >
                    Login
                </button>

                <p className="form-status">{status}</p>
                <p>
                    New user?
                    {" "}
                    <Link to="/signup">
                        Create an account
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
