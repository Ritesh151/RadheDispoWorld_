import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      showToast("Please enter your name", "error");
      return false;
    }
    if (!formData.email.includes("@")) {
      showToast("Please enter a valid email", "error");
      return false;
    }
    if (!formData.message.trim()) {
      showToast("Message cannot be empty", "error");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);

    const serviceID = "service_k86cw4u";
    const templateID = "template_b1j35tw";
    const userID = "jFwzQEz3RRthFFs71";

    emailjs
      .send(
        serviceID,
        templateID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        userID
      )
      .then(
        () => {
          showToast("Message sent successfully ✅");
          setFormData({ name: "", email: "", phone: "", message: "" });
          setIsSending(false);
        },
        () => {
          showToast("Failed to send message ❌", "error");
          setIsSending(false);
        }
      );
  };

  return (
    <section className="contact-root">
      <br/>
      <br/>
      <div className="contact-wrapper">

        {/* LEFT INFO */}
        <div className="contact-info-card">
          <h1>Radhe Dispoworld</h1>
          <p className="owner">Owner – Purv Patel</p>

          <p className="desc">
            Ahmedabad based manufacturer of eco-friendly paper cups since 2018.
          </p>
<br/>
          <div className="contact-details">
            <p>📍 Gopal Charan Industrial Hub, Ahmedabad – 382430</p><br/>
            <p>📧 radhedispoworld@gmail.com</p><br/>
            <p>📞 +91 89800 05230</p><br/>
          </div>

          {/* GOOGLE MAP */}
          <div className="map-box">
            <iframe
              title="Radhe Dispoworld Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.964073289074!2d72.8868933153347!3d21.19292798591559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4e2376226ab352dd!2sRADHE%20PEPAR%20CUP%20(RADHE%20DISPOWORLD)!5e0!3m2!1sen!2sin!4v1680000000000"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* FORM */}
        <div className="contact-form-card">
          <h2>Get In Touch</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* TOAST */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/918980005230"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
      >
        💬
      </a>
    </section>
  );
};

export default Contact;
