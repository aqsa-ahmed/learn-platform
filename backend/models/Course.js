import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  level: { type: String },
  duration: { type: Number },
  instructor: { type: String },
  notes: { type: String },
  thumbnail: { type: String },
  syllabus: [
    {
      title: { type: String },
      content: { type: String }
    }
  ],
  enrolledUsers: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      enrolledDate: {
        type: Date,
        default: Date.now,
      },
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

const Course = mongoose.model('Course', courseSchema);
export default Course;
