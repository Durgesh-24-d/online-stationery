import React from "react";
import { useState } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");

    function sendMessage(event) {
        event.preventDefault();

        if (name === "") {
            setStatus("Please enter your name.");
            return;
        }

        if (email === "") {
            setStatus("Please enter your email.");
            return;
        }

        if (message === "") {
            setStatus("Please enter your message.");
            return;
        }

        const oldMessages = JSON.parse(
            localStorage.getItem("stationeryMessages") || "[]"
        );

        const newMessage = {
            name: name,
            email: email,
            message: message
        };

        oldMessages.push(newMessage);

        localStorage.setItem(
            "stationeryMessages",
            JSON.stringify(oldMessages)
        );

        setStatus("Message sent successfully.");
        setName("");
        setEmail("");
        setMessage("");
    }

    return (
        <div className="page-content">
            <h1>Contact Us</h1>

            <form
                className="contact-box"
                onSubmit={sendMessage}
            >
                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label>Message</label>
                <textarea
                    rows="5"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                ></textarea>

                <button type="submit">
                    Send Message
                </button>
                <p>{status}</p>
            </form>
        </div>
    );
}

export default Contact;
