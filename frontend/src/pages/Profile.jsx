import { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
      });
    }
    // Refresh enrolled courses whenever page is visited
    setCoursesLoading(true);
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      const enrolledData = data.data.enrolledCourses || [];
      
      // Ensure each enrollment has courseId with course details
      const populatedEnrollments = enrolledData.map(enrollment => {
        // Handle both old and new data structures
        if (typeof enrollment === 'string') {
          // Old format: just course ID
          return {
            _id: enrollment,
            courseId: {
              _id: enrollment,
              title: 'Course Loading...',
              category: 'Unknown'
            },
            status: 'enrolled',
            progress: 0
          };
        }
        
        // Ensure courseId is an object with course details
        let courseId = enrollment.courseId;
        if (typeof courseId === 'string') {
          courseId = {
            _id: courseId,
            title: 'Course Loading...',
            category: 'Unknown'
          };
        }
        
        return {
          ...enrollment,
          courseId: courseId || { title: 'Course Title', _id: 'unknown' }
        };
      });
      
      setEnrolledCourses(populatedEnrollments);
      setCoursesLoading(false);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCoursesLoading(false);
    }
  };

  // Get course progress from enrollment data
  const getCourseProgress = (enrollment) => {
    return enrollment.progress || 0;
  };

  // Get course status
  const getCourseStatus = (enrollment) => {
    return enrollment.status || 'enrolled';
  };

  // Calculate statistics based on enrollment status
  const enrolledOnly = enrolledCourses.filter(course => course.status === 'enrolled');
  const completedCourses = enrolledCourses.filter(course => course.status === 'completed').length;
  const inProgressCourses = enrolledCourses.filter(course => course.status === 'inProgress').length;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage({ type: '', text: '' });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await updateProfile(formData);
    setLoading(false);

    if (result.success) {
      setMessage({ type: 'success', text: result.message });
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setLoading(true);

    try {
      await api.put('/auth/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      setMessage({ type: 'success', text: 'Password changed successfully' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to change password',
      });
    }

    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        {/* Welcome Header */}
        <div style={{
          background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
          borderRadius: '16px',
          boxShadow: '0 10px 25px rgba(56, 189, 248, 0.3)',
          padding: '2.5rem',
          marginBottom: '2rem',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-50px', right: '-50px' }}></div>
          <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', bottom: '-30px', left: '-30px' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{
                width: '90px',
                height: '90px',
                backgroundColor: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(10px)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                fontWeight: '700',
                border: '4px solid rgba(255,255,255,0.4)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '0.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                  Welcome back, {user?.name}! 👋
                </h1>
                <p style={{ fontSize: '1rem', opacity: '0.95', marginBottom: '0.75rem' }}>{user?.email}</p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.375rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    <i className="fa-solid fa-book" style={{ marginRight: '0.5rem' }}></i>
                    {enrolledCourses.length} Course{enrolledCourses.length !== 1 ? 's' : ''}
                  </span>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.375rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    <i className="fa-solid fa-check-circle" style={{ marginRight: '0.5rem' }}></i>
                    {completedCourses} Completed
                  </span>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.375rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    <i className="fa-solid fa-hourglass-half" style={{ marginRight: '0.5rem' }}></i>
                    {inProgressCourses} In Progress
                  </span>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.375rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    <i className="fa-solid fa-plus-circle" style={{ marginRight: '0.5rem' }}></i>
                    {enrolledOnly.length} Enrolled
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', marginBottom: '2rem', overflow: 'hidden' }}>
          <div style={{ borderBottom: '2px solid #f0f0f0' }}>
            <nav style={{ display: 'flex' }}>
              <button
                onClick={() => setActiveTab('dashboard')}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'dashboard' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'dashboard' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'dashboard') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'dashboard') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-th-large" style={{ marginRight: '0.5rem' }}></i>
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'settings' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'settings' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'settings') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'settings') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-cog" style={{ marginRight: '0.5rem' }}></i>
                Settings
              </button>
            </nav>
          </div>
        </div>

        {/* Messages */}
        {message.text && (
          <div style={{
            padding: '1rem 1.25rem',
            borderRadius: '10px',
            marginBottom: '2rem',
            backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
            border: `2px solid ${message.type === 'success' ? '#6ee7b7' : '#fecaca'}`,
            color: message.type === 'success' ? '#065f46' : '#991b1b',
            fontSize: '0.938rem',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}>
            <i className={`fas ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`} style={{ fontSize: '1.25rem' }}></i>
            {message.text}
          </div>
        )}

        {/* Dashboard Tab Content */}
        {activeTab === 'dashboard' && (
          <>
            {/* Stats Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {/* Total Enrolled */}
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                padding: '2rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(56, 189, 248, 0.2)';
                e.currentTarget.style.borderColor = '#38BDF8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Total Courses
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{enrolledCourses.length}</p>
                  </div>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(56, 189, 248, 0.2)'
                  }}>
                    <i className="fas fa-book" style={{ color: '#38BDF8', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* Completed Courses */}
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                padding: '2rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.2)';
                e.currentTarget.style.borderColor = '#10b981';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Completed
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{completedCourses}</p>
                  </div>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)'
                  }}>
                    <i className="fas fa-check-circle" style={{ color: '#10b981', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* In Progress */}
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                padding: '2rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.2)';
                e.currentTarget.style.borderColor = '#f59e0b';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      In Progress
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{inProgressCourses}</p>
                  </div>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(245, 158, 11, 0.2)'
                  }}>
                    <i className="fas fa-clock" style={{ color: '#f59e0b', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* Certificates */}
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                padding: '2rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.2)';
                e.currentTarget.style.borderColor = '#8b5cf6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Certificates
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{completedCourses}</p>
                  </div>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.2)'
                  }}>
                    <i className="fas fa-certificate" style={{ color: '#8b5cf6', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <Link to="/courses" style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                padding: '2rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(56, 189, 248, 0.2)';
                e.currentTarget.style.borderColor = '#38BDF8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-search" style={{ color: '#38BDF8', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      Browse Courses
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Discover new courses
                    </p>
                  </div>
                </div>
              </Link>

              <button
                onClick={() => setActiveTab('settings')}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                  padding: '2rem',
                  textAlign: 'left',
                  border: '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.2)';
                  e.currentTarget.style.borderColor = '#8b5cf6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-user-cog" style={{ color: '#8b5cf6', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      My Profile
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Update settings
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* Enrolled Courses */}
            <div style={{ backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
              <div style={{
                padding: '1.75rem 2rem',
                borderBottom: '2px solid #f0f0f0',
                background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
              }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
                  My Enrolled Courses
                </h2>
              </div>

              <div style={{ padding: '2rem' }}>
                {coursesLoading ? (
                  <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                    <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#38BDF8', marginBottom: '1rem' }}></i>
                    <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading your courses...</p>
                  </div>
                ) : enrolledCourses.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                    <div style={{
                      width: '120px',
                      height: '120px',
                      margin: '0 auto 1.5rem',
                      background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <i className="fas fa-book" style={{ fontSize: '4rem', color: '#9ca3af' }}></i>
                    </div>
                    <p style={{ fontSize: '1.5rem', color: '#6b7280', marginBottom: '1rem', fontWeight: '600' }}>No enrolled courses yet</p>
                    <p style={{ fontSize: '1rem', color: '#9ca3af', marginBottom: '2rem' }}>Start your learning journey today!</p>
                    <Link
                      to="/courses"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                        color: '#fff',
                        padding: '1rem 2.5rem',
                        borderRadius: '10px',
                        fontWeight: '700',
                        fontSize: '1rem',
                        textDecoration: 'none',
                        boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
                        transition: 'all 0.3s ease',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(56, 189, 248, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
                      }}
                    >
                      <i className="fas fa-search"></i>
                      Browse Courses
                    </Link>
                  </div>
                ) : (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {enrolledCourses.map((enrollment) => {
                      const progress = getCourseProgress(enrollment);
                      const status = getCourseStatus(enrollment);
                      const isCompleted = status === 'completed';
                      const course = enrollment.courseId || {};
                      
                      // Safely get course properties with fallbacks
                      const courseTitle = course?.title || 'Course Title';
                      const courseCategory = course?.category || 'Unknown';
                      const courseDuration = course?.duration || 0;
                      const courseLevel = course?.level || 'beginner';
                      const courseId = course?._id || enrollment._id;

                      return (
                        <div key={enrollment._id} style={{
                          border: '2px solid #e5e7eb',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          backgroundColor: '#fff'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-5px)';
                          e.currentTarget.style.boxShadow = '0 10px 25px rgba(56, 189, 248, 0.15)';
                          e.currentTarget.style.borderColor = '#38BDF8';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                          e.currentTarget.style.borderColor = '#e5e7eb';
                        }}>
                          <div style={{
                            height: '180px',
                            background: isCompleted 
                              ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                              : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden'
                          }}>
                            {/* Background Icon */}
                            <i className="fas fa-book" style={{ fontSize: '4rem', color: 'rgba(255,255,255,0.2)' }}></i>
                            
                            {/* Status Badge */}
                            <div style={{
                              position: 'absolute',
                              top: '1rem',
                              right: '1rem',
                              background: 'rgba(255,255,255,0.25)',
                              backdropFilter: 'blur(10px)',
                              padding: '0.5rem 1rem',
                              borderRadius: '20px',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              color: '#fff',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem'
                            }}>
                              {isCompleted ? (
                                <>
                                  <i className="fa-solid fa-check-circle"></i>
                                  Completed
                                </>
                              ) : status === 'inProgress' ? (
                                <>
                                  <i className="fa-solid fa-hourglass-half"></i>
                                  In Progress
                                </>
                              ) : (
                                <>
                                  <i className="fa-solid fa-plus-circle"></i>
                                  Enrolled
                                </>
                              )}
                            </div>

                            {/* Category Badge */}
                            {courseCategory && (
                              <div style={{
                                position: 'absolute',
                                top: '1rem',
                                left: '1rem',
                                background: 'rgba(255,255,255,0.95)',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                fontWeight: '700',
                                color: isCompleted ? '#059669' : '#0EA5E9',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}>
                                {courseCategory}
                              </div>
                            )}
                          </div>

                          <div style={{ padding: '1.75rem' }}>
                            <h3 style={{
                              fontSize: '1.25rem',
                              fontWeight: '700',
                              color: '#1f2937',
                              marginBottom: '1rem',
                              lineHeight: '1.4',
                              minHeight: '3rem'
                            }}>
                              {courseTitle}
                            </h3>

                            {/* Progress Section */}
                            <div style={{ marginBottom: '1.5rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                  Progress
                                </span>
                                <span style={{ 
                                  fontSize: '1.125rem', 
                                  fontWeight: '800', 
                                  color: isCompleted ? '#10b981' : '#38BDF8'
                                }}>
                                  {progress}%
                                </span>
                              </div>
                              <div style={{
                                width: '100%',
                                height: '10px',
                                backgroundColor: '#e5e7eb',
                                borderRadius: '10px',
                                overflow: 'hidden',
                                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
                              }}>
                                <div style={{
                                  width: `${progress}%`,
                                  height: '100%',
                                  background: isCompleted 
                                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                    : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                                  borderRadius: '10px',
                                  transition: 'width 0.5s ease',
                                  boxShadow: `0 2px 8px ${isCompleted ? 'rgba(16, 185, 129, 0.3)' : 'rgba(56, 189, 248, 0.3)'}`
                                }}></div>
                              </div>
                            </div>

                            {/* Course Info */}
                            <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                              {courseDuration && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>
                                  <i className="fa-solid fa-clock" style={{ color: '#f59e0b' }}></i>
                                  <span>{courseDuration}h</span>
                                </div>
                              )}
                              {courseLevel && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>
                                  <i className="fa-solid fa-signal" style={{ color: '#8b5cf6' }}></i>
                                  <span style={{ textTransform: 'capitalize' }}>{courseLevel}</span>
                                </div>
                              )}
                            </div>

                            {/* Action Button */}
                            <Link
                              to={`/courses/${courseId}/view`}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                                width: '100%',
                                padding: '1rem',
                                background: isCompleted 
                                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                  : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                                color: '#fff',
                                borderRadius: '10px',
                                fontWeight: '700',
                                fontSize: '0.938rem',
                                textDecoration: 'none',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                boxShadow: isCompleted 
                                  ? '0 4px 15px rgba(16, 185, 129, 0.3)'
                                  : '0 4px 15px rgba(56, 189, 248, 0.3)',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = isCompleted 
                                  ? '0 6px 20px rgba(16, 185, 129, 0.4)'
                                  : '0 6px 20px rgba(56, 189, 248, 0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = isCompleted 
                                  ? '0 4px 15px rgba(16, 185, 129, 0.3)'
                                  : '0 4px 15px rgba(56, 189, 248, 0.3)';
                              }}
                            >
                              {isCompleted ? (
                                <>
                                  <i className="fa-solid fa-certificate"></i>
                                  View Certificate
                                </>
                              ) : (
                                <>
                                  <i className="fa-solid fa-play"></i>
                                  Continue Learning
                                </>
                              )}
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Settings Tab Content */}
        {activeTab === 'settings' && (
          <>
            {/* Update Profile Form */}
            <div style={{ backgroundColor: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
                  <i className="fas fa-user-edit" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
                </div>
                Update Profile
              </h2>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label htmlFor="name" style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease',
                      fontFamily: 'inherit'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease',
                      fontFamily: 'inherit'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: loading ? '#93c5fd' : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                    color: '#fff',
                    padding: '1rem',
                    borderRadius: '10px',
                    fontWeight: '700',
                    fontSize: '1rem',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(56, 189, 248, 0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem'
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(56, 189, 248, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
                    }
                  }}
                >
                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin"></i>
                      Updating...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-save"></i>
                      Update Profile
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Change Password Section */}
            <div style={{ backgroundColor: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderRadius: '16px', padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '45px',
                    height: '45px',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)'
                  }}>
                    <i className="fas fa-lock" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
                  </div>
                  Change Password
                </h2>
                <button
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: showPasswordForm ? '#ef4444' : 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                    color: '#fff',
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  }}
                >
                  {showPasswordForm ? (
                    <>
                      <i className="fa-solid fa-times"></i>
                      Cancel
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-key"></i>
                      Change Password
                    </>
                  )}
                </button>
              </div>

              {showPasswordForm && (
                <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label htmlFor="currentPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      Current Password
                    </label>
                    <input
                      id="currentPassword"
                      name="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e5e7eb',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                        fontFamily: 'inherit'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  <div>
                    <label htmlFor="newPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      New Password
                    </label>
                    <input
                      id="newPassword"
                      name="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e5e7eb',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                        fontFamily: 'inherit'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      Confirm New Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e5e7eb',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                        fontFamily: 'inherit'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                      onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%',
                      background: loading ? '#93c5fd' : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      color: '#fff',
                      padding: '1rem',
                      borderRadius: '10px',
                      fontWeight: '700',
                      fontSize: '1rem',
                      border: 'none',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.75rem'
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)';
                      }
                    }}
                  >
                    {loading ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin"></i>
                        Changing...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-save"></i>
                        Change Password
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;