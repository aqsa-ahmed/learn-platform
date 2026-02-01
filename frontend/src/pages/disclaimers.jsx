const Disclaimers = () => {
  const disclaimers = [
    {
      icon: 'fa-graduation-cap',
      title: 'Educational Purpose',
      content: [
        'The content provided on LearnPlatform is for educational and informational purposes only. While we strive to provide accurate and up-to-date information, we make no representations or warranties of any kind about the completeness, accuracy, reliability, or suitability of the course content.',
        'Learning outcomes may vary based on individual effort, prior knowledge, and dedication. We do not guarantee specific results, job placements, or career advancement as a result of completing our courses.'
      ]
    },
    {
      icon: 'fa-briefcase',
      title: 'Professional Advice',
      content: [
        'The information provided through our courses should not be considered professional advice. Our platform does not provide legal, financial, medical, or other professional services.',
        'Always seek the advice of qualified professionals in their respective fields for specific situations requiring expert consultation. Any reliance you place on information from our courses is strictly at your own risk.'
      ]
    },
    {
      icon: 'fa-shield-alt',
      title: 'No Warranties',
      content: [
        'Our courses and services are provided "as is" without any warranties, express or implied, including but not limited to:',
        '• Warranties of merchantability or fitness for a particular purpose',
        '• Warranties that the content is error-free or will meet your requirements',
        '• Warranties regarding the availability or continuity of services',
        'We reserve the right to modify, suspend, or discontinue any course or service at any time without prior notice.'
      ]
    },
    {
      icon: 'fa-code',
      title: 'Technical Accuracy',
      content: [
        'Technology evolves rapidly, and programming languages, frameworks, and best practices change frequently. While we make every effort to keep our content current, some course material may become outdated.',
        'We are not responsible for any issues, bugs, or problems that may arise from implementing techniques or code demonstrated in our courses. Always test code in development environments before production use.',
        'Third-party tools, libraries, and platforms mentioned in courses are subject to change by their respective owners.'
      ]
    },
    {
      icon: 'fa-link',
      title: 'External Resources',
      content: [
        'Our courses may contain links to external websites, documentation, or resources. These links are provided for convenience and informational purposes only.',
        'We do not endorse, control, or assume responsibility for the content, privacy policies, or practices of any third-party sites or services. Access and use of external resources is at your own risk.',
        'We are not liable for any damage or loss caused by or in connection with the use of any external content or resources.'
      ]
    },
    {
      icon: 'fa-user-shield',
      title: 'User Responsibility',
      content: [
        'You are solely responsible for:',
        '• Your use of the platform and course content',
        '• Any consequences resulting from applying knowledge gained',
        '• Maintaining the security of your account credentials',
        '• Ensuring compliance with applicable laws and regulations',
        '• Verifying the accuracy and applicability of information before implementation',
        'We strongly recommend practicing in safe environments and following industry best practices.'
      ]
    },
    {
      icon: 'fa-exclamation-circle',
      title: 'Limitation of Liability',
      content: [
        'To the fullest extent permitted by law, LearnPlatform, its instructors, and affiliates shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from:',
        '• Use or inability to use our services',
        '• Errors or inaccuracies in course content',
        '• Unauthorized access to your account or data',
        '• Any other matter relating to our services',
        'This limitation applies regardless of the legal theory on which the claim is based.'
      ]
    },
    {
      icon: 'fa-certificate',
      title: 'Certificates and Credentials',
      content: [
        'Certificates of completion issued by LearnPlatform indicate successful completion of course requirements as defined by the instructor. These certificates:',
        '• Are not accredited qualifications or professional certifications',
        '• Do not guarantee employment or professional recognition',
        '• May not be recognized by employers or educational institutions',
        'The value and recognition of our certificates depend on the recipient\'s presentation and the evaluating organization\'s criteria.'
      ]
    },
    {
      icon: 'fa-globe',
      title: 'Geographic Limitations',
      content: [
        'Our services may not be available in all countries or regions. Content may not be appropriate for all locations due to legal, cultural, or technical differences.',
        'Users are responsible for ensuring their use of our platform complies with local laws and regulations. We make no representation that our content is appropriate or available for use in all locations.'
      ]
    },
    {
      icon: 'fa-sync-alt',
      title: 'Changes and Updates',
      content: [
        'We reserve the right to:',
        '• Modify, update, or discontinue any course or content',
        '• Change pricing and access terms',
        '• Update these disclaimers at any time',
        'Continued use of our platform after changes constitutes acceptance of updated disclaimers. We encourage you to review this page periodically.'
      ]
    }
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
            Disclaimers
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
          borderLeft: '4px solid #f59e0b'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
            <i className="fa-solid fa-info-circle" style={{ fontSize: '2rem', color: '#f59e0b', marginTop: '0.25rem' }}></i>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
                Important Information
              </h2>
              <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563' }}>
                Please read these disclaimers carefully before using LearnPlatform. By accessing and using our services, you acknowledge and agree to these disclaimers. If you do not agree with any part of these disclaimers, please do not use our platform.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer Sections */}
        {disclaimers.map((disclaimer, index) => (
          <div 
            key={index}
            style={{
              backgroundColor: '#fff',
              padding: '2.5rem',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              marginBottom: '2rem',
              border: '1px solid #f0f0f0',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#10b981';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#f0f0f0';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
            }}
          >
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <i className={`fa-solid ${disclaimer.icon}`} style={{ fontSize: '1.5rem', color: '#fff' }}></i>
              </div>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '700', 
                color: '#1f2937',
                margin: 0
              }}>
                {disclaimer.title}
              </h2>
            </div>
            
            {disclaimer.content.map((paragraph, pIndex) => (
              <p 
                key={pIndex}
                style={{ 
                  fontSize: '0.938rem', 
                  lineHeight: '1.8', 
                  color: '#6b7280',
                  marginBottom: pIndex === disclaimer.content.length - 1 ? '0' : '1rem',
                  marginLeft: paragraph.startsWith('•') ? '1rem' : '0'
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        ))}

        {/* Final Notice */}
        <div style={{
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          padding: '2.5rem',
          borderRadius: '12px',
          color: '#fff',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
            <i className="fa-solid fa-exclamation-triangle" style={{ fontSize: '2.5rem', marginTop: '0.25rem' }}></i>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                Acknowledgment
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: '1.7', opacity: 0.95, marginBottom: '1rem' }}>
                By using LearnPlatform, you acknowledge that you have read, understood, and agree to be bound by these disclaimers. You accept all risks associated with the use of our platform and course content.
              </p>
              <p style={{ fontSize: '1rem', lineHeight: '1.7', opacity: 0.95 }}>
                These disclaimers should be read in conjunction with our Terms and Conditions and Privacy Policy. In case of any conflict, the Terms and Conditions shall prevail.
              </p>
            </div>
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
            Questions or Concerns?
          </h3>
          <p style={{ fontSize: '1rem', opacity: 0.95, marginBottom: '1.5rem' }}>
            If you have any questions about these disclaimers, please don't hesitate to contact us.
          </p>
          <a
            href="mailto:legal@learnplatform.com"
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
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Disclaimers;