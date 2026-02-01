import { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Social Media Data
  const socialMedia = [
    { name: 'Facebook', link: 'https://facebook.com', icon: 'fa-brands fa-facebook-f', color: '#1877F2' },
    { name: 'Twitter', link: 'https://twitter.com', icon: 'fa-brands fa-twitter', color: '#1DA1F2' },
    { name: 'Instagram', link: 'https://instagram.com', icon: 'fa-brands fa-instagram', color: '#E4405F' },
    { name: 'LinkedIn', link: 'https://linkedin.com', icon: 'fa-brands fa-linkedin-in', color: '#0A66C2' },
    { name: 'YouTube', link: 'https://youtube.com', icon: 'fa-brands fa-youtube', color: '#FF0000' },
    { name: 'Pinterest', link: 'https://pinterest.com', icon: 'fa-brands fa-pinterest-p', color: '#E60023' },
    { name: 'Vimeo', link: 'https://vimeo.com', icon: 'fa-brands fa-vimeo-v', color: '#1AB7EA' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
        padding: '0.75rem 0',
        fontSize: '0.875rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Left side - Contact info */}
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <a href="mailto:support@learnplatform.com" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#fff',
              textDecoration: 'none',
              transition: 'opacity 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
              <i className="fa-solid fa-envelope"></i> support@learnplatform.com
            </a>
            <a href="tel:+15551234567" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#fff',
              textDecoration: 'none',
              transition: 'opacity 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
              <i className="fa-solid fa-phone"></i> +1 (555) 123-4567
            </a>
          </div>

          {/* Right side - Social & Auth */}
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'center'
          }}>
            {/* Social Media Icons */}
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              alignItems: 'center'
            }}>
              {socialMedia.map((social, index) => (
                <a 
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  style={{
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.2)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>

            {/* Separator */}
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>|</span>

            {/* Auth Links */}
            {user ? (
              <div style={{ 
                display: 'flex', 
                gap: '1rem', 
                alignItems: 'center',
                background: 'rgba(255,255,255,0.15)',
                padding: '0.5rem 1rem',
                borderRadius: '50px',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.875rem',
                    color: '#fff',
                    border: '2px solid rgba(255,255,255,0.3)'
                  }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ 
                    fontWeight: '600',
                    color: '#fff'
                  }}>
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={logout}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: 'none',
                    color: '#fff',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.4rem 1rem',
                    borderRadius: '50px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                  }}
                >
                  <i className="fa-solid fa-sign-out-alt"></i> Logout
                </button>
              </div>
            ) : (
              <div style={{ 
                display: 'flex', 
                gap: '0.75rem',
                alignItems: 'center'
              }}>
                <Link to="/login" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: '600',
                  padding: '0.5rem 1.25rem',
                  borderRadius: '50px',
                  background: 'rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease',
                  fontSize: '0.875rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <i className="fa-solid fa-sign-in-alt"></i> Login
                </Link>
                <Link to="/register" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#667eea',
                  textDecoration: 'none',
                  fontWeight: '600',
                  padding: '0.5rem 1.25rem',
                  borderRadius: '50px',
                  background: '#fff',
                  transition: 'all 0.3s ease',
                  fontSize: '0.875rem',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}>
                  <i className="fa-solid fa-user-plus"></i> Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav style={{
        backgroundColor: '#fff',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: '70px'
        }}>
          {/* Logo */}
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            gap: '0.5rem'
          }}>
            <i className="fa-solid fa-graduation-cap" style={{
              fontSize: '1.75rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}></i>
            <span style={{
              fontSize: '1.75rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Learn</span>
            <span style={{
              fontSize: '1.75rem',
              fontWeight: '800',
              color: '#1f2937'
            }}>Platform</span>
          </Link>

          {/* Desktop Menu */}
          <div style={{
            display: 'none',
            gap: '2rem',
            alignItems: 'center',
            '@media (min-width: 768px)': {
              display: 'flex'
            }
          }} className="desktop-menu">
            <Link to="/" style={{
              color: isActive('/') ? '#667eea' : '#374151',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.938rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '0.5rem 0',
              borderBottom: isActive('/') ? '3px solid #667eea' : '3px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/')) {
                e.currentTarget.style.color = '#667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/')) {
                e.currentTarget.style.color = '#374151';
              }
            }}>
              <i className="fa-solid fa-home"></i> Home
            </Link>

            <Link to="/courses" style={{
              color: isActive('/courses') ? '#667eea' : '#374151',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.938rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '0.5rem 0',
              borderBottom: isActive('/courses') ? '3px solid #667eea' : '3px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/courses')) {
                e.currentTarget.style.color = '#667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/courses')) {
                e.currentTarget.style.color = '#374151';
              }
            }}>
              <i className="fa-solid fa-book"></i> Courses
            </Link>

            <Link to="/blogs" style={{
              color: isActive('/blogs') ? '#667eea' : '#374151',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.938rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '0.5rem 0',
              borderBottom: isActive('/blogs') ? '3px solid #667eea' : '3px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/blogs')) {
                e.currentTarget.style.color = '#667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/blogs')) {
                e.currentTarget.style.color = '#374151';
              }
            }}>
              <i className="fa-solid fa-blog"></i> Blog
            </Link>

            <Link to="/about" style={{
              color: isActive('/about') ? '#667eea' : '#374151',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.938rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '0.5rem 0',
              borderBottom: isActive('/about') ? '3px solid #667eea' : '3px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/about')) {
                e.currentTarget.style.color = '#667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/about')) {
                e.currentTarget.style.color = '#374151';
              }
            }}>
              <i className="fa-solid fa-info-circle"></i> About
            </Link>

            <Link to="/contact" style={{
              color: isActive('/contact') ? '#667eea' : '#374151',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.938rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '0.5rem 0',
              borderBottom: isActive('/contact') ? '3px solid #667eea' : '3px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/contact')) {
                e.currentTarget.style.color = '#667eea';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/contact')) {
                e.currentTarget.style.color = '#374151';
              }
            }}>
              <i className="fa-solid fa-envelope"></i> Contact
            </Link>

            {user && (
              user.role === 'admin' ? (
                <Link to="/admin/dashboard" style={{
                  color: isActive('/admin/dashboard') ? '#667eea' : '#374151',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '0.938rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  padding: '0.5rem 0',
                  borderBottom: isActive('/admin/dashboard') ? '3px solid #667eea' : '3px solid transparent',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/admin/dashboard')) {
                    e.currentTarget.style.color = '#667eea';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/admin/dashboard')) {
                    e.currentTarget.style.color = '#374151';
                  }
                }}>
                  <i className="fa-solid fa-gear"></i> Settings
                </Link>
              ) : (
                <Link to="/profile" style={{
                  color: isActive('/profile') ? '#667eea' : '#374151',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '0.938rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  padding: '0.5rem 0',
                  borderBottom: isActive('/profile') ? '3px solid #667eea' : '3px solid transparent',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/profile')) {
                    e.currentTarget.style.color = '#667eea';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/profile')) {
                    e.currentTarget.style.color = '#374151';
                  }
                }}>
                  <i className="fa-solid fa-user"></i> Profile
                </Link>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'block',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#667eea'
            }}
            className="mobile-menu-btn"
          >
            <i className={mobileMenuOpen ? 'fa-solid fa-times' : 'fa-solid fa-bars'}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            display: 'block',
            backgroundColor: '#fff',
            borderTop: '1px solid #e5e7eb',
            padding: '1rem 2rem'
          }} className="mobile-menu">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{
                color: isActive('/') ? '#667eea' : '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.938rem',
                textTransform: 'uppercase',
                padding: '0.75rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i className="fa-solid fa-home"></i> Home
              </Link>
              <Link to="/courses" onClick={() => setMobileMenuOpen(false)} style={{
                color: isActive('/courses') ? '#667eea' : '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.938rem',
                textTransform: 'uppercase',
                padding: '0.75rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i className="fa-solid fa-book"></i> Courses
              </Link>
              <Link to="/blogs" onClick={() => setMobileMenuOpen(false)} style={{
                color: isActive('/blogs') ? '#667eea' : '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.938rem',
                textTransform: 'uppercase',
                padding: '0.75rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i className="fa-solid fa-blog"></i> Blog
              </Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} style={{
                color: isActive('/about') ? '#667eea' : '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.938rem',
                textTransform: 'uppercase',
                padding: '0.75rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i className="fa-solid fa-info-circle"></i> About
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} style={{
                color: isActive('/contact') ? '#667eea' : '#374151',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.938rem',
                textTransform: 'uppercase',
                padding: '0.75rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <i className="fa-solid fa-envelope"></i> Contact
              </Link>
              {user && (
                user.role === 'admin' ? (
                  <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} style={{
                    color: isActive('/admin/dashboard') ? '#667eea' : '#374151',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '0.938rem',
                    textTransform: 'uppercase',
                    padding: '0.75rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fa-solid fa-gear"></i> Settings
                  </Link>
                ) : (
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} style={{
                    color: isActive('/profile') ? '#667eea' : '#374151',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '0.938rem',
                    textTransform: 'uppercase',
                    padding: '0.75rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fa-solid fa-user"></i> Profile
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* CSS for responsive menu */}
      <style jsx>{`
        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none !important;
          }
          .desktop-menu {
            display: flex !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-menu {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;