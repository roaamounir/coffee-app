"use client";
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import styles from "../styles/Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }

    if (!validateEmail(form.email)) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    // Simulate API call
    setTimeout(() => {
      console.log("Form Data:", form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    }, 1000);
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.subtitle}>
          We'd love to hear from you! Feel free to reach out for inquiries,
          feedback, or just to say hello.
        </p>

        <div className={styles.infoSection}>
          <InfoBox icon={<FaPhoneAlt />} text="+20 111 234 5678" />
          <InfoBox icon={<FaEnvelope />} text="support@coffeebooks.com" />
          <InfoBox icon={<FaMapMarkerAlt />} text="Cairo, Egypt" />
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className={styles.input}
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className={styles.input}
            value={form.email}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            className={`${styles.input} ${styles.textarea}`}
            value={form.message}
            onChange={handleChange}
          />
          <button
            type="submit"
            className={styles.button}
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </form>

        {status === "success" && (
          <div className={styles.toastSuccess}>
            Your message has been sent successfully!
          </div>
        )}
        {status === "error" && (
          <div className={styles.toastError}>
            Please fill in all fields correctly.
          </div>
        )}
      </div>
    </main>
  );
}

function InfoBox({ icon, text }) {
  return (
    <div className={styles.infoBox}>
      {React.cloneElement(icon, {
        style: { fontSize: "26px", color: "#704a1f" },
      })}
      <p className={styles.infoText}>{text}</p>
    </div>
  );
}
