import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    // Simulate inquiry submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", interest: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Connect With Us</span>
          <h2 className="section-title">We Value Your Inquiries</h2>
          <p className="section-desc">
            Reach out to our admissions department, human resources, or drop by for a scheduled guided campus tour.
          </p>
        </div>

        <div className="contact-grid reveal">
          {/* Contact details and Map */}
          <div className="contact-info-panel">
            <div className="info-cards-list">
              <div className="info-item-card glass-card">
                <div className="info-icon-box">
                  <MapPin size={20} />
                </div>
                <div className="info-details">
                  <h3>Our Location</h3>
                  <p>12, Global Academics Road, Tech Enclave, Bangalore, Karnataka - 560103</p>
                </div>
              </div>

              <div className="info-item-card glass-card">
                <div className="info-icon-box">
                  <Phone size={20} />
                </div>
                <div className="info-details">
                  <h3>Call Admissions</h3>
                  <p>+91 804992 0011 <br /> +91 99000 88771</p>
                </div>
              </div>

              <div className="info-item-card glass-card">
                <div className="info-icon-box">
                  <Mail size={20} />
                </div>
                <div className="info-details">
                  <h3>Email Queries</h3>
                  <p>admissions@kuvempunagar.edu.in</p>
                </div>
              </div>

              <div className="info-item-card glass-card">
                <div className="info-icon-box">
                  <Clock size={20} />
                </div>
                <div className="info-details">
                  <h3>Hours</h3>
                  <p>Monday - Saturday : <br /> 8:30 AM - 4:30 PM</p>
                </div>
              </div>
            </div>

            {/* Embed Map Iframe */}
            <div className="map-wrapper glass-card">
              <iframe
                title="Kuvempunagar Educational Institute Campus Map"
                src="https://maps.google.com/maps?q=Delhi%20World%20School&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="contact-form-panel glass-card">
            {isSubmitted ? (
              <div className="inquiry-success">
                <div className="inquiry-success-icon-box pulse-element">
                  <Send size={40} className="inquiry-success-icon" />
                </div>
                <h3>Inquiry Submitted!</h3>
                <p>Thank you for reaching out. An admissions manager will contact you via email or phone within the next 24 hours.</p>
                <button className="btn btn-gold" onClick={() => setIsSubmitted(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="contact-form-header">
                  <h3>Admission & General Inquiry Form</h3>
                  <p>Please enter your details below. Fields marked with * are required.</p>
                </div>

                <form onSubmit={handleSubmit} className="inquiry-form">
                  <div className="form-group">
                    <label className="form-label">Student / Parent Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter full name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. parent@example.com"
                      className="form-control"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +91 98765 43210"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Academic Interest *</label>
                    <select
                      name="interest"
                      required
                      className="form-control"
                      value={formData.interest}
                      onChange={handleInputChange}
                    >
                      <option value="">Select a program...</option>
                      <option value="Primary School">Primary School (Grades 1-5)</option>
                      <option value="Middle School">Middle School (Grades 6-8)</option>
                      <option value="High School">High School (Grades 9-10)</option>
                      <option value="Pre-University Science">Pre-University Science (PCMB/PCMC)</option>
                      <option value="Pre-University Commerce">Pre-University Commerce (CEBA)</option>
                      <option value="Degree Programs">Undergraduate Degrees (BCA/BSc/BBA)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message / Query Description</label>
                    <textarea
                      name="message"
                      rows="4"
                      placeholder="Explain your queries or schedule tour preferences..."
                      className="form-control"
                      value={formData.message}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-gold btn-submit-inquiry"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry Details"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
