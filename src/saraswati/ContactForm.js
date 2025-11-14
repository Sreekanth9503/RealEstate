import React, { useState } from 'react';
import { Link } from 'react-router';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    mobile: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  // Handle field updates
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    const { username, mobile, email } = formData;

    if (!username.trim()) {
      newErrors.username = 'Please enter your name';
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = 'Enter a valid 10-digit mobile number';
    }

    if (!/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // WhatsApp send function
  const sendToWhatsApp = () => {
    const { username, mobile, email, message } = formData;
    const phoneNumber = '919158651589'; // Include country code (91 for India)

    const text = `New Inquiry from Saraswati Infra Website\n\nName: ${username}\nMobile: ${mobile}\nEmail: ${email}\nMessage: ${message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    window.open(whatsappURL, '_blank');
  };

  // Handle submit
  const handleSubmit = (event) => {
    event.preventDefault();
    if (validate()) {
      sendToWhatsApp();
    }
  };

  return (
    <section className="container contact-section">
      <div className="row">
        {/* Contact Info */}
        <div className="col-md-5 contact-info mb-4">
          <h3 className="fw-bold mb-4 text-dark">Contact Information</h3>
          <p>
            <i className="bi bi-geo-alt-fill text-dark"></i> Flat number 202,
            <br /> Ganga Savitri Apartment near,
            <br /> Narendra Nagar, Nagpur
            <br /> 440015
          </p>
          <p><i className="bi bi-telephone-fill text-dark"></i> +91 91586 51589</p>
          <p><i className="bi bi-envelope-fill text-dark"></i> saraswatiinfra7@gmail.com</p>
          <p><i className="bi bi-clock-fill text-dark"></i> Mon - Sat: 9:00 AM - 6:00 PM</p>
          <h5 className="fw-bold mt-4">Follow Us</h5>
          <div className="social-icons">
            <Link to="#"><i className="bi bi-facebook text-dark"></i></Link>
            <Link to="#"><i className="bi bi-instagram text-dark"></i></Link>
            <Link to="#"><i className="bi bi-youtube text-dark"></i></Link>
            <Link to="#"><i className="bi bi-whatsapp text-dark"></i></Link>
          </div>
        </div>

        <div className="col-md-6">
          <h3 className="fw-bold mb-4 text-dark">Send Us a Message</h3>
          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                id="username"
                placeholder="Enter your name"
                value={formData.username}
                onChange={handleChange}
              />
              {errors.username && <p className="text-danger fw-semibold">{errors.username}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="mobile" className="form-label">Mobile Number</label>
              <input
                type="tel"
                className="form-control"
                id="mobile"
                placeholder="Enter your mobile number"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && <p className="text-danger fw-semibold">{errors.mobile}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="text-danger fw-semibold">{errors.email}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Your Message</label>
              <textarea
                className="form-control"
                id="message"
                rows="4"
                placeholder="Type your message here..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-warning fs-5 fw-semibold">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

