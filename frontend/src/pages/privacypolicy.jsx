const PrivacyPolicy = () => {
  const sections = [
    {
      title: '1. Information We Collect',
      content: [
        'We collect information that you provide directly to us, including:',
        '• Personal information such as name, email address, and contact details when you create an account',
        '• Payment information when you purchase courses or subscriptions',
        '• Profile information and learning preferences',
        '• Communications you send to us',
        '• Course progress, quiz results, and completion data',
        'We also automatically collect certain information when you use our platform, including device information, IP address, browser type, and usage data through cookies and similar technologies.'
      ]
    },
    {
      title: '2. How We Use Your Information',
      content: [
        'We use the information we collect to:',
        '• Provide, maintain, and improve our services',
        '• Process transactions and send related information',
        '• Send you technical notices, updates, and support messages',
        '• Respond to your comments and questions',
        '• Track your learning progress and provide personalized recommendations',
        '• Communicate about promotions, events, and other news',
        '• Monitor and analyze trends and usage',
        '• Detect, prevent, and address technical issues and fraudulent activity'
      ]
    },
    {
      title: '3. Information Sharing and Disclosure',
      content: [
        'We do not sell your personal information. We may share your information in the following circumstances:',
        '• With service providers who perform services on our behalf',
        '• With instructors for course-related purposes',
        '• When required by law or to respond to legal process',
        '• To protect our rights, property, or safety and that of our users',
        '• With your consent or at your direction',
        '• In connection with a merger, sale, or acquisition of all or part of our company'
      ]
    },
    {
      title: '4. Data Security',
      content: [
        'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:',
        '• Encryption of data in transit and at rest',
        '• Regular security assessments and updates',
        '• Access controls and authentication requirements',
        '• Employee training on data protection',
        'However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.'
      ]
    },
    {
      title: '5. Your Rights and Choices',
      content: [
        'You have certain rights regarding your personal information:',
        '• Access: You can request access to your personal information',
        '• Correction: You can update or correct your information',
        '• Deletion: You can request deletion of your account and data',
        '• Portability: You can request a copy of your data in a portable format',
        '• Opt-out: You can unsubscribe from marketing communications',
        'To exercise these rights, please contact us at privacy@learnplatform.com'
      ]
    },
    {
      title: '6. Cookies and Tracking Technologies',
      content: [
        'We use cookies and similar tracking technologies to collect and track information about your use of our services. You can control cookies through your browser settings. Types of cookies we use:',
        '• Essential cookies: Required for the platform to function',
        '• Analytics cookies: Help us understand how users interact with our platform',
        '• Preference cookies: Remember your settings and preferences',
        '• Marketing cookies: Used to deliver relevant advertisements',
        'For more information, please see our Cookie Policy.'
      ]
    },
    {
      title: '7. Children\'s Privacy',
      content: [
        'Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us so we can delete such information.'
      ]
    },
    {
      title: '8. International Data Transfers',
      content: [
        'Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that differ from your jurisdiction. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.'
      ]
    },
    {
      title: '9. Changes to This Policy',
      content: [
        'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Privacy Policy periodically for any changes.'
      ]
    },
    {
      title: '10. Contact Us',
      content: [
        'If you have any questions about this Privacy Policy, please contact us:',
        '• Email: privacy@learnplatform.com',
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
            Privacy Policy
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
            At LearnPlatform, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.
          </p>
          <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563' }}>
            By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
          </p>
        </div>

        {/* Policy Sections */}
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
            Questions About Your Privacy?
          </h3>
          <p style={{ fontSize: '1rem', opacity: 0.95, marginBottom: '1.5rem' }}>
            We're here to help. Contact our privacy team anytime.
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

export default PrivacyPolicy;