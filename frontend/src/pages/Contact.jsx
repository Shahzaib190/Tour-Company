jsx
import React, { useState } from 'react';
import { sendContact } from '../api';


export default function Contact() {
const [form, setForm] = useState({ name: '', email: '', message: '' });
const [status, setStatus] = useState(null);


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


const handleSubmit = async (e) => {
e.preventDefault();
try {
await sendContact(form);
setStatus('Message sent.');
setForm({ name: '', email: '', message: '' });
} catch (err) {
setStatus('Error sending message.');
}
};


return (
<div className="container">
<h2>Contact Us</h2>
<form onSubmit={handleSubmit} className="form">
<label>Name</label>
<input name="name" value={form.name} onChange={handleChange} required />
<label>Email</label>
<input name="email" type="email" value={form.email} onChange={handleChange} required />
<label>Message</label>
<textarea name="message" value={form.message} onChange={handleChange} rows={5} required />
<button type="submit">Send</button>
{status && <p className="status">{status}</p>}
</form>
</div>
);
}