// GetInTouch.jsx
import React, { useState } from 'react';
import getintouchimage1 from '../../assets/images/getintouchimage1.png'; // left orb/camera
import getintouchimage2 from '../../assets/images/getintouchimage2.png'; // right orb/camera

import './GetInTouch.css';

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // → Add your backend logic here (Formspree, EmailJS, etc.)
    // setFormData({ name: '', email: '', message: '' }); // optional reset
  };

  return (
    <section className="get-in-touch" id="contact">
      <div className="get-in-touch__bg-orbs">
        <img
          src={getintouchimage1}
          alt="Left floating orb device"
          className="orb orb-left"
        />
        <img
          src={getintouchimage2}
          alt="Right floating orb device"
          className="orb orb-right"
        />
      </div>

      <div className="get-in-touch__container">
        <span className="get-in-touch__arrow-label">➤ GET IN TOUCH</span>

        <h1 className="get-in-touch__title">
          Ask anything from anywhere!
        </h1>

        <form className="get-in-touch__form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="E.g. Jhon"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="info@"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Let us know"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            <span className="lightning">⚡</span> SUBMIT
          </button>
        </form>
      </div>
    </section>
  );
};

export default GetInTouch;