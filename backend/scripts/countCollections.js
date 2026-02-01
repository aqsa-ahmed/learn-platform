import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: './.env' });

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error('MONGO_URI not found in .env');
  process.exit(1);
}

const run = async () => {
  try {
    await mongoose.connect(uri, { dbName: mongoose.connection?.db?.databaseName });
    const db = mongoose.connection.db;

    const courseColl = await db.listCollections({ name: 'courses' }).next();
    const blogColl = await db.listCollections({ name: 'blogs' }).next();

    const totalCourses = courseColl ? await db.collection('courses').countDocuments() : 0;
    const totalBlogs = blogColl ? await db.collection('blogs').countDocuments() : 0;

    console.log('Counts from DB:');
    console.log('totalCourses =', totalCourses);
    console.log('totalBlogs   =', totalBlogs);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error counting collections:', err);
    try { await mongoose.disconnect(); } catch {};
    process.exit(2);
  }
};

run();
