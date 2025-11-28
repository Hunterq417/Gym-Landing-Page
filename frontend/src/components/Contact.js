import React, { useState } from 'react';
import { contactAPI } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await contactAPI.submitContact(formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-title fade-in-up">
          <h2>Get In Touch</h2>
          <p>Ready to start your fitness journey? Contact us today and let's make it happen!</p>
        </div>

        <div className="grid grid-2" style={{ gap: '60px' }}>
          {/* Contact Form */}
          <div className="contact-form-container slide-in-left">
            <div className="card" style={{ padding: '40px' }}>
              <h3 style={{ 
                fontSize: '1.8rem', 
                marginBottom: '20px', 
                color: '#2c3e50',
                textAlign: 'center'
              }}>
                Send us a Message
              </h3>
              
              {success && (
                <div style={{
                  background: 'linear-gradient(135deg, #27ae60, #2ecc71)',
                  color: 'white',
                  padding: '15px',
                  borderRadius: '8px',
                  marginBottom: '25px',
                  textAlign: 'center'
                }}>
                  <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}

              {error && (
                <div style={{
                  background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                  color: 'white',
                  padding: '15px',
                  borderRadius: '8px',
                  marginBottom: '25px',
                  textAlign: 'center'
                }}>
                  <i className="fas fa-exclamation-circle" style={{ marginRight: '8px' }}></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-2" style={{ gap: '20px' }}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-2" style={{ gap: '20px' }}>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      className="form-control"
                      value={formData.subject}
                      onChange={handleChange}
                    >
                      <option value="general">General Inquiry</option>
                      <option value="membership">Membership Question</option>
                      <option value="training">Personal Training</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your fitness goals or any questions you have..."
                    rows="5"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ 
                    width: '100%',
                    padding: '15px',
                    fontSize: '1.1rem',
                    position: 'relative'
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="contact-info slide-in-right">
            {/* Contact Cards */}
            <div style={{ marginBottom: '40px' }}>
              <div className="card" style={{ padding: '30px', marginBottom: '25px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    flexShrink: 0
                  }}>
                    <i className="fas fa-map-marker-alt" style={{ color: 'white', fontSize: '1.5rem' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Visit Our Gym</h4>
                    <p style={{ color: '#666', margin: '0', lineHeight: '1.5' }}>
                      Aura Fitness Center<br />
                      Plot No. 45, Sector 18<br />
                      Noida, Uttar Pradesh - 201301
                    </p>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '30px', marginBottom: '25px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    flexShrink: 0
                  }}>
                    <i className="fas fa-phone" style={{ color: 'white', fontSize: '1.5rem' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Call Us</h4>
                    <p style={{ color: '#666', margin: '0', lineHeight: '1.5' }}>
                      <a href="tel:+919876543210" style={{ color: '#666', textDecoration: 'none' }}>
                        +91 98765 43210
                      </a><br />
                      <a href="tel:+911204567890" style={{ color: '#666', textDecoration: 'none' }}>
                        +91 120 456 7890
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '30px', marginBottom: '25px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    flexShrink: 0
                  }}>
                    <i className="fas fa-envelope" style={{ color: 'white', fontSize: '1.5rem' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Email Us</h4>
                    <p style={{ color: '#666', margin: '0', lineHeight: '1.5' }}>
                      <a href="mailto:info@aurafitness.com" style={{ color: '#666', textDecoration: 'none' }}>
                        info@aurafitness.com
                      </a><br />
                      <a href="mailto:support@aurafitness.com" style={{ color: '#666', textDecoration: 'none' }}>
                        support@aurafitness.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    flexShrink: 0
                  }}>
                    <i className="fas fa-clock" style={{ color: 'white', fontSize: '1.5rem' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Operating Hours</h4>
                    <p style={{ color: '#666', margin: '0', lineHeight: '1.5', fontSize: '0.95rem' }}>
                      Mon - Fri: 5:00 AM - 11:00 PM (IST)<br />
                      Sat - Sun: 6:00 AM - 10:00 PM (IST)<br />
                      <span style={{ color: '#ff6b35', fontWeight: '600' }}>24/7 for Premium Members</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="social-section">
              <h4 style={{ 
                color: '#2c3e50', 
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                Follow Us
              </h4>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: '15px'
              }}>
                {[
                  { icon: 'fab fa-facebook-f', color: '#3b5998' },
                  { icon: 'fab fa-instagram', color: '#e4405f' },
                  { icon: 'fab fa-twitter', color: '#1da1f2' },
                  { icon: 'fab fa-youtube', color: '#ff0000' },
                  { icon: 'fab fa-linkedin-in', color: '#0077b5' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: social.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      textDecoration: 'none',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      fontSize: '1.2rem'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-3px) scale(1.1)';
                      e.target.style.boxShadow = `0 10px 20px ${social.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0) scale(1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="contact-cta" style={{
          marginTop: '80px',
          background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
          borderRadius: '20px',
          padding: '50px 40px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '20px',
            fontWeight: '700'
          }}>
            Ready to Transform Your Life?
          </h3>
          <p style={{ 
            fontSize: '1.2rem', 
            marginBottom: '30px',
            opacity: '0.9'
          }}>
            Join Aura Fitness today and become the best version of yourself!
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" style={{ 
              padding: '15px 40px',
              fontSize: '1.1rem',
              borderColor: 'white',
              color: 'white'
            }}>
              <i className="fas fa-calendar"></i> Schedule a Tour
            </button>
            <button className="btn" style={{ 
              padding: '15px 40px',
              fontSize: '1.1rem',
              background: 'white',
              color: '#ff6b35',
              border: 'none'
            }}>
              <i className="fas fa-play"></i> Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;