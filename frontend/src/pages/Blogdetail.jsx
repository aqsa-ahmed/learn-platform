import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Footer from '../components/footer';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const { data } = await api.get(`/blogs/${id}`);
      setBlog(data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blog:', error);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ textAlign: 'center' }}>
          <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3rem', color: '#10b981', marginBottom: '1rem' }}></i>
          <p style={{ color: '#6b7280', fontSize: '1.125rem', fontWeight: '500' }}>Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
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
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>Article Not Found</h2>
          <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '2rem' }}>The article you're looking for doesn't exist</p>
          <Link to="/blogs" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#fff',
            borderRadius: '10px',
            fontWeight: '700',
            fontSize: '0.938rem',
            textDecoration: 'none',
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
          }}>
            <i className="fa-solid fa-arrow-left"></i>
            Back to Blog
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
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-100px', right: '-100px' }}></div>
        <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', bottom: '-50px', left: '-50px' }}></div>

        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Link to="/blogs" style={{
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
            Back to Blog
          </Link>

          {blog.category && (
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
              {blog.category}
            </div>
          )}

          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.2', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            {blog.title}
          </h1>

          {/* Author Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '55px',
              height: '55px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.25)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: '700',
              border: '3px solid rgba(255,255,255,0.3)'
            }}>
              {blog.author?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>
                {blog.author || 'Anonymous'}
              </div>
              {blog.createdAt && (
                <div style={{ fontSize: '0.875rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <i className="fa-solid fa-calendar"></i>
                  {formatDate(blog.createdAt)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '3rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          {/* Excerpt/Summary */}
          {blog.excerpt && (
            <div style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
              borderLeft: '4px solid #10b981',
              borderRadius: '10px',
              marginBottom: '2.5rem',
              fontSize: '1.125rem',
              fontStyle: 'italic',
              color: '#065f46',
              fontWeight: '500',
              lineHeight: '1.7'
            }}>
              <i className="fa-solid fa-quote-left" style={{ marginRight: '0.5rem', fontSize: '1rem' }}></i>
              {blog.excerpt}
            </div>
          )}

          {/* Main Content */}
          <div style={{
            fontSize: '1.125rem',
            lineHeight: '1.8',
            color: '#374151',
            whiteSpace: 'pre-line'
          }}>
            {blog.content}
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div style={{
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '2px solid #f0f0f0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: '700', color: '#6b7280', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                <i className="fa-solid fa-tags" style={{ marginRight: '0.5rem' }}></i>
                Tags:
              </span>
              {blog.tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                    color: '#065f46',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    border: '2px solid #6ee7b7',
                    transition: 'all 0.3s ease',
                    cursor: 'default'
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Share Section */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '2.5rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            margin: '0 auto 1rem',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
          }}>
            <i className="fa-solid fa-share-nodes" style={{ color: '#fff', fontSize: '1.5rem' }}></i>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.5rem' }}>
            Share this article
          </h3>
          <p style={{ fontSize: '0.938rem', color: '#6b7280', marginBottom: '1.5rem' }}>
            Help others discover this content
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { icon: 'fa-facebook-f', color: '#1877F2', name: 'Facebook' },
              { icon: 'fa-twitter', color: '#1DA1F2', name: 'Twitter' },
              { icon: 'fa-linkedin-in', color: '#0A66C2', name: 'LinkedIn' },
              { icon: 'fa-whatsapp', color: '#25D366', name: 'WhatsApp' }
            ].map((social, index) => (
              <button
                key={index}
                style={{
                  width: '55px',
                  height: '55px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: social.color,
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
                }}
                title={`Share on ${social.name}`}
              >
                <i className={`fa-brands ${social.icon}`}></i>
              </button>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
          borderRadius: '16px',
          padding: '3rem',
          color: '#fff',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', top: '-50px', right: '-50px' }}></div>
          <div style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', bottom: '-30px', left: '-30px' }}></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              width: '70px',
              height: '70px',
              margin: '0 auto 1.5rem',
              backgroundColor: 'rgba(255,255,255,0.25)',
              backdropFilter: 'blur(10px)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid rgba(255,255,255,0.3)'
            }}>
              <i className="fa-solid fa-envelope" style={{ fontSize: '2rem' }}></i>
            </div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.75rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
              Want more articles like this?
            </h3>
            <p style={{ fontSize: '1.125rem', opacity: 0.95, marginBottom: '2rem' }}>
              Subscribe to our newsletter for weekly updates
            </p>
            <div style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  minWidth: '250px',
                  padding: '1rem 1.25rem',
                  borderRadius: '10px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  outline: 'none',
                  fontSize: '1rem',
                  backgroundColor: 'rgba(255,255,255,0.95)'
                }}
              />
              <button style={{
                padding: '1rem 2rem',
                backgroundColor: '#fff',
                color: '#8b5cf6',
                border: 'none',
                borderRadius: '10px',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '1rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogDetail;