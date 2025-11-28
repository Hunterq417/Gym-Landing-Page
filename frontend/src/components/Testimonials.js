import React, { useState } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c27fa4db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      review: 'Aura Fitness has completely transformed my life! The trainers are incredibly knowledgeable and supportive. I\'ve lost 25 pounds and gained so much confidence. The 24/7 access is perfect for my busy schedule.',
      achievement: 'Lost 25 lbs in 4 months'
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      review: 'The equipment here is top-notch and the facility is always clean. I love the group classes, especially the HIIT sessions. The community atmosphere keeps me motivated to come back every day.',
      achievement: 'Built 15 lbs of muscle'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Nurse',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5,
      review: 'After working long hospital shifts, Aura Fitness is my sanctuary. The sauna and massage therapy help me recover, and the personal training sessions have improved my overall strength and energy levels.',
      achievement: 'Improved overall wellness'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5,
      review: 'The VIP membership is worth every penny. Having unlimited personal training has helped me achieve goals I never thought possible. The nutrition coaching has been a game-changer for my lifestyle.',
      achievement: 'Ran first marathon at 45'
    },
    {
      id: 5,
      name: 'Lisa Williams',
      role: 'Teacher',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80',
      rating: 5,
      review: 'Aura Fitness makes fitness fun and accessible. The variety of classes keeps things interesting, and the staff genuinely cares about each member\'s progress. I\'ve never felt stronger or more confident!',
      achievement: 'Completed first triathlon'
    },
    {
      id: 6,
      name: 'James Park',
      role: 'IT Consultant',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5,
      review: 'As someone who spent years sitting at a desk, Aura Fitness helped me completely transform my health. The flexibility of the facility and the expertise of the trainers made all the difference.',
      achievement: 'Reversed pre-diabetes'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 3 >= testimonials.length ? 0 : prev + 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 3 < 0 ? Math.max(0, testimonials.length - 3) : prev - 3));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star`}
        style={{ 
          color: i < rating ? '#ff6b35' : '#e1e1e1',
          marginRight: '3px'
        }}
      ></i>
    ));
  };

  const currentTestimonials = testimonials.slice(currentSlide, currentSlide + 3);

  return (
    <section id="testimonials" className="section" style={{ background: '#f8f9fa' }}>
      <div className="container">
        <div className="section-title fade-in-up">
          <h2>What Our Members Say</h2>
          <p>Real stories from real people who transformed their lives at Aura Fitness</p>
        </div>

        <div className="testimonials-slider">
          <div className="grid grid-3" style={{ position: 'relative' }}>
            {currentTestimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="card testimonial-card fade-in-up"
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  position: 'relative',
                  paddingTop: '40px'
                }}
              >
                {/* Quote Icon */}
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '30px',
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 5px 15px rgba(255, 107, 53, 0.3)'
                }}>
                  <i className="fas fa-quote-left" style={{ color: 'white', fontSize: '1rem' }}></i>
                </div>

                {/* Rating */}
                <div className="rating" style={{ marginBottom: '20px' }}>
                  {renderStars(testimonial.rating)}
                </div>

                {/* Review */}
                <p style={{
                  color: '#666',
                  fontSize: '1rem',
                  lineHeight: '1.6',
                  marginBottom: '25px',
                  fontStyle: 'italic'
                }}>
                  "{testimonial.review}"
                </p>

                {/* Achievement Badge */}
                <div style={{
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  color: 'white',
                  padding: '8px 15px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  textAlign: 'center',
                  marginBottom: '25px',
                  display: 'inline-block'
                }}>
                  🏆 {testimonial.achievement}
                </div>

                {/* Member Info */}
                <div className="member-info" style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingTop: '20px',
                  borderTop: '1px solid #e1e1e1'
                }}>
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      marginRight: '15px',
                      border: '3px solid #ff6b35'
                    }}
                  />
                  <div>
                    <h4 style={{
                      color: '#2c3e50',
                      fontSize: '1.1rem',
                      marginBottom: '5px',
                      fontWeight: '600'
                    }}>
                      {testimonial.name}
                    </h4>
                    <p style={{
                      color: '#666',
                      fontSize: '0.9rem',
                      margin: '0'
                    }}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="slider-controls" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '40px',
            gap: '20px'
          }}>
            <button 
              onClick={prevSlide}
              className="slider-btn"
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '2px solid #ff6b35',
                background: 'white',
                color: '#ff6b35',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                fontSize: '1.2rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ff6b35';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'white';
                e.target.style.color = '#ff6b35';
              }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            <div className="slider-dots" style={{ display: 'flex', gap: '10px' }}>
              {Array.from({ length: Math.ceil(testimonials.length / 3) }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i * 3)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    background: i === Math.floor(currentSlide / 3) ? '#ff6b35' : '#ccc',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>

            <button 
              onClick={nextSlide}
              className="slider-btn"
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '2px solid #ff6b35',
                background: 'white',
                color: '#ff6b35',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                fontSize: '1.2rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ff6b35';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'white';
                e.target.style.color = '#ff6b35';
              }}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="success-stats" style={{ 
          marginTop: '80px',
          background: 'linear-gradient(135deg, #2c3e50, #34495e)',
          borderRadius: '20px',
          padding: '50px 40px',
          color: 'white'
        }}>
          <div className="grid grid-3">
            <div className="stat-item text-center">
              <h3 style={{ 
                fontSize: '3rem', 
                marginBottom: '10px',
                color: '#ff6b35',
                fontWeight: '800'
              }}>
                98%
              </h3>
              <p style={{ fontSize: '1.2rem', margin: '0' }}>Member Satisfaction</p>
            </div>
            
            <div className="stat-item text-center">
              <h3 style={{ 
                fontSize: '3rem', 
                marginBottom: '10px',
                color: '#ff6b35',
                fontWeight: '800'
              }}>
                500+
              </h3>
              <p style={{ fontSize: '1.2rem', margin: '0' }}>Success Stories</p>
            </div>
            
            <div className="stat-item text-center">
              <h3 style={{ 
                fontSize: '3rem', 
                marginBottom: '10px',
                color: '#ff6b35',
                fontWeight: '800'
              }}>
                4.9★
              </h3>
              <p style={{ fontSize: '1.2rem', margin: '0' }}>Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;