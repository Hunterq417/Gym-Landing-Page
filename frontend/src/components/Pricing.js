import React, { useState, useEffect } from 'react';
import { membershipAPI } from '../services/api';

const Pricing = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await membershipAPI.getPlans();
      setPlans(response.data.plans);
    } catch (error) {
      console.error('Error fetching plans:', error);
      // Fallback to default plans if API fails
      setPlans([
        {
          id: 'basic',
          name: 'Basic Plan',
          price: 29.99,
          duration: 1,
          features: [
            'Access to gym equipment',
            'Basic workout plans',
            'Locker room access',
            'Free parking'
          ]
        },
        {
          id: 'premium',
          name: 'Premium Plan',
          price: 59.99,
          duration: 1,
          features: [
            'Everything in Basic',
            'Group fitness classes',
            'Personal trainer consultation',
            'Sauna and steam room',
            'Nutrition guidance'
          ]
        },
        {
          id: 'vip',
          name: 'VIP Plan',
          price: 99.99,
          duration: 1,
          features: [
            'Everything in Premium',
            'Unlimited personal training',
            '24/7 gym access',
            'Priority booking',
            'Massage therapy',
            'Premium supplements'
          ]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    // You can implement a modal or redirect to signup form
    alert(`Selected ${plan.name} for $${plan.price}/month. Integration with signup form coming soon!`);
  };

  if (loading) {
    return (
      <section id="pricing" className="section">
        <div className="container">
          <div className="section-title">
            <h2>Loading Plans...</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-title fade-in-up">
          <h2>Membership Plans</h2>
          <p>Choose the perfect plan that fits your fitness goals and lifestyle</p>
        </div>

        <div className="grid grid-3">
          {plans.map((plan, index) => (
            <div 
              key={plan.id} 
              className={`card pricing-card fade-in-up ${plan.id === 'premium' ? 'popular' : ''}`}
              style={{ 
                animationDelay: `${index * 0.2}s`,
                position: 'relative',
                textAlign: 'center',
                ...(plan.id === 'premium' && {
                  transform: 'scale(1.05)',
                  border: '3px solid #ff6b35',
                  boxShadow: '0 20px 40px rgba(255, 107, 53, 0.2)'
                })
              }}
            >
              {plan.id === 'premium' && (
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
                  color: 'white',
                  padding: '8px 25px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  boxShadow: '0 5px 15px rgba(255, 107, 53, 0.3)'
                }}>
                  MOST POPULAR
                </div>
              )}
              
              <div className="plan-header" style={{ marginBottom: '30px', paddingTop: plan.id === 'premium' ? '20px' : '0' }}>
                <h3 style={{ 
                  fontSize: '1.8rem', 
                  marginBottom: '10px', 
                  color: '#2c3e50',
                  fontWeight: '700'
                }}>
                  {plan.name}
                </h3>
                
                <div className="price" style={{ marginBottom: '15px' }}>
                  <span style={{ 
                    fontSize: '3rem', 
                    fontWeight: '800', 
                    color: '#ff6b35'
                  }}>
                    ${plan.price}
                  </span>
                  <span style={{ 
                    fontSize: '1.2rem', 
                    color: '#666'
                  }}>
                    /month
                  </span>
                </div>
                
                <p style={{ 
                  color: '#666',
                  fontSize: '0.95rem'
                }}>
                  Perfect for {plan.id === 'basic' ? 'beginners' : plan.id === 'premium' ? 'fitness enthusiasts' : 'serious athletes'}
                </p>
              </div>
              
              <div className="plan-features" style={{ marginBottom: '35px' }}>
                <ul style={{ 
                  listStyle: 'none', 
                  padding: '0',
                  margin: '0'
                }}>
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      marginBottom: '12px',
                      color: '#555',
                      justifyContent: 'flex-start',
                      textAlign: 'left'
                    }}>
                      <i className="fas fa-check-circle" style={{ 
                        color: '#ff6b35', 
                        marginRight: '12px',
                        fontSize: '1.1rem',
                        minWidth: '20px'
                      }}></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button 
                className={`btn ${plan.id === 'premium' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ 
                  width: '100%',
                  padding: '15px 20px',
                  fontSize: '1.1rem',
                  fontWeight: '600'
                }}
                onClick={() => handleSelectPlan(plan)}
              >
                {plan.id === 'basic' ? 'Get Started' : plan.id === 'premium' ? 'Choose Premium' : 'Go VIP'}
              </button>
              
              {plan.id !== 'basic' && (
                <p style={{ 
                  fontSize: '0.85rem', 
                  color: '#999', 
                  marginTop: '15px',
                  marginBottom: '0'
                }}>
                  7-day free trial included
                </p>
              )}
            </div>
          ))}
        </div>
        
        {/* Additional Info */}
        <div className="pricing-info" style={{ 
          marginTop: '60px',
          textAlign: 'center'
        }}>
          <div className="grid grid-3">
            <div className="info-item fade-in-up">
              <i className="fas fa-shield-alt" style={{ 
                fontSize: '2.5rem', 
                color: '#ff6b35', 
                marginBottom: '15px'
              }}></i>
              <h4 style={{ 
                fontSize: '1.3rem', 
                marginBottom: '10px', 
                color: '#2c3e50'
              }}>
                No Commitment
              </h4>
              <p style={{ color: '#666', margin: '0' }}>
                Cancel anytime with no hidden fees or long-term contracts
              </p>
            </div>
            
            <div className="info-item fade-in-up" style={{ animationDelay: '0.2s' }}>
              <i className="fas fa-money-bill-wave" style={{ 
                fontSize: '2.5rem', 
                color: '#ff6b35', 
                marginBottom: '15px'
              }}></i>
              <h4 style={{ 
                fontSize: '1.3rem', 
                marginBottom: '10px', 
                color: '#2c3e50'
              }}>
                Money Back Guarantee
              </h4>
              <p style={{ color: '#666', margin: '0' }}>
                30-day money-back guarantee if you're not completely satisfied
              </p>
            </div>
            
            <div className="info-item fade-in-up" style={{ animationDelay: '0.4s' }}>
              <i className="fas fa-users" style={{ 
                fontSize: '2.5rem', 
                color: '#ff6b35', 
                marginBottom: '15px'
              }}></i>
              <h4 style={{ 
                fontSize: '1.3rem', 
                marginBottom: '10px', 
                color: '#2c3e50'
              }}>
                Family Discounts
              </h4>
              <p style={{ color: '#666', margin: '0' }}>
                Special rates available for families and corporate memberships
              </p>
            </div>
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className="faq-section" style={{ 
          marginTop: '80px',
          background: '#f8f9fa',
          borderRadius: '20px',
          padding: '50px 40px'
        }}>
          <h3 style={{ 
            textAlign: 'center', 
            fontSize: '2.2rem', 
            marginBottom: '40px',
            color: '#2c3e50'
          }}>
            Frequently Asked Questions
          </h3>
          
          <div className="grid grid-2" style={{ gap: '40px' }}>
            <div>
              <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>Can I upgrade or downgrade my plan?</h4>
              <p style={{ color: '#666', margin: '0' }}>
                Yes! You can change your membership plan at any time. Upgrades take effect immediately, 
                while downgrades take effect at your next billing cycle.
              </p>
            </div>
            
            <div>
              <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>Is there a joining fee?</h4>
              <p style={{ color: '#666', margin: '0' }}>
                No joining fees! We believe in transparent pricing. What you see is what you pay, 
                with no hidden costs or surprise charges.
              </p>
            </div>
            
            <div>
              <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>Can I freeze my membership?</h4>
              <p style={{ color: '#666', margin: '0' }}>
                Yes, you can freeze your membership for up to 3 months per year for a small fee. 
                This is perfect for vacations or temporary life changes.
              </p>
            </div>
            
            <div>
              <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>Do you offer student discounts?</h4>
              <p style={{ color: '#666', margin: '0' }}>
                Absolutely! Students with valid ID receive 20% off any membership plan. 
                Contact us for more details about our student program.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;