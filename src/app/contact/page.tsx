"use client";

import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // stop page refresh
    setSent(true);
  };

  return (
    <section className="section container">
      <h1>Contact Us</h1>

      {sent && (
        <p style={{ color: "#38bdf8", marginBottom: "1rem" }}>
          ✅ Your message has been sent successfully!
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button className="btn">Send Message</button>
      </form>
    </section>
  );
}
