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
    await mongoose.connect(uri);
    const db = mongoose.connection.db;

    const cols = await db.listCollections().toArray();
    console.log('Collections:');
    cols.forEach(c => console.log('-', c.name));

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error listing collections:', err);
    try { await mongoose.disconnect(); } catch {};
    process.exit(2);
  }
};

run();
