const CookiePolicy = () => {
  const cookieTypes = [
    {
      icon: 'fa-cog',
      title: 'Essential Cookies',
      color: '#10b981',
      description: 'These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.',
      examples: [
        'Session cookies for user authentication',
        'Security cookies to prevent fraudulent activity',
        'Load balancing cookies for optimal performance',
        'Cookie consent preferences'
      ],
      canDisable: false
    },
    {
      icon: 'fa-chart-line',
      title: 'Analytics Cookies',
      color: '#38bdf8',
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
      examples: [
        'Google Analytics for website traffic analysis',
        'Page view and session duration tracking',
        'Bounce rate and conversion metrics',
        'User behavior patterns'
      ],
      canDisable: true
    },
    {
      icon: 'fa-sliders-h',
      title: 'Preference Cookies',
      color: '#8b5cf6',
      description: 'These cookies allow the website to remember choices you make and provide enhanced, personalized features.',
      examples: [
        'Language preferences',
        'Theme selection (light/dark mode)',
        'Video player settings',
        'Font size and accessibility options'
      ],
      canDisable: true
    },
    {
      icon: 'fa-bullhorn',
      title: 'Marketing Cookies',
      color: '#f59e0b',
      description: 'These cookies track your online activity to help advertisers deliver more relevant advertising or limit how many times you see an ad.',
      examples: [
        'Social media sharing and engagement',
        'Advertising network cookies',
        'Remarketing and retargeting pixels',
        'Campaign performance tracking'
      ],
      canDisable: true
    }
  ];

  const thirdPartyServices = [
    { name: 'Google Analytics', purpose: 'Website analytics and user behavior tracking' },
    { name: 'YouTube', purpose: 'Embedded video content delivery' },
    { name: 'Stripe', purpose: 'Secure payment processing' },
    { name: 'Facebook Pixel', purpose: 'Social media integration and advertising' },
    { name: 'Cloudflare', purpose: 'Content delivery and DDoS protection' }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        padding: '4rem 2rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-150px', right: '-100px' }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginBottom: '1rem' }}>
            Cookie Policy
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95 }}>
            Last Updated: January 31, 2026
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
        {/* Introduction */}
        <div style={{
          backgroundColor: '#fff',
          padding: '2.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '2rem',
          borderLeft: '4px solid #10b981'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
            What Are Cookies?
          </h2>
          <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '1rem' }}>
            Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
          </p>
          <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563' }}>
            At LearnPlatform, we use cookies and similar technologies to enhance your learning experience, analyze site usage, and assist in our marketing efforts. This policy explains what cookies we use and why.
          </p>
        </div>

        {/* Cookie Types */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem', textAlign: 'center' }}>
            Types of Cookies We Use
          </h2>

          {cookieTypes.map((cookie, index) => (
            <div 
              key={index}
              style={{
                backgroundColor: '#fff',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                marginBottom: '1.5rem',
                border: '1px solid #f0f0f0',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = cookie.color;
                e.currentTarget.style.boxShadow = `0 4px 15px ${cookie.color}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#f0f0f0';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'start', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  backgroundColor: cookie.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <i className={`fa-solid ${cookie.icon}`} style={{ fontSize: '1.75rem', color: '#fff' }}></i>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                      {cookie.title}
                    </h3>
                    <span style={{
                      padding: '0.375rem 0.875rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      backgroundColor: cookie.canDisable ? '#fef3c7' : '#d1fae5',
                      color: cookie.canDisable ? '#92400e' : '#065f46'
                    }}>
                      {cookie.canDisable ? 'OPTIONAL' : 'REQUIRED'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.938rem', lineHeight: '1.7', color: '#6b7280', marginBottom: '1rem' }}>
                    {cookie.description}
                  </p>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      Examples:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
                      {cookie.examples.map((example, eIndex) => (
                        <li key={eIndex} style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Third-Party Services */}
        <div style={{
          backgroundColor: '#fff',
          padding: '2.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>
            Third-Party Cookies
          </h2>
          <p style={{ fontSize: '0.938rem', lineHeight: '1.7', color: '#6b7280', marginBottom: '1.5rem' }}>
            We use various third-party services that may set cookies on your device. These services help us provide better functionality and analyze our platform's performance.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {thirdPartyServices.map((service, index) => (
              <div 
                key={index}
                style={{
                  padding: '1.25rem',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981'
                  }}></div>
                  <span style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937' }}>
                    {service.name}
                  </span>
                </div>
                <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  {service.purpose}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cookie Duration */}
        <div style={{
          backgroundColor: '#fff',
          padding: '2.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>
            Cookie Duration
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div style={{ padding: '1.5rem', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '1px solid #10b981' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fa-solid fa-clock" style={{ color: '#10b981' }}></i>
                Session Cookies
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                Temporary cookies deleted when you close your browser
              </p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: '#eff6ff', borderRadius: '8px', border: '1px solid #38bdf8' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fa-solid fa-calendar" style={{ color: '#38bdf8' }}></i>
                Persistent Cookies
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                Remain on your device for a set period (typically 1-12 months)
              </p>
            </div>
          </div>
        </div>

        {/* Managing Cookies */}
        <div style={{
          backgroundColor: '#fff',
          padding: '2.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>
            Managing Your Cookie Preferences
          </h2>
          <p style={{ fontSize: '0.938rem', lineHeight: '1.7', color: '#6b7280', marginBottom: '1.5rem' }}>
            You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              'Using our cookie consent banner when you first visit our website',
              'Adjusting your browser settings to refuse all or specific cookies',
              'Deleting cookies that have already been placed on your device',
              'Visiting the privacy settings of third-party services'
            ].map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                <i className="fa-solid fa-check-circle" style={{ color: '#10b981', fontSize: '1.25rem', marginTop: '0.125rem' }}></i>
                <p style={{ fontSize: '0.938rem', color: '#6b7280', margin: 0 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#fef3c7',
            borderRadius: '8px',
            border: '1px solid #f59e0b'
          }}>
            <p style={{ fontSize: '0.875rem', color: '#92400e', margin: 0 }}>
              <strong>Note:</strong> Disabling certain cookies may affect the functionality of our platform and limit your access to some features.
            </p>
          </div>
        </div>

        {/* Browser Instructions */}
        <div style={{
          backgroundColor: '#fff',
          padding: '2.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem' }}>
            Browser-Specific Instructions
          </h2>
          <p style={{ fontSize: '0.938rem', lineHeight: '1.7', color: '#6b7280', marginBottom: '1rem' }}>
            Most browsers allow you to control cookies through their settings. Here are links to cookie management guides for popular browsers:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {['Chrome', 'Firefox', 'Safari', 'Edge'].map((browser, index) => (
              <a
                key={index}
                href="#"
                style={{
                  padding: '1rem',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  textDecoration: 'none',
                  color: '#10b981',
                  fontWeight: '600',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#10b981';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                  e.currentTarget.style.color = '#10b981';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {browser}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
          padding: '2.5rem',
          borderRadius: '12px',
          textAlign: 'center',
          color: '#fff',
          boxShadow: '0 8px 30px rgba(56, 189, 248, 0.3)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
            Questions About Cookies?
          </h3>
          <p style={{ fontSize: '1rem', opacity: 0.95, marginBottom: '1.5rem' }}>
            If you have any questions about our use of cookies, please contact us.
          </p>
          <a
            href="mailto:privacy@learnplatform.com"
            style={{
              padding: '1rem 2.5rem',
              backgroundColor: '#fff',
              color: '#0ea5e9',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              display: 'inline-block'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Contact Privacy Team
          </a>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;