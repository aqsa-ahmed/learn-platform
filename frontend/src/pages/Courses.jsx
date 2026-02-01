import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Courses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample courses data (use this if API doesn't have courses yet)
  const sampleCourses = [
    {
      _id: '1',
      title: 'Python Programming Fundamentals',
      description: 'Master the basics of Python programming from scratch. Learn syntax, data types, control structures, and functions.',
      category: 'Python',
      level: 'beginner',
      duration: 40,
      instructor: 'Dr. Sarah Johnson',
      enrolledUsers: []
    },
    {
      _id: '2',
      title: 'Advanced Python: OOP & Design Patterns',
      description: 'Deep dive into object-oriented programming, design patterns, decorators, generators, and advanced Python concepts.',
      category: 'Python',
      level: 'advanced',
      duration: 60,
      instructor: 'Michael Chen',
      enrolledUsers: []
    },
    {
      _id: '3',
      title: 'Java Programming Basics',
      description: 'Start your journey with Java. Learn core concepts, OOP principles, and build your first Java applications.',
      category: 'Java',
      level: 'beginner',
      duration: 45,
      instructor: 'Robert Kumar',
      enrolledUsers: []
    },
    {
      _id: '4',
      title: 'Advanced Java & Spring Framework',
      description: 'Master enterprise Java development with Spring Boot, microservices, and advanced design patterns.',
      category: 'Java',
      level: 'advanced',
      duration: 80,
      instructor: 'Jennifer Lee',
      enrolledUsers: []
    },
    {
      _id: '5',
      title: 'JavaScript Essentials for Beginners',
      description: 'Learn JavaScript from scratch. Master DOM manipulation, events, and modern ES6+ features.',
      category: 'JavaScript',
      level: 'beginner',
      duration: 35,
      instructor: 'Alex Martinez',
      enrolledUsers: []
    },
    {
      _id: '6',
      title: 'React.js - Complete Guide',
      description: 'Build modern, reactive web applications with React. Learn hooks, state management, and best practices.',
      category: 'JavaScript',
      level: 'intermediate',
      duration: 65,
      instructor: 'Sophie Anderson',
      enrolledUsers: []
    },
    {
      _id: '7',
      title: 'Cybersecurity Fundamentals',
      description: 'Introduction to cybersecurity concepts, threats, and defense mechanisms. Perfect for beginners.',
      category: 'Security',
      level: 'beginner',
      duration: 40,
      instructor: 'Dr. Karen White',
      enrolledUsers: []
    },
    {
      _id: '8',
      title: 'Ethical Hacking & Penetration Testing',
      description: 'Learn ethical hacking techniques, penetration testing methodologies, and security assessment.',
      category: 'Security',
      level: 'advanced',
      duration: 90,
      instructor: 'Marcus Johnson',
      enrolledUsers: []
    },
    {
      _id: '9',
      title: 'Web Application Security',
      description: 'Secure your web applications against OWASP Top 10 vulnerabilities and common attack vectors.',
      category: 'Security',
      level: 'intermediate',
      duration: 55,
      instructor: 'Lisa Chen',
      enrolledUsers: []
    },
    {
      _id: '10',
      title: 'C++ Programming from Scratch',
      description: 'Learn C++ fundamentals including pointers, memory management, and object-oriented programming.',
      category: 'C++',
      level: 'beginner',
      duration: 48,
      instructor: 'Thomas Anderson',
      enrolledUsers: []
    },
    {
      _id: '11',
      title: 'SQL & Database Design Essentials',
      description: 'Master SQL queries, database design principles, and relational database management.',
      category: 'Database',
      level: 'beginner',
      duration: 42,
      instructor: 'Patricia Moore',
      enrolledUsers: []
    },
    {
      _id: '12',
      title: 'Full Stack Web Development Bootcamp',
      description: 'Complete web development course covering HTML, CSS, JavaScript, React, Node.js, and databases.',
      category: 'Web Development',
      level: 'beginner',
      duration: 120,
      instructor: 'Jessica Brown',
      enrolledUsers: []
    }
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/courses');
      // Use API data if available, otherwise use sample data
      setCourses(data.data && data.data.length > 0 ? data.data : sampleCourses);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Fallback to sample data if API fails
      setCourses(sampleCourses);
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    if (!user) {
      // Redirect to login if user is not logged in
      navigate('/login');
      return;
    }

    // Prevent admin from enrolling in courses
    if (user.role === 'admin') {
      alert('Admins cannot enroll in courses. Please use a regular user account.');
      return;
    }

    setEnrolling(courseId);
    try {
      const response = await api.post(`/courses/${courseId}/enroll`);
      
      // Update user in localStorage and context
      const updatedUser = response.data.data.user;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update the user context
      if (user) {
        user.enrolledCourses = updatedUser.enrolledCourses;
      }
      
      // Fetch updated courses to show enrollment status
      await fetchCourses();
      
      // Show success message
      alert('Successfully enrolled in course!');
      setEnrolling(null);
    } catch (error) {
      console.error('Error enrolling:', error);
      const errorMessage = error.response?.data?.message || 'Failed to enroll in course';
      alert(errorMessage);
      setEnrolling(null);
    }
  };

  const categories = ['all', ...new Set(courses.map(c => c.category).filter(Boolean))];
  
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Check if user is enrolled in a course
  const isUserEnrolled = (courseId) => {
    if (!user || !user.enrolledCourses) return false;
    return user.enrolledCourses.some(ec => {
      // Handle both old format (just ID) and new format (object with courseId)
      if (typeof ec === 'string') {
        return ec === courseId;
      }
      return ec.courseId === courseId || ec.courseId?._id === courseId;
    });
  };

  // Get course progress from enrollment data
  const getCourseProgress = (courseId) => {
    if (!user || !user.enrolledCourses) return 0;
    
    const enrollment = user.enrolledCourses.find(ec => {
      if (typeof ec === 'string') {
        return ec === courseId;
      }
      return ec.courseId === courseId || ec.courseId?._id === courseId;
    });
    
    return enrollment ? enrollment.progress || 0 : 0;
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        padding: '4rem 2rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(168, 237, 234, 0.3)'
      }}>
        <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-100px', right: '-100px' }}></div>
        <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', bottom: '-50px', left: '-50px' }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            Explore Our Courses
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95, textShadow: '1px 1px 2px rgba(0,0,0,0.1)', maxWidth: '800px', margin: '0 auto' }}>
            Learn new skills and advance your career with our expert-led courses. All courses are completely free!
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem' }}>
        {/* Search and Category Filter */}
        <div style={{ marginBottom: '3rem' }}>
          {/* Search Bar */}
          <div style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            <div style={{ position: 'relative' }}>
              <i className="fa-solid fa-search" style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '1.25rem' }}></i>
              <input
                type="text"
                placeholder="Search courses by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.25rem 1.25rem 4rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  outline: 'none',
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                }}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '0.875rem 1.75rem',
                  borderRadius: '25px',
                  border: '2px solid',
                  borderColor: selectedCategory === category ? '#a8edea' : '#e5e7eb',
                  backgroundColor: selectedCategory === category ? '#a8edea' : '#fff',
                  color: selectedCategory === category ? '#fff' : '#374151',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: selectedCategory === category ? '0 4px 15px rgba(168, 237, 234, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontSize: '0.875rem'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.borderColor = '#667eea';
                    e.currentTarget.style.color = '#667eea';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.color = '#374151';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3.5rem', color: '#a8edea', marginBottom: '1.5rem' }}></i>
            <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading courses...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <i className="fa-solid fa-book" style={{ fontSize: '4.5rem', color: '#d1d5db', marginBottom: '1.5rem' }}></i>
            <p style={{ fontSize: '1.5rem', color: '#6b7280', fontWeight: '600', marginBottom: '0.5rem' }}>No courses found</p>
            <p style={{ fontSize: '1rem', color: '#9ca3af' }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredCourses.map((course) => {
              const isEnrolled = isUserEnrolled(course._id);
              const progress = isEnrolled ? getCourseProgress(course._id) : 0;

              return (
                <div
                  key={course._id}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease',
                    border: '2px solid #e5e7eb',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(168, 237, 234, 0.25)';
                    e.currentTarget.style.borderColor = '#667eea';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                    e.currentTarget.style.borderColor = '#e5e7eb';
                  }}
                >
                  {/* Course Image */}
                  <div style={{
                    height: '200px',
                    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}>
                    <i className="fa-solid fa-book-open" style={{ fontSize: '4.5rem', color: 'rgba(255,255,255,0.3)' }}></i>
                    
                    {/* Category Badge */}
                    {course.category && (
                      <div style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: '#a8edea',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                      }}>
                        {course.category}
                      </div>
                    )}

                    {/* Enrolled Badge */}
                    {isEnrolled && (
                      <div style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: '#10b981',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: '#fff',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <i className="fa-solid fa-check-circle"></i>
                        Enrolled
                      </div>
                    )}
                  </div>

                  {/* Course Content */}
                  <div style={{ padding: '1.75rem' }}>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      color: '#1f2937',
                      marginBottom: '0.75rem',
                      minHeight: '3rem',
                      lineHeight: '1.4'
                    }}>
                      {course.title}
                    </h3>

                    <p style={{
                      fontSize: '0.938rem',
                      color: '#6b7280',
                      marginBottom: '1.5rem',
                      minHeight: '3.5rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      lineHeight: '1.6'
                    }}>
                      {course.description}
                    </p>

                    {/* Progress Bar - Only show if enrolled */}
                    {isEnrolled && (
                      <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase' }}>
                            Progress
                          </span>
                          <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#a8edea' }}>
                            {progress}%
                          </span>
                        </div>
                        <div style={{
                          width: '100%',
                          height: '8px',
                          backgroundColor: '#e5e7eb',
                          borderRadius: '10px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${progress}%`,
                            height: '100%',
                            background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                            borderRadius: '10px',
                            transition: 'width 0.5s ease'
                          }}></div>
                        </div>
                      </div>
                    )}

                    {/* Course Info */}
                    <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                      {course.duration && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>
                          <i className="fa-solid fa-clock" style={{ color: '#fbbf24' }}></i>
                          <span>{course.duration}h</span>
                        </div>
                      )}
                      {course.level && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>
                          <i className="fa-solid fa-signal" style={{ color: '#a78bfa' }}></i>
                          <span style={{ textTransform: 'capitalize' }}>{course.level}</span>
                        </div>
                      )}
                      {course.enrolledUsers && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>
                          <i className="fa-solid fa-users" style={{ color: '#10b981' }}></i>
                          <span>{course.enrolledUsers.length} students</span>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <div style={{ paddingTop: '1.25rem', borderTop: '2px solid #f3f4f6', display: 'flex', gap: '0.75rem', flexDirection: 'column' }}>
                      {user?.role === 'admin' ? (
                        <Link
                          to={`/courses/${course._id}/view`}
                          style={{
                            width: '100%',
                            padding: '0.875rem 1.75rem',
                            background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                            color: '#fff',
                            borderRadius: '10px',
                            fontWeight: '700',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontSize: '0.938rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            boxShadow: '0 4px 15px rgba(168, 237, 234, 0.3)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 237, 234, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(168, 237, 234, 0.3)';
                          }}
                        >
                          <i className="fa-solid fa-eye"></i>
                          View Course
                        </Link>
                      ) : isEnrolled ? (
                        <Link
                          to={`/courses/${course._id}/view`}
                          style={{
                            width: '100%',
                            padding: '0.875rem 1.75rem',
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            color: '#fff',
                            borderRadius: '10px',
                            fontWeight: '700',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontSize: '0.938rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                          }}
                        >
                          <i className="fa-solid fa-book-open"></i>
                          View & Resources
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleEnroll(course._id)}
                          disabled={enrolling === course._id}
                          style={{
                            width: '100%',
                            padding: '0.875rem 1.75rem',
                            background: enrolling === course._id ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: '#fff',
                            borderRadius: '10px',
                            fontWeight: '700',
                            border: 'none',
                            cursor: enrolling === course._id ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            fontSize: '0.938rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            transition: 'all 0.3s ease',
                            boxShadow: enrolling === course._id ? 'none' : '0 4px 15px rgba(168, 237, 234, 0.3)'
                          }}
                          onMouseEnter={(e) => {
                            if (enrolling !== course._id) {
                              e.currentTarget.style.transform = 'translateY(-2px)';
                              e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 237, 234, 0.4)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (enrolling !== course._id) {
                              e.currentTarget.style.transform = 'translateY(0)';
                              e.currentTarget.style.boxShadow = '0 4px 15px rgba(168, 237, 234, 0.3)';
                            }
                          }}
                        >
                          {enrolling === course._id ? (
                            <>
                              <i className="fa-solid fa-spinner fa-spin"></i>
                              Enrolling...
                            </>
                          ) : (
                            <>
                              <i className="fa-solid fa-user-plus"></i>
                              Enroll Now - Free!
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;