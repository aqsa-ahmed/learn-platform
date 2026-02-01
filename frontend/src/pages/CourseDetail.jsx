import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import Footer from '../components/footer';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const { data } = await api.get(`/courses/${id}`);
      setCourse(data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching course:', error);
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      alert('Please login to enroll in this course');
      navigate('/login');
      return;
    }

    setEnrolling(true);
    try {
      await api.post(`/courses/${id}/enroll`);
      alert('Successfully enrolled in course!');
      navigate('/user/dashboard');
    } catch (error) {
      console.error('Error enrolling:', error);
      alert(error.response?.data?.message || 'Failed to enroll in course');
    } finally {
      setEnrolling(false);
    }
  };

  const isEnrolled = user && course?.enrolledUsers?.some(u => u === user._id || u._id === user._id);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ textAlign: 'center' }}>
          <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#38BDF8', marginBottom: '1rem' }}></i>
          <p style={{ color: '#6b7280', fontSize: '1.125rem', fontWeight: '500' }}>Loading course...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{
            width: '120px',
            height: '120px',
            margin: '0 auto 1.5rem',
            background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <i className="fa-solid fa-exclamation-circle" style={{ fontSize: '4rem', color: '#ef4444' }}></i>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>Course Not Found</h2>
          <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '2rem' }}>The course you're looking for doesn't exist</p>
          <Link to="/courses" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
            color: '#fff',
            borderRadius: '10px',
            fontWeight: '700',
            fontSize: '0.938rem',
            textDecoration: 'none',
            boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(56, 189, 248, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
          }}>
            <i className="fa-solid fa-arrow-left"></i>
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
        padding: '4rem 2rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-150px', right: '-150px' }}></div>
        <div style={{ position: 'absolute', width: '250px', height: '250px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', bottom: '-75px', left: '-75px' }}></div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Link to="/courses" style={{
            color: '#fff',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '2rem',
            opacity: 0.95,
            fontSize: '0.938rem',
            fontWeight: '600',
            padding: '0.5rem 1rem',
            backgroundColor: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
          }}>
            <i className="fa-solid fa-arrow-left"></i>
            Back to Courses
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(300px, 1fr)', gap: '3rem', alignItems: 'start' }}>
            <div>
              {course.category && (
                <div style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(255,255,255,0.25)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  {course.category}
                </div>
              )}

              <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                {course.title}
              </h1>

              <p style={{ fontSize: '1.125rem', opacity: 0.95, marginBottom: '2rem', lineHeight: '1.6' }}>
                {course.description}
              </p>

              {/* Course Stats */}
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {course.duration && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '8px' }}>
                    <i className="fa-solid fa-clock" style={{ fontSize: '1.125rem' }}></i>
                    <span style={{ fontWeight: '600' }}>{course.duration} hours</span>
                  </div>
                )}
                {course.level && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '8px' }}>
                    <i className="fa-solid fa-signal" style={{ fontSize: '1.125rem' }}></i>
                    <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{course.level}</span>
                  </div>
                )}
                {course.enrolledUsers && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '8px' }}>
                    <i className="fa-solid fa-users" style={{ fontSize: '1.125rem' }}></i>
                    <span style={{ fontWeight: '600' }}>{course.enrolledUsers.length} students</span>
                  </div>
                )}
              </div>
            </div>

            {/* Enrollment Card */}
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '2rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              position: 'sticky',
              top: '2rem'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1f2937', marginBottom: '0.5rem' }}>
                  Free
                </div>
                <div style={{ color: '#6b7280', fontSize: '0.875rem', fontWeight: '600' }}>Completely free course</div>
              </div>

              {isEnrolled ? (
                <div>
                  <div style={{
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    color: '#065f46',
                    fontWeight: '700',
                    border: '2px solid #6ee7b7'
                  }}>
                    <i className="fa-solid fa-check-circle" style={{ marginRight: '0.5rem' }}></i>
                    You're enrolled!
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280', textAlign: 'center', fontWeight: '500' }}>
                    Access course materials from your dashboard
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: enrolling ? '#93c5fd' : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    cursor: enrolling ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!enrolling) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(56, 189, 248, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!enrolling) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
                    }
                  }}
                >
                  {enrolling ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin"></i>
                      Enrolling...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-check"></i>
                      Enroll Now
                    </>
                  )}
                </button>
              )}

              {/* What's Included */}
              <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px solid #f0f0f0' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
                  This course includes:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { icon: 'fa-play-circle', text: 'Video lectures' },
                    { icon: 'fa-file-alt', text: 'Course materials' },
                    { icon: 'fa-certificate', text: 'Certificate of completion' },
                    { icon: 'fa-infinity', text: 'Lifetime access' }
                  ].map((item, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', color: '#374151', fontWeight: '500' }}>
                      <i className={`fa-solid ${item.icon}`} style={{ color: '#38BDF8', fontSize: '1rem' }}></i>
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        {isEnrolled ? (
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '45px',
                height: '45px',
                background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)'
              }}>
                <i className="fas fa-book-open" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
              </div>
              Course Content
            </h2>

            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '3rem', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  margin: '0 auto 1.5rem',
                  background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className="fa-solid fa-graduation-cap" style={{ fontSize: '3rem', color: '#38BDF8' }}></i>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
                  Welcome to the Course!
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '2rem', fontSize: '1rem' }}>
                  Course materials and lessons will be displayed here
                </p>
                <div style={{
                  padding: '2rem',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderRadius: '12px',
                  textAlign: 'left',
                  maxWidth: '600px',
                  margin: '0 auto',
                  border: '2px solid #e5e7eb'
                }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fa-solid fa-rocket" style={{ color: '#38BDF8' }}></i>
                    Coming Soon:
                  </h4>
                  <ul style={{ paddingLeft: '1.5rem', color: '#374151', fontSize: '0.938rem', lineHeight: '2' }}>
                    <li>Video lessons</li>
                    <li>Downloadable resources</li>
                    <li>Quizzes and assignments</li>
                    <li>Discussion forum</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            padding: '4rem',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(0,0,0,0.08)'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              margin: '0 auto 1.5rem',
              background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <i className="fa-solid fa-lock" style={{ fontSize: '3rem', color: '#9ca3af' }}></i>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
              Enroll to Access Course Content
            </h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem', fontSize: '1rem' }}>
              This course content is only available to enrolled students
            </p>
            <button
              onClick={handleEnroll}
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1.125rem',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(56, 189, 248, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
              }}
            >
              <i className="fa-solid fa-check"></i>
              Enroll Now
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CourseDetail;