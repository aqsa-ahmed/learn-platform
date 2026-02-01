import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Course from '../models/Course.js';

dotenv.config({ path: './.env' });

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('MONGO_URI not set');
  process.exit(1);
}

const sampleCourses = [
  { title: 'Python Programming Fundamentals', description: 'Master the basics of Python programming from scratch.', category: 'Python', level: 'beginner', duration: 40, instructor: 'Dr. Sarah Johnson' },
  { title: 'Advanced Python: OOP & Design Patterns', description: 'Deep dive into object-oriented programming and patterns.', category: 'Python', level: 'advanced', duration: 60, instructor: 'Michael Chen' },
  { title: 'Java Programming Basics', description: 'Start your journey with Java and OOP principles.', category: 'Java', level: 'beginner', duration: 45, instructor: 'Robert Kumar' },
  { title: 'Advanced Java & Spring Framework', description: 'Master enterprise Java development with Spring Boot.', category: 'Java', level: 'advanced', duration: 80, instructor: 'Jennifer Lee' },
  { title: 'JavaScript Essentials for Beginners', description: 'Learn JavaScript from scratch and modern ES6+ features.', category: 'JavaScript', level: 'beginner', duration: 35, instructor: 'Alex Martinez' },
  { title: 'React.js - Complete Guide', description: 'Build modern web applications with React, hooks and state.', category: 'JavaScript', level: 'intermediate', duration: 65, instructor: 'Sophie Anderson' },
  { title: 'Cybersecurity Fundamentals', description: 'Introduction to cybersecurity concepts and defense mechanisms.', category: 'Security', level: 'beginner', duration: 40, instructor: 'Dr. Karen White' },
  { title: 'Ethical Hacking & Penetration Testing', description: 'Learn ethical hacking techniques and penetration testing.', category: 'Security', level: 'advanced', duration: 90, instructor: 'Marcus Johnson' },
  { title: 'Web Application Security', description: 'Secure your web applications against OWASP Top 10.', category: 'Security', level: 'intermediate', duration: 55, instructor: 'Lisa Chen' },
  { title: 'C++ Programming from Scratch', description: 'Learn C++ fundamentals including pointers and memory management.', category: 'C++', level: 'beginner', duration: 48, instructor: 'Thomas Anderson' },
  { title: 'SQL & Database Design Essentials', description: 'Master SQL queries and database design principles.', category: 'Database', level: 'beginner', duration: 42, instructor: 'Patricia Moore' },
  { title: 'Full Stack Web Development Bootcamp', description: 'Complete web development course covering HTML, CSS, JS, React, Node.js.', category: 'Web Development', level: 'beginner', duration: 120, instructor: 'Jessica Brown' }
];

const run = async () => {
  try {
    await mongoose.connect(uri);
    const existing = await Course.countDocuments();
    if (existing > 0) {
      console.log('Courses collection already seeded with', existing, 'documents');
      await mongoose.disconnect();
      process.exit(0);
    }

    const inserted = await Course.insertMany(sampleCourses);
    console.log('Inserted', inserted.length, 'sample courses');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error seeding courses:', err);
    try { await mongoose.disconnect(); } catch {}
    process.exit(2);
  }
};

run();
