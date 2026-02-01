import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    newUsersThisMonth: 0,
    totalCourses: 0,
    totalBlogs: 0
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [showCourses, setShowCourses] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [showBlogs, setShowBlogs] = useState(false);
  const [search, setSearch] = useState('');
  const [searchBlogs, setSearchBlogs] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchCourses();
    fetchBlogs();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/admin/stats');
      setStats(data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/courses');
      setCourses(data.data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setCoursesLoading(false);
    }
  };

  const fetchBlogs = async () => {
    try {
      const { data } = await api.get('/blogs');
      setBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setBlogsLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await api.put(`/admin/users/${userId}/toggle-status`);
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/admin/users/${userId}`);
        fetchUsers();
        fetchStats();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem' }}>
        {/* Hero Header */}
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
                <i className="fas fa-tachometer-alt"></i>
              </div>
              <div>
                <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '0.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                  Admin Dashboard 🎯
                </h1>
                <p style={{ fontSize: '1rem', opacity: '0.95', marginBottom: '0.75rem' }}>Manage your platform effectively</p>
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
                    <i className="fa-solid fa-shield-halved" style={{ marginRight: '0.5rem' }}></i>
                    Administrator
                  </span>
                  <Link to="/" style={{
                    display: 'inline-block',
                    padding: '0.375rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    textDecoration: 'none',
                    color: '#fff',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)';
                  }}>
                    <i className="fa-solid fa-home" style={{ marginRight: '0.5rem' }}></i>
                    Back to Home
                  </Link>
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
                onClick={() => setActiveTab('overview')}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'overview' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'overview' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'overview') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'overview') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-chart-line" style={{ marginRight: '0.5rem' }}></i>
                Overview
              </button>
              <button
                onClick={() => setActiveTab('users')}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'users' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'users' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'users') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'users') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-users" style={{ marginRight: '0.5rem' }}></i>
                Users
              </button>
              <button
                onClick={() => {
                  setActiveTab('courses');
                  if (!showCourses) setShowCourses(true);
                }}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'courses' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'courses' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'courses') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'courses') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-book" style={{ marginRight: '0.5rem' }}></i>
                Courses
              </button>
              <button
                onClick={() => {
                  setActiveTab('blogs');
                  if (!showBlogs) setShowBlogs(true);
                }}
                style={{
                  padding: '1.25rem 2rem',
                  fontSize: '0.938rem',
                  fontWeight: '600',
                  borderBottom: activeTab === 'blogs' ? '3px solid #38BDF8' : '3px solid transparent',
                  color: activeTab === 'blogs' ? '#38BDF8' : '#6b7280',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'blogs') e.target.style.color = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'blogs') e.target.style.color = '#6b7280';
                }}
              >
                <i className="fas fa-blog" style={{ marginRight: '0.5rem' }}></i>
                Blogs
              </button>
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {/* Total Users */}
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
                      Total Users
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{stats.totalUsers}</p>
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
                    <i className="fas fa-users" style={{ color: '#38BDF8', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* Active Users */}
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
                      Active Users
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{stats.activeUsers}</p>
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
                    <i className="fas fa-user-check" style={{ color: '#10b981', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* New This Month */}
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
                      New This Month
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{stats.newUsersThisMonth}</p>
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
                    <i className="fas fa-user-plus" style={{ color: '#8b5cf6', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* Total Courses */}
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
                      Total Courses
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{stats.totalCourses}</p>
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
                    <i className="fas fa-book" style={{ color: '#f59e0b', fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>

              {/* Total Blogs */}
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
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.2)';
                e.currentTarget.style.borderColor = '#ef4444';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Total Blogs
                    </p>
                    <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1f2937', margin: 0 }}>{stats.totalBlogs}</p>
                  </div>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.2)'
                  }}>
                    <i className="fas fa-blog" style={{ color: '#ef4444', fontSize: '2rem' }}></i>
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
              <button
                onClick={() => {
                  setActiveTab('courses');
                  setShowCourses(true);
                }}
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
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(56, 189, 248, 0.2)';
                  e.currentTarget.style.borderColor = '#38BDF8';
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
                    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-book" style={{ color: '#38BDF8', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      Manage Courses
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Add, edit, delete courses
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('blogs');
                  setShowBlogs(true);
                }}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                  padding: '2rem',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  border: '2px solid transparent',
                  cursor: 'pointer'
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
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-blog" style={{ color: '#10b981', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      Manage Blogs
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Add, edit, delete blogs
                    </p>
                  </div>
                </div>
              </button>

              <Link to="/admin/tutorials" style={{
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
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.2)';
                e.currentTarget.style.borderColor = '#8b5cf6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-graduation-cap" style={{ color: '#8b5cf6', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      Manage Tutorials
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Add, edit, delete tutorials
                    </p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/categories" style={{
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
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.2)';
                e.currentTarget.style.borderColor = '#f59e0b';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    marginRight: '1.25rem'
                  }}>
                    <i className="fas fa-tags" style={{ color: '#f59e0b', fontSize: '2rem' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.25rem' }}>
                      Categories
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                      Manage course categories
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </>
        )}
        {/* Blogs Tab */}
        {activeTab === 'blogs' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <div style={{
              padding: '1.75rem 2rem',
              borderBottom: '2px solid #f0f0f0',
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '45px',
                    height: '45px',
                    background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                  }}>
                    <i className="fas fa-blog" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
                  </div>
                  All Blogs
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={searchBlogs}
                    onChange={(e) => setSearchBlogs(e.target.value)}
                    placeholder="Search blogs..."
                    style={{
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '0.875rem',
                      outline: 'none',
                      minWidth: '250px',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <Link
                    to="/admin/blogs/create"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1.5rem',
                      background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontWeight: '700',
                      fontSize: '0.875rem',
                      textDecoration: 'none',
                      boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)',
                      transition: 'all 0.3s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(16, 185, 129, 0.3)';
                    }}
                  >
                    <i className="fas fa-plus"></i>
                    Add Blog
                  </Link>
                </div>
              </div>
            </div>

            <div style={{ overflow: 'auto' }}>
              {blogsLoading ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                  <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#10b981', marginBottom: '1rem' }}></i>
                  <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading blogs...</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Title
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Author
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Category
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody style={{ backgroundColor: '#fff' }}>
                    {blogs.filter(b => {
                      if (!searchBlogs) return true;
                      const q = searchBlogs.toLowerCase();
                      return (b.title || '').toLowerCase().includes(q) || (b.author || '').toLowerCase().includes(q) || (b.category || '').toLowerCase().includes(q);
                    }).map(blog => (
                      <tr key={blog._id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background-color 0.2s ease' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fff'}>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.938rem', fontWeight: '600', color: '#1f2937' }}>
                          {blog.title}
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ fontSize: '0.938rem', fontWeight: '600', color: '#1f2937' }}>{blog.author || '—'}</div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <span style={{
                            padding: '0.375rem 0.875rem',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            borderRadius: '20px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            backgroundColor: '#d1fae5',
                            color: '#065f46'
                          }}>
                            {blog.category || 'Uncategorized'}
                          </span>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                          <Link
                            to={`/admin/blogs/${blog._id}/edit`}
                            style={{
                              marginRight: '1rem',
                              color: '#10b981',
                              textDecoration: 'none',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className="fas fa-edit" style={{ marginRight: '0.375rem' }}></i>
                            Edit
                          </Link>
                          <button
                            onClick={async () => {
                              if (!confirm('Delete this blog?')) return;
                              try {
                                await api.delete(`/blogs/${blog._id}`);
                                fetchBlogs();
                              } catch (err) {
                                console.error(err);
                                alert('Failed to delete blog');
                              }
                            }}
                            style={{
                              color: '#ef4444',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className="fas fa-trash" style={{ marginRight: '0.375rem' }}></i>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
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
                  <i className="fas fa-users" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
                </div>
                All Users
              </h2>
            </div>
            
            <div style={{ overflow: 'auto' }}>
              {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                  <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#38BDF8', marginBottom: '1rem' }}></i>
                  <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading users...</p>
                </div>
              ) : users.length === 0 ? (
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
                    <i className="fas fa-users" style={{ fontSize: '4rem', color: '#9ca3af' }}></i>
                  </div>
                  <p style={{ fontSize: '1.5rem', color: '#6b7280', marginBottom: '1rem', fontWeight: '600' }}>No users found</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        User
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Email
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Status
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Joined
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody style={{ backgroundColor: '#fff' }}>
                    {users.map((user) => (
                      <tr key={user._id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background-color 0.2s ease' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fff'}>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                              width: '45px',
                              height: '45px',
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              fontWeight: '700',
                              fontSize: '1.125rem',
                              marginRight: '1rem',
                              boxShadow: '0 2px 8px rgba(56, 189, 248, 0.3)'
                            }}>
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ fontSize: '0.938rem', fontWeight: '600', color: '#1f2937' }}>{user.name}</div>
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
                          {user.email}
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <span style={{
                            padding: '0.375rem 0.875rem',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            borderRadius: '20px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            backgroundColor: user.isActive ? '#d1fae5' : '#fee2e2',
                            color: user.isActive ? '#065f46' : '#991b1b'
                          }}>
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                          <button
                            onClick={() => handleToggleStatus(user._id)}
                            style={{
                              marginRight: '1rem',
                              color: user.isActive ? '#ef4444' : '#10b981',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className={`fas fa-${user.isActive ? 'ban' : 'check-circle'}`} style={{ marginRight: '0.375rem' }}></i>
                            {user.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            style={{
                              color: '#ef4444',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className="fas fa-trash" style={{ marginRight: '0.375rem' }}></i>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <div style={{
              padding: '1.75rem 2rem',
              borderBottom: '2px solid #f0f0f0',
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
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
                    <i className="fas fa-book" style={{ color: '#fff', fontSize: '1.25rem' }}></i>
                  </div>
                  All Courses
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search courses..."
                    style={{
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '0.875rem',
                      outline: 'none',
                      minWidth: '250px',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#38BDF8'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <Link
                    to="/admin/courses/create"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1.5rem',
                      background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontWeight: '700',
                      fontSize: '0.875rem',
                      textDecoration: 'none',
                      boxShadow: '0 2px 8px rgba(56, 189, 248, 0.3)',
                      transition: 'all 0.3s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(56, 189, 248, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(56, 189, 248, 0.3)';
                    }}
                  >
                    <i className="fas fa-plus"></i>
                    Add Course
                  </Link>
                </div>
              </div>
            </div>

            <div style={{ overflow: 'auto' }}>
              {coursesLoading ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                  <i className="fas fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#38BDF8', marginBottom: '1rem' }}></i>
                  <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading courses...</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Title
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Category
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Cost
                      </th>
                      <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody style={{ backgroundColor: '#fff' }}>
                    {courses.filter(c => {
                      if (!search) return true;
                      const q = search.toLowerCase();
                      return (c.title || '').toLowerCase().includes(q) || (c.category || '').toLowerCase().includes(q);
                    }).map(course => (
                      <tr key={course._id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background-color 0.2s ease' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fff'}>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.938rem', fontWeight: '600', color: '#1f2937' }}>
                          {course.title}
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <span style={{
                            padding: '0.375rem 0.875rem',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            borderRadius: '20px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            backgroundColor: '#dbeafe',
                            color: '#1e40af'
                          }}>
                            {course.category}
                          </span>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.938rem', fontWeight: '700', color: '#10b981' }}>
                          Free
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                          <Link
                            to={`/admin/courses/${course._id}/edit`}
                            style={{
                              marginRight: '1rem',
                              color: '#38BDF8',
                              textDecoration: 'none',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className="fas fa-edit" style={{ marginRight: '0.375rem' }}></i>
                            Edit
                          </Link>
                          <button
                            onClick={async () => {
                              if (!confirm('Delete this course?')) return;
                              try {
                                await api.delete(`/courses/${course._id}`);
                                fetchCourses();
                              } catch (err) {
                                console.error(err);
                                alert('Failed to delete course');
                              }
                            }}
                            style={{
                              color: '#ef4444',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.opacity = '0.7'}
                            onMouseLeave={(e) => e.target.style.opacity = '1'}
                          >
                            <i className="fas fa-trash" style={{ marginRight: '0.375rem' }}></i>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;