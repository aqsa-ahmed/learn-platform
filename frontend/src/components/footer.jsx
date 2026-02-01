import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: '#1f2937',
      color: '#fff',
      padding: '1rem 0 0',
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      borderTop: '4px solid',
      borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%) 1',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative gradient overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '00px',
        background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%)',
        pointerEvents: 'none'
      }}></div>

      <div className="container" style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: '0 1rem',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* About Us Column */}
          <div>
            {/* Logo */}
            <div style={{ 
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: '1.625rem',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Learn</span>
                <span style={{
                  fontSize: '1.625rem',
                  fontWeight: '700',
                  color: '#fff'
                }}>Platform</span>
              </div>
            </div>

            <p style={{
              lineHeight: '1.7',
              fontSize: '0.938rem',
              color: '#9ca3af',
              marginBottom: '1.5rem'
            }}>
              A modern learning platform for developers. Master programming languages and cutting-edge technologies with our comprehensive courses and resources.
            </p>

            {/* Social Links */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '1.5rem'
            }}>
              {(() => {
                const socialLinks = {
                  facebook: 'https://www.facebook.com/YourPage',
                  twitter: 'https://twitter.com/YourHandle',
                  linkedin: 'https://www.linkedin.com/in/YourProfile',
                  github: 'https://github.com/YourRepo'
                };

                return Object.entries(socialLinks).map(([social, url]) => (
                  <a
                    key={social}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 10px rgba(102, 126, 234, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = '0 6px 15px rgba(102, 126, 234, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(102, 126, 234, 0.3)';
                    }}
                  >
                    <i className={`fa-brands fa-${social}`} style={{ fontSize: '1.125rem' }}></i>
                  </a>
                ));
              })()}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#fff',
              position: 'relative',
              paddingBottom: '0.5rem'
            }}>
              Quick Links
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '2px'
              }}></span>
            </h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              margin: 0
            }}>
              {[
                { to: '/courses', label: 'Courses' },
                { to: '/blogs', label: 'Blog' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <Link 
                    to={link.to} 
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.938rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#667eea';
                      e.currentTarget.style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Courses Column */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#fff',
              position: 'relative',
              paddingBottom: '0.5rem'
            }}>
              Popular Courses
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '2px'
              }}></span>
            </h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              margin: 0
            }}>
              {[
                { id: '1', title: 'Python Programming Fundamentals' },
                { id: '6', title: 'React.js - Complete Guide' },
                { id: '11', title: 'SQL & Database Design Essentials' },
                { id: '12', title: 'Full Stack Web Development Bootcamp' }
              ].map((course, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <Link 
                    to="/courses"
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.938rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#667eea';
                      e.currentTarget.style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#fff',
              position: 'relative',
              paddingBottom: '0.5rem'
            }}>
              Legal
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '2px'
              }}></span>
            </h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              margin: 0
            }}>
              {[
                { to: '/privacy-policy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms & Conditions' },
                { to: '/cookie-policy', label: 'Cookie Policy' },
                { to: '/disclaimers', label: 'Disclaimers' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <Link 
                    to={link.to} 
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.938rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#667eea';
                      e.currentTarget.style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, #667eea 50%, transparent 100%)',
          margin: '2rem 0',
          opacity: 0.3
        }}></div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingBottom: '2rem'
        }}>
          <p style={{
            color: '#9ca3af',
            fontSize: '0.875rem',
            margin: 0
          }}>
            © {currentYear} LearnPlatform. All rights reserved.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center'
          }}>
            <span style={{
              color: '#9ca3af',
              fontSize: '0.875rem'
            }}>Made with</span>
            <i className="fa-solid fa-heart" style={{
              color: '#667eea',
              fontSize: '0.875rem'
            }}></i>
            <span style={{
              color: '#9ca3af',
              fontSize: '0.875rem'
            }}>by</span>
            <span style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>Aqsa Zubair</span>
            <span style={{
              color: '#9ca3af',
              fontSize: '0.875rem'
            }}>- Full Stack Developer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;