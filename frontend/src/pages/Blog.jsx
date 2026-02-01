import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Curated CS blogs with real external resources
  const curatedBlogs = [
    {
      _id: 'curated-1',
      title: 'The Rise of Rust: Why Developers Are Switching',
      author: 'Tech Insights',
      category: 'Programming Languages',
      excerpt: 'Exploring why Rust is becoming the go-to language for system programming, with its memory safety guarantees and performance.',
      tags: ['Rust', 'Systems Programming', 'Memory Safety'],
      createdAt: '2025-01-15',
      externalUrl: 'https://www.rust-lang.org/learn',
      isCurated: true
    },
    {
      _id: 'curated-2',
      title: 'Python 3.13: New Features and Performance Improvements',
      author: 'Python Foundation',
      category: 'Programming Languages',
      excerpt: 'Discover the latest features in Python 3.13, including enhanced type hints, performance optimizations, and improved error messages.',
      tags: ['Python', 'Programming', 'Updates'],
      createdAt: '2025-01-20',
      externalUrl: 'https://docs.python.org/3/whatsnew/3.13.html',
      isCurated: true
    },
    {
      _id: 'curated-3',
      title: 'Introduction to WebAssembly: The Future of Web Performance',
      author: 'WebDev Pro',
      category: 'Web Technology',
      excerpt: 'Learn how WebAssembly is revolutionizing web applications by enabling near-native performance in the browser.',
      tags: ['WebAssembly', 'Performance', 'Web'],
      createdAt: '2025-01-18',
      externalUrl: 'https://webassembly.org/getting-started/developers-guide/',
      isCurated: true
    },
    {
      _id: 'curated-4',
      title: 'TypeScript 5.x: Advanced Type System Features',
      author: 'Microsoft DevBlogs',
      category: 'Programming Languages',
      excerpt: 'Deep dive into TypeScript\'s advanced type system, decorators, and how it enhances JavaScript development.',
      tags: ['TypeScript', 'JavaScript', 'Type Safety'],
      createdAt: '2025-01-22',
      externalUrl: 'https://www.typescriptlang.org/docs/handbook/intro.html',
      isCurated: true
    },
    {
      _id: 'curated-5',
      title: 'Understanding Quantum Computing: A Developer\'s Guide',
      author: 'Quantum Insights',
      category: 'Emerging Technology',
      excerpt: 'An introduction to quantum computing concepts and how developers can start experimenting with quantum algorithms.',
      tags: ['Quantum Computing', 'Future Tech', 'Algorithms'],
      createdAt: '2025-01-10',
      externalUrl: 'https://quantum-computing.ibm.com/learn',
      isCurated: true
    },
    {
      _id: 'curated-6',
      title: 'Go vs Rust: Choosing the Right Language for Your Project',
      author: 'Code Comparison',
      category: 'Programming Languages',
      excerpt: 'A detailed comparison of Go and Rust, exploring their strengths, use cases, and when to choose each language.',
      tags: ['Go', 'Rust', 'Comparison'],
      createdAt: '2025-01-25',
      externalUrl: 'https://go.dev/learn/',
      isCurated: true
    },
    {
      _id: 'curated-7',
      title: 'AI-Powered Development Tools: GitHub Copilot and Beyond',
      author: 'AI Dev Tools',
      category: 'AI & ML',
      excerpt: 'Exploring how AI coding assistants are transforming software development and boosting developer productivity.',
      tags: ['AI', 'Developer Tools', 'Productivity'],
      createdAt: '2025-01-28',
      externalUrl: 'https://github.com/features/copilot',
      isCurated: true
    },
    {
      _id: 'curated-8',
      title: 'Kotlin Multiplatform: Write Once, Run Everywhere',
      author: 'JetBrains Blog',
      category: 'Mobile Development',
      excerpt: 'Learn how Kotlin Multiplatform enables code sharing across Android, iOS, web, and desktop applications.',
      tags: ['Kotlin', 'Mobile', 'Cross-Platform'],
      createdAt: '2025-01-12',
      externalUrl: 'https://kotlinlang.org/docs/multiplatform.html',
      isCurated: true
    },
    {
      _id: 'curated-9',
      title: 'Edge Computing: Bringing Processing Power Closer to Data',
      author: 'Cloud Architecture',
      category: 'Cloud & Infrastructure',
      excerpt: 'Understanding edge computing architecture and how it\'s reshaping IoT, real-time applications, and cloud services.',
      tags: ['Edge Computing', 'Cloud', 'IoT'],
      createdAt: '2025-01-16',
      externalUrl: 'https://www.cloudflare.com/learning/serverless/glossary/what-is-edge-computing/',
      isCurated: true
    },
    {
      _id: 'curated-10',
      title: 'Swift 6.0: Concurrency and Data Race Safety',
      author: 'Apple Developer',
      category: 'Programming Languages',
      excerpt: 'Explore Swift 6.0\'s new concurrency model and data race safety features that make concurrent programming safer.',
      tags: ['Swift', 'Concurrency', 'iOS'],
      createdAt: '2025-01-14',
      externalUrl: 'https://www.swift.org/documentation/',
      isCurated: true
    },
    {
      _id: 'curated-11',
      title: 'GraphQL vs REST: Modern API Design Patterns',
      author: 'API Design',
      category: 'Web Technology',
      excerpt: 'Comparing GraphQL and REST API architectures, their trade-offs, and choosing the right approach for your application.',
      tags: ['GraphQL', 'REST', 'API'],
      createdAt: '2025-01-21',
      externalUrl: 'https://graphql.org/learn/',
      isCurated: true
    },
    {
      _id: 'curated-12',
      title: 'Container Orchestration with Kubernetes: Best Practices',
      author: 'DevOps Weekly',
      category: 'DevOps',
      excerpt: 'Master Kubernetes fundamentals and learn best practices for deploying and managing containerized applications.',
      tags: ['Kubernetes', 'Docker', 'DevOps'],
      createdAt: '2025-01-19',
      externalUrl: 'https://kubernetes.io/docs/tutorials/',
      isCurated: true
    },
    {
      _id: 'curated-13',
      title: 'Zig Programming Language: A Fresh Approach to Systems Programming',
      author: 'Systems Programming',
      category: 'Programming Languages',
      excerpt: 'Discover Zig, a new systems programming language designed for robustness, optimality, and maintainability.',
      tags: ['Zig', 'Systems', 'Low-Level'],
      createdAt: '2025-01-11',
      externalUrl: 'https://ziglang.org/learn/',
      isCurated: true
    },
    {
      _id: 'curated-14',
      title: 'JAMstack Architecture: Modern Web Development',
      author: 'Web Architecture',
      category: 'Web Technology',
      excerpt: 'Understanding JAMstack principles and how it delivers better performance, security, and developer experience.',
      tags: ['JAMstack', 'Static Sites', 'Modern Web'],
      createdAt: '2025-01-24',
      externalUrl: 'https://jamstack.org/what-is-jamstack/',
      isCurated: true
    },
    {
      _id: 'curated-15',
      title: 'Machine Learning Operations (MLOps): Deploying ML Models',
      author: 'ML Engineering',
      category: 'AI & ML',
      excerpt: 'Learn MLOps practices for deploying, monitoring, and maintaining machine learning models in production.',
      tags: ['MLOps', 'Machine Learning', 'DevOps'],
      createdAt: '2025-01-17',
      externalUrl: 'https://ml-ops.org/content/mlops-principles',
      isCurated: true
    },
    {
      _id: 'curated-16',
      title: 'Deno 2.0: A Secure TypeScript Runtime',
      author: 'Runtime Evolution',
      category: 'Web Technology',
      excerpt: 'Exploring Deno 2.0 features, built-in TypeScript support, and enhanced security model for modern JavaScript.',
      tags: ['Deno', 'TypeScript', 'JavaScript'],
      createdAt: '2025-01-13',
      externalUrl: 'https://deno.land/manual',
      isCurated: true
    },
    {
      _id: 'curated-17',
      title: 'Blockchain Development: Smart Contracts with Solidity',
      author: 'Web3 Development',
      category: 'Blockchain',
      excerpt: 'Get started with blockchain development and learn to write smart contracts using Solidity for Ethereum.',
      tags: ['Blockchain', 'Solidity', 'Web3'],
      createdAt: '2025-01-23',
      externalUrl: 'https://soliditylang.org/docs/',
      isCurated: true
    },
    {
      _id: 'curated-18',
      title: 'Serverless Computing: Building Scalable Applications',
      author: 'Cloud Native',
      category: 'Cloud & Infrastructure',
      excerpt: 'Understanding serverless architecture patterns and building cost-effective, auto-scaling applications.',
      tags: ['Serverless', 'Cloud', 'Scalability'],
      createdAt: '2025-01-26',
      externalUrl: 'https://aws.amazon.com/serverless/',
      isCurated: true
    }
  ];

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const { data } = await api.get('/blogs');
      // Combine curated blogs with fetched blogs
      const fetchedBlogs = data.data || [];
      setBlogs([...curatedBlogs, ...fetchedBlogs]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      // If API fails, still show curated blogs
      setBlogs(curatedBlogs);
      setLoading(false);
    }
  };

  const categories = ['all', ...new Set(blogs.map(b => b.category).filter(Boolean))];
  
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const blogGradients = [
    { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#667eea' },
    { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#f093fb' },
    { bg: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)', color: '#fbc2eb' },
    { bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', color: '#a8edea' },
    { bg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', color: '#ffecd2' },
    { bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', color: '#ff9a9e' }
  ];

  const handleBlogClick = (blog, e) => {
    // If it's a curated blog with external URL, open in new tab
    if (blog.externalUrl) {
      e.preventDefault();
      window.open(blog.externalUrl, '_blank', 'noopener,noreferrer');
    }
    // Otherwise, let React Router handle internal navigation
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
        padding: '3rem 2rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(251, 194, 235, 0.3)'
      }}>
        <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', top: '-100px', right: '-100px' }}></div>
        <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', bottom: '-50px', left: '-50px' }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginBottom: '1rem', textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            CS & Tech Blog
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95, textAlign: 'center', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
            Explore programming languages, emerging technologies, and developer insights
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem' }}>
        {/* Search Bar */}
        <div style={{ maxWidth: '500px', margin: '0 auto 2.5rem', position: 'relative' }}>
          <i className="fa-solid fa-search" style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '1.125rem' }}></i>
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3.5rem',
              borderRadius: '12px',
              border: '2px solid #e5e7eb',
              fontSize: '0.938rem',
              outline: 'none',
              backgroundColor: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#fbc2eb';
              e.target.style.boxShadow = '0 4px 12px rgba(251, 194, 235, 0.2)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
            }}
          />
        </div>

        {/* Category Filter */}
        <div style={{ marginBottom: '2.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '0.625rem 1.25rem',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: selectedCategory === category ? '#fbc2eb' : '#e5e7eb',
                backgroundColor: selectedCategory === category ? '#fbc2eb' : '#fff',
                color: selectedCategory === category ? '#fff' : '#6b7280',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: selectedCategory === category ? '0 2px 8px rgba(251, 194, 235, 0.3)' : '0 1px 3px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                textTransform: 'capitalize',
                fontSize: '0.875rem'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.borderColor = '#fbc2eb';
                  e.currentTarget.style.color = '#fbc2eb';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category) {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#6b7280';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blogs Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3.5rem', color: '#fbc2eb', marginBottom: '1.5rem' }}></i>
            <p style={{ fontSize: '1.125rem', color: '#6b7280', fontWeight: '500' }}>Loading articles...</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <i className="fa-solid fa-blog" style={{ fontSize: '4.5rem', color: '#d1d5db', marginBottom: '1.5rem' }}></i>
            <p style={{ fontSize: '1.5rem', color: '#6b7280', fontWeight: '600', marginBottom: '0.5rem' }}>No articles found</p>
            <p style={{ fontSize: '1rem', color: '#9ca3af' }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.75rem' }}>
            {filteredBlogs.map((blog, index) => {
              const gradient = blogGradients[index % blogGradients.length];
              const BlogWrapper = blog.externalUrl ? 'a' : Link;
              const wrapperProps = blog.externalUrl 
                ? { href: blog.externalUrl, target: '_blank', rel: 'noopener noreferrer' }
                : { to: `/blogs/${blog._id}` };

              return (
                <BlogWrapper
                  key={blog._id}
                  {...wrapperProps}
                  onClick={(e) => handleBlogClick(blog, e)}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid #f0f0f0',
                    height: 'fit-content'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
                    e.currentTarget.style.borderColor = gradient.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                    e.currentTarget.style.borderColor = '#f0f0f0';
                  }}
                >
                  {/* Blog Thumbnail */}
                  <div style={{
                    height: '140px',
                    background: gradient.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}>
                    <i className="fa-solid fa-code" style={{ fontSize: '2.5rem', color: 'rgba(255,255,255,0.4)' }}></i>
                    
                    {/* Category Badge */}
                    {blog.category && (
                      <div style={{
                        position: 'absolute',
                        bottom: '0.75rem',
                        left: '0.75rem',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        color: gradient.color,
                        padding: '0.375rem 0.75rem',
                        borderRadius: '6px',
                        fontSize: '0.688rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                      }}>
                        {blog.category}
                      </div>
                    )}

                    {/* External Link Badge */}
                    {blog.externalUrl && (
                      <div style={{
                        position: 'absolute',
                        top: '0.75rem',
                        right: '0.75rem',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        color: gradient.color,
                        padding: '0.375rem',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                        width: '28px',
                        height: '28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <i className="fa-solid fa-external-link-alt"></i>
                      </div>
                    )}
                  </div>

                  {/* Blog Content */}
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.063rem',
                      fontWeight: '700',
                      color: '#1f2937',
                      marginBottom: '0.625rem',
                      lineHeight: '1.5',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {blog.title}
                    </h3>

                    {/* Excerpt */}
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginBottom: '1rem',
                      lineHeight: '1.6',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      flex: 1
                    }}>
                      {blog.excerpt || blog.content?.substring(0, 100) + '...'}
                    </p>

                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                        {blog.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            style={{
                              fontSize: '0.688rem',
                              padding: '0.25rem 0.625rem',
                              backgroundColor: '#f9fafb',
                              color: '#6b7280',
                              borderRadius: '4px',
                              fontWeight: '600'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer - Author & Date */}
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      paddingTop: '1rem',
                      borderTop: '1px solid #f3f4f6',
                      marginTop: 'auto'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: gradient.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontWeight: '600',
                          fontSize: '0.75rem'
                        }}>
                          {blog.author?.charAt(0)?.toUpperCase() || 'A'}
                        </div>
                        <span style={{ fontSize: '0.813rem', fontWeight: '600', color: '#374151' }}>
                          {blog.author || 'Anonymous'}
                        </span>
                      </div>
                      {blog.createdAt && (
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af', fontWeight: '500' }}>
                          {formatDate(blog.createdAt)}
                        </span>
                      )}
                    </div>
                  </div>
                </BlogWrapper>
              );
            })}
          </div>
        )}

        {/* Newsletter Section */}
        {!loading && filteredBlogs.length > 0 && (
          <div style={{
            marginTop: '4rem',
            padding: '3rem 2rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '16px',
            color: '#fff',
            textAlign: 'center',
            boxShadow: '0 8px 30px rgba(102, 126, 234, 0.3)'
          }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: '800', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
              Stay Updated
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', opacity: 0.95, marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Subscribe to our newsletter for the latest articles and tech updates
            </p>
            <div style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  minWidth: '250px',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '12px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  outline: 'none',
                  fontSize: '1rem',
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#fff';
                  e.target.style.backgroundColor = '#fff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255,255,255,0.3)';
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.95)';
                }}
              />
              <button style={{
                padding: '1.25rem 2.5rem',
                backgroundColor: '#fff',
                color: '#667eea',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '1rem',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
              }}>
                Subscribe
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;