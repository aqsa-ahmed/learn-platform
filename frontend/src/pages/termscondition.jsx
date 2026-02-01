const TermsConditions = () => {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: [
        'By accessing and using LearnPlatform, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.',
        'We reserve the right to modify these terms at any time. Your continued use of the platform after changes constitutes acceptance of the modified terms.'
      ]
    },
    {
      title: '2. User Accounts',
      content: [
        'To access certain features, you must create an account. You agree to:',
        '• Provide accurate, current, and complete information',
        '• Maintain the security of your password',
        '• Notify us immediately of any unauthorized use',
        '• Be responsible for all activities under your account',
        'You must be at least 13 years old to create an account. Users under 18 should have parental consent.'
      ]
    },
    {
      title: '3. Course Access and Licenses',
      content: [
        'When you enroll in a course, you receive a limited, non-exclusive, non-transferable license to access and view the course content for personal, non-commercial use only.',
        'Course access is provided "as-is" and may be updated or modified. While we strive to maintain course availability, we do not guarantee perpetual access.',
        'You may not:',
        '• Share your account credentials with others',
        '• Download, reproduce, or distribute course materials without permission',
        '• Use course content for commercial purposes',
        '• Reverse engineer or attempt to extract source code'
      ]
    },
    {
      title: '4. Payment and Refunds',
      content: [
        'All courses on LearnPlatform are completely free. There is no payment required to enroll in or access course content.',
        'Since courses are free, the refund policy is not applicable. If any paid feature is added in the future, we will update this section accordingly.',
        'If third-party integrations or services are used that require payment, those will be clearly indicated and handled separately.'
      ]
    },
    {
      title: '5. Intellectual Property Rights',
      content: [
        'All content on LearnPlatform, including courses, text, graphics, logos, videos, and software, is the property of LearnPlatform or its content suppliers and is protected by intellectual property laws.',
        'You may not copy, modify, distribute, sell, or lease any part of our services or content without explicit written permission.',
        'User-generated content (comments, forum posts) remains your property, but you grant us a worldwide, royalty-free license to use, display, and distribute such content.'
      ]
    },
    {
      title: '6. User Conduct',
      content: [
        'You agree not to:',
        '• Violate any laws or regulations',
        '• Infringe on intellectual property rights',
        '• Upload malicious code or viruses',
        '• Harass, abuse, or harm other users',
        '• Impersonate others or provide false information',
        '• Spam or send unsolicited communications',
        '• Attempt to gain unauthorized access to our systems',
        '• Use automated systems to access the platform without permission',
        'Violation of these rules may result in account suspension or termination.'
      ]
    },
    {
      title: '7. Content Accuracy',
      content: [
        'While we strive to provide accurate and up-to-date content, we make no warranties about the completeness, reliability, or accuracy of course materials.',
        'Technology evolves rapidly, and some course content may become outdated. We are not responsible for any consequences resulting from reliance on course content.',
        'Instructors are independent contractors, and their views do not necessarily represent those of LearnPlatform.'
      ]
    },
    {
      title: '8. Third-Party Links',
      content: [
        'Our platform may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of these external sites.',
        'Links to third-party sites do not imply endorsement. Use of third-party services is at your own risk.'
      ]
    },
    {
      title: '9. Limitation of Liability',
      content: [
        'To the maximum extent permitted by law, LearnPlatform shall not be liable for:',
        '• Any indirect, incidental, special, or consequential damages',
        '• Loss of profits, data, or goodwill',
        '• Service interruptions or errors',
        '• User-generated content',
        'Our total liability shall not exceed the amount paid by you for the services in the past 12 months.'
      ]
    },
    {
      title: '10. Disclaimer of Warranties',
      content: [
        'Our services are provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.',
        'We do not guarantee that our services will be uninterrupted, secure, or error-free.'
      ]
    },
    {
      title: '11. Termination',
      content: [
        'We reserve the right to suspend or terminate your account at any time for violations of these terms or for any other reason at our sole discretion.',
        'You may terminate your account at any time by contacting us. Upon termination, your right to access courses will cease immediately.',
        'Provisions that should survive termination (including intellectual property rights, disclaimers, and limitations of liability) will remain in effect.'
      ]
    },
    {
      title: '12. Governing Law',
      content: [
        'These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which LearnPlatform operates, without regard to conflict of law provisions.',
        'Any disputes arising from these terms shall be resolved in the courts of our jurisdiction.'
      ]
    },
    {
      title: '13. Changes to Terms',
      content: [
        'We may revise these terms at any time. Material changes will be notified via email or platform notification.',
        'Your continued use of the platform after changes take effect constitutes acceptance of the revised terms.'
      ]
    },
    {
      title: '14. Contact Information',
      content: [
        'For questions about these Terms and Conditions, please contact us:',
        '• Email: legal@learnplatform.com',
        '• Address: 123 Learning St, Tech City, TC 12345',
        '• Phone: +1 (555) 123-4567'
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
            Terms & Conditions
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
          <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '1rem' }}>
            Welcome to LearnPlatform. These Terms and Conditions govern your use of our website and services. Please read them carefully.
          </p>
          <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563' }}>
            By accessing or using LearnPlatform, you agree to be bound by these terms. If you disagree with any part of these terms, you may not access our services.
          </p>
        </div>

        {/* Terms Sections */}
        {sections.map((section, index) => (
          <div 
            key={index}
            style={{
              backgroundColor: '#fff',
              padding: '2.5rem',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              marginBottom: '2rem'
            }}
          >
            <h2 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '700', 
              color: '#1f2937', 
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '1.125rem',
                fontWeight: '700',
                flexShrink: 0
              }}>
                {index + 1}
              </div>
              {section.title}
            </h2>
            
            {section.content.map((paragraph, pIndex) => (
              <p 
                key={pIndex}
                style={{ 
                  fontSize: '0.938rem', 
                  lineHeight: '1.8', 
                  color: '#6b7280',
                  marginBottom: pIndex === section.content.length - 1 ? '0' : '1rem',
                  marginLeft: paragraph.startsWith('•') ? '1rem' : '0'
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        ))}

        {/* Bottom Notice */}
        <div style={{
          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
          padding: '2.5rem',
          borderRadius: '12px',
          color: '#fff',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
            <i className="fa-solid fa-exclamation-triangle" style={{ fontSize: '2rem', marginTop: '0.25rem' }}></i>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.75rem' }}>
                Important Notice
              </h3>
              <p style={{ fontSize: '0.938rem', lineHeight: '1.7', opacity: 0.95 }}>
                These terms constitute a legally binding agreement between you and LearnPlatform. By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms.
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
            Questions About These Terms?
          </h3>
          <p style={{ fontSize: '1rem', opacity: 0.95, marginBottom: '1.5rem' }}>
            Our legal team is here to help clarify any questions you may have.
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
            Contact Legal Team
          </a>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;