// src/pages/Contact.js
import React from 'react';

export default function Contact() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Contact Us</h1>
      <p>If you have any questions or feedback, feel free to reach out to us!</p>

      <form style={{ maxWidth: '400px', marginTop: '20px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Your Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Your Email:</label>
          <input
            type="email"
            placeholder="Enter your email"
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Message:</label>
          <textarea
            placeholder="Write your message"
            rows="4"
            style={{ width: '100%', padding: '8px' }}
          ></textarea>
        </div>

        <button type="submit" style={{ padding: '10px 20px' }}>
          Send Message
        </button>
      </form>
    </div>
  );
}
