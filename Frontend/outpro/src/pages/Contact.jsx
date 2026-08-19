import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <h1>Get In Touch</h1>
        <p>
          Have a project in mind? Let's work together and grow your
          business with Outpro.
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-info">
          <h2>Let's Talk</h2>

          <p>
            We would love to hear from you. Send us a message and
            our team will get back to you.
          </p>

          <div className="contact-item">
            <h3>Email</h3>
            <p>hello@outpro.com</p>
          </div>

          <div className="contact-item">
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <h3>Address</h3>
            <p>India</p>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>
        </div>

      </section>

    </div>
  );
}

export default Contact;