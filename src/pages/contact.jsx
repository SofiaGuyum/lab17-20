import React, { useState } from 'react';
import { contactData } from '../data/contactData';

function Contact() {
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus(contactData.successMessage);
        e.target.reset();
        setTimeout(() => setStatus(""), 3000);
    };

    return (
        <div className="content-card">
            <h1>{contactData.title}</h1>
            <p>📞 {contactData.phone}</p>
            <p>✉️ {contactData.email}</p>
            <p>📍 {contactData.address}</p>
            <p>🕐 {contactData.workTime}</p>
            <form className="contact-form" onSubmit={handleSubmit}>
                <input type="text" placeholder={contactData.formNamePlaceholder} required />
                <input type="email" placeholder={contactData.formEmailPlaceholder} required />
                <textarea rows="4" placeholder={contactData.formMessagePlaceholder} required></textarea>
                <button type="submit">{contactData.formButtonText}</button>
            </form>
            {status && <div style={{marginTop: "10px", color: "green"}}>{status}</div>}
        </div>
    );
}

export default Contact;