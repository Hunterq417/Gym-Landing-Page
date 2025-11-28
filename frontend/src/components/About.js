import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-title fade-in-up">
          <h2>About Aura Fitness</h2>
          <p>Your premier destination for fitness excellence and personal transformation in India</p>
        </div>

        <div className="grid grid-2" style={{ alignItems: 'center', gap: '60px' }}>
          <div className="slide-in-left">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Modern gym interior" 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '15px',
                boxShadow: '0 15px 30px rgba(0,0,0,0.1)'
              }}
            />
          </div>
          
          <div className="slide-in-right">
            <h3 style={{ fontSize: '2.2rem', marginBottom: '20px', color: '#2c3e50' }}>
              Why Choose <span style={{ color: '#ff6b35' }}>Aura Fitness</span>?
            </h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '30px', color: '#666', lineHeight: '1.8' }}>
              At Aura Fitness, we believe fitness is more than just working out – it's about creating a 
              lifestyle that empowers you to be your best self. Our state-of-the-art facility in India 
              combines cutting-edge equipment with expert guidance to deliver exceptional results.
            </p>
            
            <div className="features-list">
              <div className="feature-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '20px'
                }}>
                  <i className="fas fa-dumbbell" style={{ color: 'white', fontSize: '1.2rem' }}></i>
                </div>
                <div>
                  <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Premium Equipment</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '0.95rem' }}>
                    Latest fitness machines and free weights from top brands
                  </p>
                </div>
              </div>
              
              <div className="feature-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '20px'
                }}>
                  <i className="fas fa-users" style={{ color: 'white', fontSize: '1.2rem' }}></i>
                </div>
                <div>
                  <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Expert Trainers</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '0.95rem' }}>
                    Certified professionals dedicated to your success
                  </p>
                </div>
              </div>
              
              <div className="feature-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '20px'
                }}>
                  <i className="fas fa-clock" style={{ color: 'white', fontSize: '1.2rem' }}></i>
                </div>
                <div>
                  <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>24/7 Access</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '0.95rem' }}>
                    Work out on your schedule, any time of day
                  </p>
                </div>
              </div>
              
              <div className="feature-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '20px'
                }}>
                  <i className="fas fa-heart" style={{ color: 'white', fontSize: '1.2rem' }}></i>
                </div>
                <div>
                  <h4 style={{ color: '#2c3e50', marginBottom: '5px' }}>Community Focus</h4>
                  <p style={{ color: '#666', margin: '0', fontSize: '0.95rem' }}>
                    Join a supportive community of fitness enthusiasts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="stats-section" style={{ marginTop: '80px' }}>
          <div className="grid grid-3">
            <div className="stat-card card text-center fade-in-up">
              <div style={{ fontSize: '3rem', color: '#ff6b35', marginBottom: '15px' }}>
                <i className="fas fa-trophy"></i>
              </div>
              <h3 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '10px' }}>5+</h3>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>Years of Excellence</p>
            </div>
            
            <div className="stat-card card text-center fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div style={{ fontSize: '3rem', color: '#ff6b35', marginBottom: '15px' }}>
                <i className="fas fa-medal"></i>
              </div>
              <h3 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '10px' }}>95%</h3>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>Success Rate</p>
            </div>
            
            <div className="stat-card card text-center fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div style={{ fontSize: '3rem', color: '#ff6b35', marginBottom: '15px' }}>
                <i className="fas fa-star"></i>
              </div>
              <h3 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '10px' }}>4.9</h3>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;