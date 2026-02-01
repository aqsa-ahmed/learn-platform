import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

async function checkAdmin() {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/learn-platform';
    
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB\n');
    
    // Find admin user
    const admin = await User.findOne({ email: 'admin@learningplatform.com' });
    
    if (admin) {
      console.log('✅ Admin user EXISTS in database!');
      console.log('📧 Email:', admin.email);
      console.log('👤 Name:', admin.name);
      console.log('🔐 Role:', admin.role);
      console.log('🟢 Active:', admin.isActive);
      console.log('📅 Created:', new Date(admin.createdAt).toLocaleString());
      console.log('\n✨ Admin account is ready to use!');
      console.log('   Password: admin123');
    } else {
      console.log('❌ Admin user NOT found in database!');
      console.log('📧 Expected email: admin@learningplatform.com');
      console.log('\n💡 Run "npm run seed" to create admin account');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkAdmin();