import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/learn-platform');
    console.log('✅ Connected to MongoDB\n');
    
    const admin = await User.findOne({ email: 'admin@learningplatform.com' });
    
    if (!admin) {
      console.log('❌ Admin not found!');
      process.exit(1);
    }
    
    // Update password
    admin.password = 'admin123';
    await admin.save(); // This will trigger the pre-save hook to hash the password
    
    console.log('✅ Admin password reset successfully!');
    console.log('📧 Email: admin@learningplatform.com');
    console.log('🔑 New Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

resetPassword();