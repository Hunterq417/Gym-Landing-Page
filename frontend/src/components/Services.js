import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fas fa-dumbbell',
      title: 'Strength Training',
      description: 'Build muscle and increase strength with our comprehensive weightlifting programs and state-of-the-art equipment.',
      features: ['Free weights', 'Cable machines', 'Olympic platforms', 'Personal coaching']
    },
    {
      icon: 'fas fa-running',
      title: 'Cardio Workouts',
      description: 'Improve your cardiovascular health with our variety of cardio equipment and high-energy group classes.',
      features: ['Treadmills', 'Ellipticals', 'Rowing machines', 'HIIT classes']
    },
    {
      icon: 'fas fa-users',
      title: 'Group Classes',
      description: 'Join our energetic group fitness classes led by certified instructors in a motivating environment.',
      features: ['Yoga & Pilates', 'Zumba', 'Spin classes', 'CrossFit']
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Personal Training',
      description: 'Get one-on-one attention with our certified personal trainers to achieve your specific fitness goals.',
      features: ['Custom workout plans', '1-on-1 sessions', 'Progress tracking', 'Nutrition guidance']
    },
    {
      icon: 'fas fa-apple-alt',
      title: 'Nutrition Coaching',
      description: 'Learn how to fuel your body properly with our expert nutrition guidance and meal planning services.',
      features: ['Meal planning', 'Supplement advice', 'Body composition', 'Lifestyle coaching']
    },
    {
      icon: 'fas fa-spa',
      title: 'Recovery & Wellness',
      description: 'Enhance your recovery with our premium wellness facilities including sauna, steam room, and massage.',
      features: ['Sauna & steam', 'Massage therapy', 'Recovery tools', 'Relaxation area']
    }
  ];

  return (
    <section id="services" className="section" style={{ background: '#f8f9fa' }}>
      <div className="container">
        <div className="section-title fade-in-up">
          <h2>Our Services</h2>
          <p>Comprehensive fitness solutions designed to help you reach your goals</p>
        </div>

        <div className="grid grid-3">
          {services.map((service, index) => (
            <div key={index} className="card service-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon" style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 25px',
                boxShadow: '0 10px 25px rgba(255, 107, 53, 0.3)'
              }}>
                <i className={service.icon} style={{ color: 'white', fontSize: '2rem' }}></i>
              </div>
              
              <h3 style={{ 
                fontSize: '1.5rem', 
                marginBottom: '15px', 
                color: '#2c3e50',
                textAlign: 'center'
              }}>
                {service.title}
              </h3>
              
              <p style={{ 
                color: '#666', 
                marginBottom: '25px', 
                textAlign: 'center',
                lineHeight: '1.6'
              }}>
                {service.description}
              </p>
              
              <ul style={{ 
                listStyle: 'none', 
                padding: '0',
                margin: '0'
              }}>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '10px',
                    color: '#555'
                  }}>
                    <i className="fas fa-check" style={{ 
                      color: '#ff6b35', 
                      marginRight: '10px',
                      fontSize: '0.9rem'
                    }}></i>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div style={{ marginTop: '25px', textAlign: 'center' }}>
                <button className="btn btn-secondary" style={{ width: '100%' }}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="cta-section" style={{ 
          marginTop: '80px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #2c3e50, #34495e)',
          borderRadius: '20px',
          padding: '60px 40px',
          color: 'white'
        }}>
          <h3 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '20px',
            fontWeight: '700'
          }}>
            Ready to Start Your <span style={{ color: '#ff6b35' }}>Fitness Journey</span>?
          </h3>
          <p style={{ 
            fontSize: '1.2rem', 
            marginBottom: '40px',
            opacity: '0.9',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Don't wait any longer. Join thousands of members who have already transformed 
            their lives with Aura Fitness. Your journey to a healthier you starts today!
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ 
              padding: '15px 40px',
              fontSize: '1.1rem'
            }}>
              <i className="fas fa-play"></i> Start Free Trial
            </button>
            <button className="btn btn-outline" style={{ 
              padding: '15px 40px',
              fontSize: '1.1rem'
            }}>
              <i className="fas fa-calendar"></i> Book a Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;