//home.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Counter Component with Animation
function StatCounter({ targetCount, label, delay }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const target = parseInt(targetCount.replace(/\D/g, ''));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setTimeout(() => {
      const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(counter);
        } else {
          setCount(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(counter);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, targetCount, delay]);

  return (
    <div ref={counterRef} style={{
      padding: '2rem 1rem'
    }}>
      <h3 style={{
        fontSize: 'clamp(3rem, 6vw, 4rem)',
        fontWeight: '900',
        marginBottom: '0.5rem',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
      }}>
        {count}{targetCount.includes('+') ? '+' : ''}
      </h3>
      <p style={{
        fontSize: '1.125rem',
        fontWeight: '400',
        color: '#fff',
        opacity: '0.95'
      }}>
        {label}
      </p>
    </div>
  );
}

function Home() {
  const { user } = useContext(AuthContext);

  const tutorials = [
    {
      title: 'HTML & CSS',
      description: 'Complete Web Design with HTML5 and CSS3.',
      icon: '</>',
      iconColor: '#667eea',
      link: '/courses'
    },
    {
      title: 'JavaScript',
      description: 'Master JavaScript from basics to advanced.',
      icon: '</>',
      link: '/courses'
    },
    {
      title: 'React.js',
      description: 'Build modern web apps with React.',
      icon: '</>',
      link: '/courses'
    },
    {
      title: 'Node.js',
      description: 'Backend development with Node.js.',
      icon: '</>',
      link: '/courses'
    },
  ];

  const stats = [
    { count: '50+', label: 'Courses' },
    { count: '100+', label: 'Tutorials' },
    { count: '10000+', label: 'Students' },
    { count: '24/7', label: 'Support' }
  ];

  const latestPosts = [
    {
      title: 'GETTING STARTED WITH REACT.JS',
      date: 'January 27, 2026',
      link: '/courses'
    },
    {
      title: 'JAVASCRIPT ES6 FEATURES',
      date: 'January 25, 2026',
      link: '/courses'
    }
  ];

  return (
    <div className="home-page" style={{ backgroundColor: '#fff', fontFamily: 'Arial, sans-serif' }}>
      {/* Hero Section with Fixed Background */}
      <section style={{
        background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=600&fit=crop") center/cover',
        backgroundAttachment: 'fixed',
        color: '#fff',
        padding: '8rem 1rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container" style={{ 
          position: 'relative', 
          zIndex: 1, 
          maxWidth: '900px', 
          margin: '0 auto', 
          padding: '0 1rem' 
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '800',
            marginBottom: '1.5rem',
            lineHeight: '1.1',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
            color: '#fff'
          }}>
            PROGRAMMING TUTORIALS
          </h1>
          <h2 style={{
            fontSize: 'clamp(1.125rem, 3vw, 1.5rem)',
            fontWeight: '400',
            marginBottom: '2rem',
            textShadow: '1px 1px 4px rgba(0,0,0,0.3)',
            color: '#fff'
          }}>
            We provide large collection of tutorials.
          </h2>
          
          {/* Dots Indicator */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            marginBottom: '2.5rem'
          }}>
            <span style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.5)',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.5)',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.5)',
              display: 'inline-block'
            }}></span>
          </div>

          <Link to="/Courses" style={{
            display: 'inline-block',
            padding: '1rem 3rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: '50px',
            fontWeight: '700',
            fontSize: '1rem',
            textDecoration: 'none',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            transition: 'all 0.3s ease',
            border: 'none',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
          }}>
            Explore More
          </Link>
        </div>
      </section>

      {/* Our Tutorials Section */}
      <section style={{ 
        padding: '5rem 1rem', 
        backgroundColor: '#f9fafb'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '3.5rem',
            color: '#1f2937'
          }}>
            Our Tutorials
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0',
            maxWidth: '100%'
          }}>
            {tutorials.map((tutorial, index) => (
              <div key={index} style={{
                background: index % 2 === 0 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                  : 'linear-gradient(135deg, #8b94ea 0%, #9575cd 100%)',
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                cursor: 'pointer',
                minHeight: '420px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  margin: '0 auto 1.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: '#fff',
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}>
                  {tutorial.icon}
                </div>
                <h3 style={{
                  fontSize: '1.75rem',
                  fontWeight: '600',
                  marginBottom: '1rem',
                  color: '#fff'
                }}>
                  {tutorial.title}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  marginBottom: '2rem',
                  lineHeight: '1.6',
                  fontSize: '1rem'
                }}>
                  {tutorial.description}
                </p>
                <Link to={tutorial.link} style={{
                  display: 'inline-block',
                  padding: '0.875rem 2.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  borderRadius: '50px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  textDecoration: 'none',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}>
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section style={{
        padding: '4rem 1rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          filter: 'blur(60px)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          left: '-50px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          filter: 'blur(60px)'
        }}></div>

        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            textAlign: 'center'
          }}>
            {stats.map((stat, index) => (
              <StatCounter 
                key={index} 
                targetCount={stat.count} 
                label={stat.label}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section style={{ 
        background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1920&h=600&fit=crop") center/cover',
        backgroundAttachment: 'fixed',
        padding: '11rem 1rem',
        textAlign: 'right',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '350px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container" style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 2.75vw, 4.87rem)',
            fontWeight: '700',
            marginBottom: '0.25rem',
            textAlign: 'right',
            color: '#fff',
            lineHeight: '1.2',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
          }}>
            CUSTOMIZE YOUR LEARNING TO
          </h2>
          <h2 style={{
            fontSize: 'clamp(3rem, 2.75vw, 4.87rem)',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            filter: 'drop-shadow(2px 2px 8px rgba(0,0,0,0.5))'
          }}>
            ACHIEVE YOUR GOALS
          </h2>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section style={{ 
        padding: '5rem 1rem', 
        backgroundColor: '#f9fafb'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.5rem)',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '1rem',
            color: '#2d3748',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            LATEST FROM BLOG
          </h2>
          
          {/* Dots Indicator */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '3rem'
          }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'inline-block'
            }}></span>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              display: 'inline-block'
            }}></span>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {latestPosts.map((post, index) => (
              <Link key={index} to={post.link} style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '2.5rem 2rem',
                textAlign: 'center',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                border: '1px solid #e5e7eb'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.2)';
                e.currentTarget.style.borderColor = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#2d3748',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  lineHeight: '1.4'
                }}>
                  {post.title}
                </h3>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#718096',
                  fontStyle: 'italic',
                  margin: 0
                }}>
                  {post.date}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;