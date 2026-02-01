import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, pdfs, notes
  const [notes, setNotes] = useState('');
  const [notesLoaded, setNotesLoaded] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [pdfList, setPdfList] = useState([]);

  // Sample PDFs for demonstration (in production, fetch from backend)
  const sampleCourses = [
    {
      _id: '1',
      title: 'Python Programming Fundamentals',
      description: 'Master the basics of Python programming from scratch. Learn syntax, data types, control structures, and functions.',
      category: 'Python',
      level: 'beginner',
      duration: 40,
      instructor: 'Dr. Sarah Johnson',
      content: 'Python is a versatile programming language. This course covers: variables, data types, control flow, functions, and modules.',
      pdfs: [
        { id: 1, name: 'Chapter 1 - Introduction to Python.pdf', url: '#' },
        { id: 2, name: 'Chapter 2 - Data Types and Variables.pdf', url: '#' },
        { id: 3, name: 'Chapter 3 - Control Structures.pdf', url: '#' },
        { id: 4, name: 'Python Cheat Sheet.pdf', url: '#' }
      ]
    },
    {
      _id: '2',
      title: 'Advanced Python: OOP & Design Patterns',
      description: 'Deep dive into object-oriented programming, design patterns, decorators, generators, and advanced Python concepts.',
      category: 'Python',
      level: 'advanced',
      duration: 60,
      instructor: 'Michael Chen',
      content: 'Advanced Python concepts including OOP, design patterns, decorators, and generators for professional development.',
      pdfs: [
        { id: 1, name: 'OOP Principles.pdf', url: '#' },
        { id: 2, name: 'Design Patterns Guide.pdf', url: '#' },
        { id: 3, name: 'Decorators and Generators.pdf', url: '#' }
      ]
    },
    {
      _id: '6',
      title: 'React.js - Complete Guide',
      description: 'Build modern, reactive web applications with React. Learn hooks, state management, and best practices.',
      category: 'JavaScript',
      level: 'intermediate',
      duration: 65,
      instructor: 'Sophie Anderson',
      content: 'Complete guide to React.js covering hooks, context API, state management, and modern development practices.',
      pdfs: [
        { id: 1, name: 'React Basics.pdf', url: '#' },
        { id: 2, name: 'Hooks Guide.pdf', url: '#' },
        { id: 3, name: 'State Management.pdf', url: '#' },
        { id: 4, name: 'Best Practices.pdf', url: '#' }
      ]
    }
  ];

  useEffect(() => {
    fetchCourse();
  }, [id]);

  useEffect(() => {
    if (notesLoaded === false && course) {
      loadNotes();
    }
  }, [course, notesLoaded]);

  const fetchCourse = async () => {
    try {
      // Try to fetch from API first
      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data.data);
        setPdfList(data.data.pdfs || []);
      } catch (apiError) {
        // Fall back to sample courses
        const foundCourse = sampleCourses.find(c => c._id === id);
        if (foundCourse) {
          setCourse(foundCourse);
          setPdfList(foundCourse.pdfs || []);
        } else {
          console.error('Course not found');
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching course:', error);
      setLoading(false);
    }
  };

  const loadNotes = () => {
    const savedNotes = localStorage.getItem(`course-notes-${id}`);
    if (savedNotes) {
      setNotes(savedNotes);
    }
    setNotesLoaded(true);
  };

  const saveNotes = () => {
    localStorage.setItem(`course-notes-${id}`, notes);
    alert('Notes saved successfully!');
  };

  const clearNotes = () => {
    if (window.confirm('Are you sure you want to clear all notes? This cannot be undone.')) {
      setNotes('');
      localStorage.removeItem(`course-notes-${id}`);
      alert('Notes cleared!');
    }
  };

  const downloadPdf = (pdf) => {
    alert(`PDF download functionality would be implemented here for: ${pdf.name}`);
    // In production: window.open(pdf.url, '_blank');
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ textAlign: 'center' }}>
          <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#10b981', marginBottom: '1rem' }}></i>
          <p style={{ color: '#6b7280', fontSize: '1.125rem', fontWeight: '500' }}>Loading course...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>Course Not Found</h2>
          <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '2rem' }}>The course you're looking for doesn't exist.</p>
          <Link to="/courses" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#fff',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '700'
          }}>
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
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        padding: '3rem 2rem',
        color: '#fff',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Link to="/courses" style={{
            color: '#fff',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '2rem',
            fontSize: '0.938rem',
            fontWeight: '600'
          }}>
            <i className="fa-solid fa-arrow-left"></i>
            Back to Courses
          </Link>
          
          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '1rem' }}>
            {course.title}
          </h1>
          
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div>
              <span style={{ opacity: 0.9, fontSize: '0.875rem' }}>Instructor</span>
              <p style={{ fontSize: '1.125rem', fontWeight: '700', margin: '0.25rem 0 0 0' }}>
                {course.instructor}
              </p>
            </div>
            <div>
              <span style={{ opacity: 0.9, fontSize: '0.875rem' }}>Duration</span>
              <p style={{ fontSize: '1.125rem', fontWeight: '700', margin: '0.25rem 0 0 0' }}>
                {course.duration} hours
              </p>
            </div>
            <div>
              <span style={{ opacity: 0.9, fontSize: '0.875rem' }}>Level</span>
              <p style={{ fontSize: '1.125rem', fontWeight: '700', margin: '0.25rem 0 0 0', textTransform: 'capitalize' }}>
                {course.level}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        {/* Tabs Navigation */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '2px solid #e5e7eb',
          flexWrap: 'wrap'
        }}>
          {['overview', 'pdfs', 'notes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '1rem 2rem',
                backgroundColor: 'transparent',
                border: 'none',
                color: activeTab === tab ? '#10b981' : '#6b7280',
                borderBottom: activeTab === tab ? '3px solid #10b981' : 'none',
                fontWeight: activeTab === tab ? '700' : '600',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#10b981'}
              onMouseLeave={(e) => e.currentTarget.style.color = activeTab === tab ? '#10b981' : '#6b7280'}
            >
              <i className={`fa-solid ${tab === 'overview' ? 'fa-book' : tab === 'pdfs' ? 'fa-file-pdf' : 'fa-sticky-note'}`} style={{ marginRight: '0.5rem' }}></i>
              {tab === 'overview' ? 'Overview' : tab === 'pdfs' ? 'Resources' : 'My Notes'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '2.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1f2937' }}>
                Course Overview
              </h2>
              <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: '#4b5563', marginBottom: '2rem' }}>
                {course.description}
              </p>
              
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', color: '#1f2937' }}>
                What You'll Learn
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: '1.8', color: '#6b7280' }}>
                {course.content}
              </p>

              <div style={{ marginTop: '2rem', padding: '2rem', backgroundColor: '#f0fdf4', borderLeft: '4px solid #10b981', borderRadius: '8px' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#065f46', fontWeight: '700' }}>
                  <i className="fa-solid fa-circle-info" style={{ marginRight: '0.5rem' }}></i>
                  Course Features
                </h4>
                <ul style={{ margin: '0.5rem 0 0 0', paddingLeft: '1.5rem', color: '#065f46' }}>
                  <li>Comprehensive course materials and PDF resources</li>
                  <li>Built-in note-taking for personal learning</li>
                  <li>Self-paced learning at your own schedule</li>
                  <li>Access to all course resources</li>
                </ul>
              </div>
            </div>
          )}

          {/* PDFs Tab */}
          {activeTab === 'pdfs' && (
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '2.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1f2937' }}>
                Course Resources
              </h2>
              
              {pdfList && pdfList.length > 0 ? (
                <div>
                  <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '2rem' }}>
                    Download and view course materials to enhance your learning experience.
                  </p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {pdfList.map((pdf) => (
                      <div
                        key={pdf.id}
                        style={{
                          padding: '1.5rem',
                          backgroundColor: '#f9fafb',
                          borderRadius: '10px',
                          border: '2px solid #e5e7eb',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = '#10b981';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.15)';
                          e.currentTarget.style.transform = 'translateY(-4px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = '#e5e7eb';
                          e.currentTarget.style.boxShadow = 'none';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                          <div style={{
                            width: '50px',
                            height: '50px',
                            backgroundColor: '#fee2e2',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            <i className="fa-solid fa-file-pdf" style={{ fontSize: '1.5rem', color: '#dc2626' }}></i>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: '#1f2937', fontWeight: '700', wordBreak: 'break-word' }}>
                              {pdf.name}
                            </h4>
                            <button
                              onClick={() => downloadPdf(pdf)}
                              style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#10b981',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.875rem',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#059669';
                                e.currentTarget.style.transform = 'scale(1.05)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#10b981';
                                e.currentTarget.style.transform = 'scale(1)';
                              }}
                            >
                              <i className="fa-solid fa-download" style={{ marginRight: '0.5rem' }}></i>
                              Download
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                  <i className="fa-solid fa-inbox" style={{ fontSize: '3rem', marginBottom: '1rem', color: '#d1d5db' }}></i>
                  <p>No resources available yet. Please check back soon!</p>
                </div>
              )}
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '2.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                  My Learning Notes
                </h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={saveNotes}
                    style={{
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#059669';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#10b981';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className="fa-solid fa-floppy-disk" style={{ marginRight: '0.5rem' }}></i>
                    Save Notes
                  </button>
                  <button
                    onClick={clearNotes}
                    style={{
                      padding: '0.75rem 1.5rem',
                      backgroundColor: '#ef4444',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#dc2626';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ef4444';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className="fa-solid fa-trash" style={{ marginRight: '0.5rem' }}></i>
                    Clear
                  </button>
                </div>
              </div>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.currentTarget.value)}
                placeholder="Write your notes here... Take notes on key concepts, code snippets, questions, and important points from the course."
                style={{
                  width: '100%',
                  minHeight: '400px',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '2px solid #e5e7eb',
                  fontSize: '1rem',
                  fontFamily: 'monospace',
                  lineHeight: '1.6',
                  resize: 'vertical',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#10b981';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#f0fdf4',
                borderRadius: '8px',
                fontSize: '0.875rem',
                color: '#065f46'
              }}>
                <i className="fa-solid fa-lightbulb" style={{ marginRight: '0.5rem' }}></i>
                <strong>Tip:</strong> Your notes are saved locally on this device. They will persist even after you close the browser.
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default CourseDetailPage;
