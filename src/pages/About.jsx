
import { useState } from 'react';
import { GraduationCap, MapPin, Phone, Mail, Send } from 'lucide-react';

function About() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setForm({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>About & Contact</h2>
          <p>Know more about our tuition management system.</p>
        </div>
      </div>

      <div className="about-banner">
        <GraduationCap size={55} />
        <h1>Welcome to EduManage</h1>
        <p>Making education management simple and organized.</p>
      </div>

      <div className="dashboard-grid">
        <div className="content-card">
          <h3>About Our Tuition</h3>
          <p className="about-text">
            EduManage is a tuition management system designed to make
            managing tuition classes easier. It helps administrators
            maintain student information, track attendance and manage
            monthly fee records in one place.
          </p>

          <h3>Our Features</h3>
          <ul className="feature-list">
            <li>Easy student management</li>
            <li>Daily attendance tracking</li>
            <li>Monthly fee management</li>
            <li>Simple and user-friendly interface</li>
          </ul>
        </div>

        <div className="content-card">
          <h3>Contact Information</h3>

          <div className="contact-item">
            <MapPin />
            <div>
              <strong>Address</strong>
              <p>123 Education Street, Thane City</p>
            </div>
          </div>

          <div className="contact-item">
            <Phone />
            <div>
              <strong>Phone</strong>
              <p>+91 7700900930</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <strong>Email</strong>
              <p>kmgupta@example.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="content-card contact-form-card">
        <h3>Send Us a Message</h3>
        <p className="muted">Have a question? Fill out the form below.</p>

        {submitted && (
          <div className="success-message">
            Thank you! Your message has been submitted successfully.
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form">
          <label>Your Name</label>
          <input
            required
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <label>Email Address</label>
          <input
            required
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label>Message</label>
          <textarea
            required
            rows="4"
            placeholder="Write your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button type="submit" className="primary-btn">
            <Send size={17} /> Submit Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default About;
