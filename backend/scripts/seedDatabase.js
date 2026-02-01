import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from '../models/Course.js';
import User from '../models/User.js';
import Blog from '../models/Blog.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // First, create admin user if it doesn't exist
    const adminExists = await User.findOne({ email: 'admin@learningplatform.com' });
    if (!adminExists) {
      console.log('📝 Creating admin account...');
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@learningplatform.com',
        password: 'admin123', // Will be hashed automatically
        role: 'admin',
        isActive: true,
      });
      console.log('✅ Admin account created:', admin.email);
    } else {
      console.log('✅ Admin account already exists');
    }

    // Clear existing courses
    await Course.deleteMany({});
    console.log('🗑️  Cleared existing courses');

    // Sample courses
    const coursesData = [
      {
        title: 'Python Programming Fundamentals',
        description: 'Master the basics of Python programming from scratch. Learn syntax, data types, control structures, functions, and object-oriented programming concepts. Perfect for beginners.',
        category: 'Python',
        level: 'beginner',
        duration: 40,
        instructor: 'Dr. Sarah Johnson',
        thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f5ae4e8b08f?w=400&h=300&fit=crop',
        content: 'Complete Python fundamentals course covering all essential topics for beginners.',
      },
      {
        title: 'Advanced Python: OOP & Design Patterns',
        description: 'Deep dive into object-oriented programming, design patterns, decorators, generators, and advanced Python concepts. Build professional-grade applications.',
        category: 'Python',
        level: 'advanced',
        duration: 60,
        instructor: 'Michael Chen',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        content: 'Advanced Python course for experienced developers.',
      },
      {
        title: 'React.js: Build Modern Web Applications',
        description: 'Learn React from the ground up. Master JSX, components, hooks, state management, and build responsive web applications. Includes real-world projects.',
        category: 'React',
        level: 'beginner',
        duration: 50,
        instructor: 'Jennifer Lee',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400&h=300&fit=crop',
        content: 'Complete React course for beginners and intermediate developers.',
      },
      {
        title: 'Advanced React: State Management & Performance',
        description: 'Master advanced React patterns, Redux, Context API, performance optimization, and testing. Build scalable applications.',
        category: 'React',
        level: 'advanced',
        duration: 70,
        instructor: 'David Wang',
        thumbnail: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&h=300&fit=crop',
        content: 'Advanced React course for experienced developers.',
      },
      {
        title: 'SQL Mastery: Database Design & Queries',
        description: 'Become an SQL expert. Learn database design, normalization, complex queries, indexing, and optimization. Essential for backend developers.',
        category: 'SQL',
        level: 'beginner',
        duration: 45,
        instructor: 'Robert Kumar',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f70e504b3?w=400&h=300&fit=crop',
        content: 'Comprehensive SQL course for all levels.',
      },
      {
        title: 'Advanced SQL: Optimization & Performance',
        description: 'Master advanced SQL techniques, query optimization, stored procedures, triggers, and database performance tuning.',
        category: 'SQL',
        level: 'advanced',
        duration: 55,
        instructor: 'Emily Davis',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
        content: 'Advanced SQL course for database professionals.',
      },
      {
        title: 'Full Stack Development: MERN Stack',
        description: 'Build complete web applications using MongoDB, Express, React, and Node.js. From backend APIs to frontend UI, master full-stack development.',
        category: 'Full Stack',
        level: 'intermediate',
        duration: 90,
        instructor: 'Aqsa Zubair',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        content: 'Complete Full Stack MERN development course.',
      },
      {
        title: 'Java Programming Basics',
        description: 'Start your journey with Java. Learn core concepts, OOP principles, and build your first Java applications.',
        category: 'Java',
        level: 'beginner',
        duration: 45,
        instructor: 'Marcus Johnson',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        content: 'Beginner Java programming course.',
      },
      {
        title: 'JavaScript Essentials for Beginners',
        description: 'Learn JavaScript from scratch. Master DOM manipulation, events, and modern ES6+ features for interactive web development.',
        category: 'JavaScript',
        level: 'beginner',
        duration: 40,
        instructor: 'Alex Thompson',
        thumbnail: 'https://images.unsplash.com/photo-1579468118864-1c238202531e?w=400&h=300&fit=crop',
        content: 'Complete JavaScript fundamentals course.',
      },
      {
        title: 'Node.js & Express: Build Backend APIs',
        description: 'Master backend development with Node.js and Express. Build scalable REST APIs, handle databases, and deploy applications.',
        category: 'Node.js',
        level: 'intermediate',
        duration: 55,
        instructor: 'Priya Sharma',
        thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=300&fit=crop',
        content: 'Complete Node.js and Express course.',
      },
    ];

    // Insert courses
    const insertedCourses = await Course.insertMany(coursesData);
    console.log(`✅ ${insertedCourses.length} courses seeded successfully`);

    // Clear existing blogs
    await Blog.deleteMany({});
    console.log('🗑️  Cleared existing blogs');

    // Get admin user for blog creation
    const admin = await User.findOne({ email: 'admin@learningplatform.com' });

    // Sample blogs
    const blogsData = [
      {
        title: 'Getting Started with Python in 2024',
        description: 'A comprehensive guide to starting your Python programming journey in 2024',
        content: 'Python is one of the most popular programming languages. In this blog post, we\'ll explore why Python is so popular and how you can get started with it today...',
        author: 'Dr. Sarah Johnson',
        category: 'Python',
        thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f5ae4e8b08f?w=400&h=300&fit=crop',
        tags: ['python', 'beginners', 'programming'],
        createdBy: admin?._id,
        isPublished: true,
      },
      {
        title: 'React Hooks: The Complete Guide',
        description: 'Learn everything about React Hooks and how to use them in your projects',
        content: 'React Hooks have revolutionized the way we write React components. In this comprehensive guide, we\'ll explore all the important hooks and how to use them effectively...',
        author: 'Jennifer Lee',
        category: 'React',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400&h=300&fit=crop',
        tags: ['react', 'hooks', 'javascript'],
        createdBy: admin?._id,
        isPublished: true,
      },
      {
        title: 'SQL Performance Optimization Tips',
        description: 'Discover best practices for optimizing your SQL queries',
        content: 'Database performance is crucial for any application. Learn these proven techniques to optimize your SQL queries and improve your application\'s performance...',
        author: 'Robert Kumar',
        category: 'SQL',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f70e504b3?w=400&h=300&fit=crop',
        tags: ['sql', 'database', 'optimization'],
        createdBy: admin?._id,
        isPublished: true,
      },
      {
        title: 'Full Stack Development Career Path',
        description: 'Your roadmap to becoming a successful full stack developer',
        content: 'Wondering how to become a full stack developer? In this blog, we outline the skills you need, the technologies to learn, and the career opportunities available...',
        author: 'Aqsa Zubair',
        category: 'Career',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        tags: ['fullstack', 'career', 'development'],
        createdBy: admin?._id,
        isPublished: true,
      },
      {
        title: 'JavaScript ES6+ Features You Should Know',
        description: 'Explore modern JavaScript features that make coding easier',
        content: 'Modern JavaScript (ES6+) has introduced many powerful features. Let\'s explore arrow functions, destructuring, spread operators, and more...',
        author: 'Alex Thompson',
        category: 'JavaScript',
        thumbnail: 'https://images.unsplash.com/photo-1579468118864-1c238202531e?w=400&h=300&fit=crop',
        tags: ['javascript', 'es6', 'modern'],
        createdBy: admin?._id,
        isPublished: true,
      },
    ];

    const insertedBlogs = await Blog.insertMany(blogsData);
    console.log(`✅ ${insertedBlogs.length} blog posts seeded successfully`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin Email: admin@learningplatform.com');
    console.log('   Admin Password: admin123');
    console.log('   User Email: user@learningplatform.com');
    console.log('   User Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

// Run seeding
connectDB().then(() => seedDatabase());
