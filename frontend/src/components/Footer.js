import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      background: 'linear-gradient(135deg, #2c3e50, #34495e)',
      color: 'white',
      padding: '60px 0 20px'
    }}>
      <div className="container">
        {/* Main Footer Content */}
        <div className="grid grid-3" style={{ marginBottom: '40px', gap: '40px' }}>
          {/* Company Info */}
          <div>
            <h3 style={{ 
              fontSize: '1.8rem', 
              marginBottom: '20px',
              color: 'white'
            }}>
              Aura<span style={{ color: '#ff6b35' }}>Fitness</span>
            </h3>
            <p style={{ 
              color: '#bdc3c7', 
              marginBottom: '25px',
              lineHeight: '1.6'
            }}>
              Transform your body, transform your life. Aura Fitness is your premier destination 
              for fitness excellence in the heart of India. We offer state-of-the-art equipment, 
              certified trainers, and a supportive community to help you achieve your fitness goals. 🇮🇳
            </p>
            
            {/* Social Media */}
            <div style={{ display: 'flex', gap: '15px' }}>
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
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: social.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'transform 0.3s ease',
                    fontSize: '1rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px) scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ 
              fontSize: '1.3rem', 
              marginBottom: '20px',
              color: 'white'
            }}>
              Quick Links
            </h4>
            <ul style={{ 
              listStyle: 'none', 
              padding: '0',
              margin: '0'
            }}>
              {[
                { name: 'Home', section: 'home' },
                { name: 'About Us', section: 'about' },
                { name: 'Services', section: 'services' },
                { name: 'Pricing', section: 'pricing' },
                { name: 'Testimonials', section: 'testimonials' },
                { name: 'Contact', section: 'contact' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '10px' }}>
                  <a
                    href={`#${link.section}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.section);
                    }}
                    style={{
                      color: '#bdc3c7',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#ff6b35';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#bdc3c7';
                    }}
                  >
                    <i className="fas fa-chevron-right" style={{ 
                      fontSize: '0.8rem', 
                      marginRight: '8px',
                      color: '#ff6b35'
                    }}></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ 
              fontSize: '1.3rem', 
              marginBottom: '20px',
              color: 'white'
            }}>
              Get In Touch
            </h4>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                marginBottom: '15px'
              }}>
                <i className="fas fa-map-marker-alt" style={{ 
                  color: '#ff6b35', 
                  marginRight: '12px',
                  marginTop: '3px',
                  fontSize: '1.1rem'
                }}></i>
                <div>
                  <p style={{ color: '#bdc3c7', margin: '0', lineHeight: '1.5' }}>
                    Aura Fitness Center<br />
                    Plot No. 45, Sector 18<br />
                    Noida, Uttar Pradesh - 201301
                  </p>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <i className="fas fa-phone" style={{ 
                  color: '#ff6b35', 
                  marginRight: '12px',
                  fontSize: '1.1rem'
                }}></i>
                <a href="tel:+919876543210" style={{ 
                  color: '#bdc3c7', 
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  +91 98765 43210
                </a>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <i className="fas fa-envelope" style={{ 
                  color: '#ff6b35', 
                  marginRight: '12px',
                  fontSize: '1.1rem'
                }}></i>
                <a href="mailto:info@fitflexindia.com" style={{ 
                  color: '#bdc3c7', 
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  info@aurafitness.com
                </a>
              </div>
            </div>

            {/* Operating Hours */}
            <div>
              <h5 style={{ 
                color: '#ff6b35', 
                marginBottom: '10px',
                fontSize: '1.1rem'
              }}>
                Operating Hours
              </h5>
              <p style={{ 
                color: '#bdc3c7', 
                margin: '0',
                fontSize: '0.9rem',
                lineHeight: '1.5'
              }}>
                Mon - Fri: 5:00 AM - 11:00 PM (IST)<br />
                Sat - Sun: 6:00 AM - 10:00 PM (IST)<br />
                <span style={{ color: '#ff6b35' }}>24/7 for Premium Members</span>
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '15px',
          padding: '30px',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          <h4 style={{ 
            fontSize: '1.5rem', 
            marginBottom: '15px',
            color: 'white'
          }}>
            Stay Updated with Aura Fitness
          </h4>
          <p style={{ 
            color: '#bdc3c7', 
            marginBottom: '25px',
            fontSize: '1rem'
          }}>
            Subscribe to our newsletter for fitness tips, Indian nutrition guides, workout plans, and exclusive offers! 🇮🇳
          </p>
          
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              className="newsletter-input"
            />
            <button className="btn btn-primary newsletter-btn">
              <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i>
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <p style={{ 
              color: '#bdc3c7', 
              margin: '0',
              fontSize: '0.9rem'
            }}>
              © {new Date().getFullYear()} Aura Fitness. All rights reserved. | Made in India 🇮🇳
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'].map((item, index) => (
              <a
                key={index}
                href="#"
                style={{
                  color: '#bdc3c7',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#ff6b35';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#bdc3c7';
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => scrollToSection('home')}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          fontSize: '1.5rem',
          boxShadow: '0 10px 25px rgba(255, 107, 53, 0.3)',
          transition: 'all 0.3s ease',
          zIndex: '1000'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-3px) scale(1.1)';
          e.target.style.boxShadow = '0 15px 35px rgba(255, 107, 53, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = '0 10px 25px rgba(255, 107, 53, 0.3)';
        }}
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </footer>
  );
};

export default Footer;