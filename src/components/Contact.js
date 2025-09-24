import React, { useState, useRef, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Contact() {
  const { theme } = useContext(ThemeContext); // light or dark
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const formRef = useRef();
  const mapRef = useRef();
  const [colHeight, setColHeight] = useState("auto");

  // Equalize form & map height
  useEffect(() => {
    const resizeHeight = () => {
      if (formRef.current && mapRef.current) {
        const maxHeight = Math.max(formRef.current.offsetHeight, mapRef.current.offsetHeight);
        setColHeight(`${maxHeight}px`);
      }
    };
    resizeHeight();
    window.addEventListener("resize", resizeHeight);
    return () => window.removeEventListener("resize", resizeHeight);
  }, [submitted, form]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);

    if (Object.keys(e).length === 0) {
      try {
        const response = await fetch("https://formsubmit.co/ajax/padolekiran66@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });
        if (response.ok) {
          setSubmitted(true);
          setForm({ name: "", email: "", message: "" });
          setTimeout(() => setSubmitted(false), 4000);
        }
      } catch (error) {
        console.error("Error sending message", error);
      }
    }
  };

  // Dynamic styles based on theme
  const isDark = theme === "dark";
  const sectionStyle = { backgroundColor: isDark ? "#121212" : "#f8f9fa" };
  const cardStyle = { backgroundColor: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#e0e0e0" : "#212529" };
  const inputStyle = { backgroundColor: isDark ? "#2a2a2a" : "#fff", color: isDark ? "#e0e0e0" : "#212529", borderColor: isDark ? "#555" : "#ced4da" };

  return (
    <section id="contact" className="py-5" style={sectionStyle}>
      <div className="container">
        <h2 className={`text-center mb-4 fw-bold ${isDark ? "text-light" : ""}`}>📩 Get in Touch</h2>
        <p className={`text-center mb-5 ${isDark ? "text-secondary" : "text-muted"}`}>
          Have a project in mind? Let's create something beautiful together.
        </p>

        <div className="row align-items-stretch">
          {/* Contact Form */}
          <div className="col-lg-6 mb-4 d-flex">
            <div
              ref={formRef}
              className="card shadow-lg border-0 rounded-4 flex-fill"
              style={{ ...cardStyle, minHeight: colHeight }}
            >
              <div className="card-body p-4 d-flex flex-column">
                <form noValidate onSubmit={handleSubmit} className="flex-fill d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                      type="text"
                      className={`form-control rounded-3 ${errors.name ? "is-invalid" : ""}`}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      style={inputStyle}
                    />
                    <div className="invalid-feedback">{errors.name}</div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className={`form-control rounded-3 ${errors.email ? "is-invalid" : ""}`}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Enter your email address"
                      style={inputStyle}
                    />
                    <div className="invalid-feedback">{errors.email}</div>
                  </div>
                  <div className="mb-3 flex-grow-1">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea
                      className={`form-control rounded-3 ${errors.message ? "is-invalid" : ""}`}
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message here..."
                      style={inputStyle}
                    />
                    <div className="invalid-feedback">{errors.message}</div>
                  </div>
                  <button
                    type="submit"
                    className={`btn w-100 rounded-3 fw-semibold mt-3 ${isDark ? "btn-outline-light" : "btn-primary"}`}
                  >
                    ✉️ Send Message
                  </button>
                  {submitted && (
                    <div className={`alert mt-3 rounded-3 ${isDark ? "alert-success text-dark" : "alert-success"}`}>
                      ✅ Thanks — your message has been sent!
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="col-lg-6 d-flex">
            <div
              ref={mapRef}
              className="map-responsive rounded shadow-lg overflow-hidden flex-fill"
              style={{ minHeight: colHeight }}
            >
              <iframe
                title="pune-location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.356979232019!2d73.85674331420568!3d18.5204300734438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06c7ef9e4c7%3A0x5a6f4c6f7b35b1a3!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1695547265900!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
