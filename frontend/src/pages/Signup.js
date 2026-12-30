import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Signup(props) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [status, setStatus] = useState("");

    function signupUser(event) {
        event.preventDefault();

        if (fullName === "") {
            setStatus("Please enter your name.");
            return;
        }

        if (email === "") {
            setStatus("Please enter email.");
            return;
        }

        if (password === "") {
            setStatus("Please enter password.");
            return;
        }

        if (confirmPassword === "") {
            setStatus("Please confirm your password.");
            return;
        }

        if (password !== confirmPassword) {
            setStatus("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            setStatus("Password must be at least 6 characters.");
            return;
        }

        const savedUsers = JSON.parse(
            localStorage.getItem("stationeryUsers") || "[]"
        );

        let emailExists = false;

        for (let i = 0; i < savedUsers.length; i++) {
            if (savedUsers[i].email === email) {
                emailExists = true;
            }
        }

        if (emailExists) {
            setStatus("An account with this email already exists.");
            return;
        }

        const newUser = {
            fullName: fullName,
            email: email,
            password: password
        };

        savedUsers.push(newUser);

        localStorage.setItem(
            "stationeryUsers",
            JSON.stringify(savedUsers)
        );

        props.setCurrentUser(fullName);
        localStorage.setItem(
            "stationeryUser",
            fullName
        );

        setStatus("Signup successful.");
        setFullName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    }

    return (
        <div className="page-content auth-page">
            <h1>Signup</h1>

            <form
                className="auth-box"
                onSubmit={signupUser}
            >
                <label>Full Name</label>
                <input
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                />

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

                <label>Confirm Password</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(event) =>
                        setConfirmPassword(event.target.value)
                    }
                />

                <button
                    className="auth-button"
                    type="submit"
                >
                    Signup
                </button>

                <p className="form-status">{status}</p>
                <p>
                    Already have an account?
                    {" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Signup;
