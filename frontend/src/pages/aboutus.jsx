import { Link } from 'react-router-dom';

const AboutUs = () => {
  const stats = [
    { icon: 'fa-users', number: '10,000+', label: 'Active Learners' },
    { icon: 'fa-book', number: '150+', label: 'Quality Courses' },
    { icon: 'fa-graduation-cap', number: '50+', label: 'Expert Instructors' },
    { icon: 'fa-star', number: '4.8/5', label: 'Average Rating' }
  ];

  const team = [
    { name: 'Aqsa Zubair', role: 'CEO & Founder', icon: 'fa-user-tie' },
    { name: 'Michael Chen', role: 'Lead Instructor', icon: 'fa-chalkboard-teacher' },
    { name: 'Emily Davis', role: 'Content Director', icon: 'fa-pen-fancy' },
    { name: 'David Wilson', role: 'Tech Lead', icon: 'fa-laptop-code' }
  ];

  const values = [
    { 
      icon: 'fa-lightbulb', 
      title: 'Innovation', 
      description: 'We embrace cutting-edge technologies and teaching methods to deliver the best learning experience.',
      color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    { 
      icon: 'fa-handshake', 
      title: 'Community', 
      description: 'Building a supportive community where developers help each other grow and succeed together.',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    { 
      icon: 'fa-chart-line', 
      title: 'Excellence', 
      description: 'Committed to providing high-quality content and maintaining the highest educational standards.',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    { 
      icon: 'fa-heart', 
      title: 'Passion', 
      description: 'Driven by our love for technology and desire to make programming education accessible to all.',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Hero Section */}
      <div style={{
        background: '#c78aa6',
        padding: '4rem 2rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', top: '-150px', right: '-100px' }}></div>
        <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', bottom: '-100px', left: '-80px' }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            About LearnPlatform
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95, maxWidth: '700px', margin: '0 auto', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
            Empowering developers worldwide with quality education and cutting-edge technology courses
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        {/* Our Story */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
              Our Story
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '0 auto' }}></div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div>
              <div style={{
                width: '100%',
                height: '350px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(102, 126, 234, 0.3)'
              }}>
                <i className="fa-solid fa-rocket" style={{ fontSize: '8rem', color: 'rgba(255,255,255,0.3)' }}></i>
              </div>
            </div>
            
            <div>
              <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '1.5rem' }}>
                Founded in 2024, LearnPlatform emerged from a simple vision: to make quality programming education accessible to everyone, everywhere. We recognized the gap between traditional education and the fast-paced tech industry.
              </p>
              <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '1.5rem' }}>
                Our platform brings together expert instructors, industry professionals, and passionate learners to create a vibrant ecosystem of knowledge sharing and skill development.
              </p>
              <p style={{ fontSize: '1.063rem', lineHeight: '1.8', color: '#4b5563' }}>
                Today, we're proud to serve thousands of students worldwide, helping them transform their careers and achieve their programming goals.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '4rem 2rem',
          borderRadius: '16px',
          marginBottom: '5rem',
          boxShadow: '0 8px 30px rgba(102, 126, 234, 0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(60px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(60px)' }}></div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '2rem',
            textAlign: 'center',
            position: 'relative'
          }}>
            {stats.map((stat, index) => (
              <div key={index}>
                <i className={`fa-solid ${stat.icon}`} style={{ fontSize: '3rem', color: '#fff', marginBottom: '1rem', opacity: 0.9 }}></i>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', marginBottom: '0.5rem' }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
              Our Values
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', margin: '0 auto' }}></div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem'
          }}>
            {values.map((value, index) => (
              <div 
                key={index}
                style={{
                  backgroundColor: '#fff',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  border: '1px solid #f0f0f0',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: value.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem'
                }}>
                  <i className={`fa-solid ${value.icon}`} style={{ fontSize: '1.75rem', color: '#fff' }}></i>
                </div>
                <h3 style={{ fontSize: '1.375rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
                  {value.title}
                </h3>
                <p style={{ fontSize: '0.938rem', lineHeight: '1.7', color: '#6b7280' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
              Meet Our Team
            </h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', margin: '0 auto' }}></div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem'
          }}>
            {team.map((member, index) => (
              <div 
                key={index}
                style={{
                  backgroundColor: '#fff',
                  padding: '2rem',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  border: '1px solid #f0f0f0',
                  textAlign: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                }}
              >
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <i className={`fa-solid ${member.icon}`} style={{ fontSize: '2.5rem', color: '#fff' }}></i>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.5rem' }}>
                  {member.name}
                </h3>
                <p style={{ fontSize: '0.938rem', color: '#f093fb', fontWeight: '600' }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '3.5rem 2rem',
          borderRadius: '16px',
          textAlign: 'center',
          color: '#fff',
          boxShadow: '0 8px 30px rgba(102, 126, 234, 0.3)'
        }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            Ready to Start Learning?
          </h2>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95, marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Join thousands of developers mastering new skills and advancing their careers
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/courses"
              style={{
                padding: '1rem 2.5rem',
                backgroundColor: '#fff',
                color: '#667eea',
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
              Explore Courses
            </Link>
            <Link
              to="/contact"
              style={{
                padding: '1rem 2.5rem',
                backgroundColor: 'transparent',
                color: '#fff',
                border: '2px solid #fff',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fff';
                e.currentTarget.style.color = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#fff';
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;