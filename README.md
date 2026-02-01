# 📚 Learn Platform - Online Learning System

A comprehensive, full-stack online learning platform built with the MERN stack. Designed to provide a seamless educational experience with intuitive course browsing, enrollment management, user authentication, and admin capabilities.

**Made by Aqsa Zubair - Full Stack Developer**

---

## 🎯 Overview

Learn Platform is a modern educational web application where users can explore, enroll in, and complete online courses. The platform features a robust admin dashboard for course management, user authentication with JWT, and a complete course enrollment tracking system.

---

## ✨ Key Features

### 👥 User Features
- ✅ **User Authentication** - Secure registration and login with JWT tokens
- ✅ **Course Browsing** - Explore courses by category, level, and duration
- ✅ **Course Enrollment** - One-click course enrollment with progress tracking
- ✅ **User Dashboard** - View enrolled courses and track learning progress
- ✅ **User Profile** - Manage profile information and view enrollment history
- ✅ **Blog System** - Read educational articles and tutorials
- ✅ **Contact Form** - Get in touch with the platform team

### 🛡️ Admin Features
- ✅ **Admin Dashboard** - Comprehensive admin control panel
- ✅ **Course Management** - Create, edit, and manage courses
- ✅ **Course Creation** - Add new courses with title, description, category, level, and duration
- ✅ **Course Editing** - Update course content and details
- ✅ **User Management** - Monitor and manage user accounts
- ✅ **Blog Management** - Create and manage blog posts
- ✅ **Analytics** - Track enrollment and user statistics

### 🎨 UI/UX Features
- ✅ **Responsive Design** - Mobile-friendly interface using Tailwind CSS
- ✅ **Modern Navigation** - Intuitive navigation bar and routing
- ✅ **Footer Attribution** - Clear creator attribution and quick links
- ✅ **About Page** - Company mission and team information
- ✅ **Popular Courses** - Quick access to featured courses

---

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library with functional components and hooks
- **Vite** - Next-generation build tool for fast development
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client with request/response interceptors
- **JavaScript (ES6+)** - Modern JavaScript features

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Data Modeling) for MongoDB
- **JWT (jsonwebtoken)** - Secure authentication tokens
- **Dotenv** - Environment variable management

### Tools & Utilities
- **npm** - Package manager
- **Nodemon** - Auto-restart development server
- **PostCSS** - CSS transformation tool

---

## 📋 Prerequisites

Before running the application, ensure you have:
- **Node.js** v14.0 or higher
- **npm** v6.0 or higher
- **MongoDB** v4.0 or higher (local or MongoDB Atlas cloud)

---

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd learn-platform
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
echo "" > .env
```

Configure the `.env` file:
```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/learn-platform
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/learn-platform

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=30d

# Admin Configuration (Optional)
ADMIN_EMAIL=admin@learningplatform.com
ADMIN_PASSWORD=admin123
```

Start the backend server:
```bash
npm run dev
```

✅ Backend runs on `http://localhost:5000`

### 3️⃣ Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
echo "" > .env
```

Configure the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

✅ Frontend runs on `http://localhost:3002` (or `http://localhost:5173` for default Vite port)

---

## 📁 Project Structure

```
learn-platform/
│
├── backend/                    # Node.js + Express backend
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── controllers/
│   │   ├── adminController.js # Admin operations
│   │   ├── authController.js  # Authentication logic
│   │   └── courseController.js # Course operations
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   ├── errorHandler.js    # Global error handling
│   │   └── validator.js       # Input validation
│   ├── models/
│   │   ├── admin.js           # Admin schema
│   │   ├── User.js            # User schema with enrollments
│   │   ├── Course.js          # Course schema
│   │   └── Seedadmin.js       # Admin seeding utility
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   ├── adminRoutes.js     # Admin endpoints
│   │   └── courseRoutes.js    # Course endpoints
│   ├── scripts/
│   │   ├── seedCourses.js     # Seed sample courses
│   │   ├── listCollections.js # List DB collections
│   │   └── countCollections.js # Count documents
│   ├── utils/
│   │   └── generateToken.js   # JWT token generation
│   ├── server.js              # Main server entry point
│   ├── package.json
│   └── .env                   # Environment variables
│
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Navigation component
│   │   │   └── footer.jsx     # Footer with attribution
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Global auth state
│   │   ├── pages/
│   │   │   ├── login.jsx      # User login page
│   │   │   ├── Register.jsx   # User registration page
│   │   │   ├── home.jsx       # Landing page
│   │   │   ├── Courses.jsx    # Course listing page
│   │   │   ├── CourseDetail.jsx # Single course details
│   │   │   ├── Profile.jsx    # User profile & enrollments
│   │   │   ├── AdminDashboard.jsx # Admin control panel
│   │   │   ├── Createcourse.jsx # Create new course
│   │   │   ├── Editcourse.jsx # Edit existing course
│   │   │   ├── Blog.jsx       # Blog listing page
│   │   │   ├── Blogdetail.jsx # Single blog post
│   │   │   ├── Createblog.jsx # Create blog post
│   │   │   ├── Editblog.jsx   # Edit blog post
│   │   │   ├── aboutus.jsx    # About page
│   │   │   └── contact.jsx    # Contact form page
│   │   ├── services/
│   │   │   └── api.js         # Axios API client with interceptors
│   │   ├── utils/
│   │   │   ├── ProtectedRoute.jsx # Route protection component
│   │   │   ├── AdminRoute.jsx     # Admin-only route component
│   │   │   └── helpers.js        # Utility functions
│   │   ├── App.jsx            # Main app component & routing
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   ├── public/               # Static assets
│   ├── package.json
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.cjs   # Tailwind CSS configuration
│   ├── postcss.config.cjs    # PostCSS configuration
│   └── .env                  # Environment variables
│
└── README.md                 # Project documentation
```

---

## 🔐 Authentication Flow

1. **Registration**: User creates account with name, email, and password
2. **Login**: User logs in with email and password
3. **JWT Token**: Backend generates JWT token and sends to client
4. **Storage**: Token stored in browser's localStorage
5. **Requests**: All API requests include token in Authorization header
6. **Verification**: Backend middleware verifies token for protected routes
7. **Auto-redirect**: Users redirected based on role (admin → dashboard, user → profile)

---

## 📊 Data Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ("user" or "admin"),
  avatar: String (URL),
  isActive: Boolean,
  enrolledCourses: [{
    courseId: Reference to Course,
    status: String ("enrolled", "completed", "in-progress"),
    progress: Number (0-100),
    enrolledDate: Date,
    completedDate: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Course Model
```javascript
{
  title: String,
  description: String,
  category: String,
  level: String ("beginner", "intermediate", "advanced"),
  duration: String,
  instructor: String,
  thumbnail: String (URL),
  content: String,
  createdBy: Reference to Admin,
  createdAt: Date,
  updatedAt: Date
}
```

### Blog Model
```javascript
{
  title: String,
  content: String,
  author: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🛠️ API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)
- `PUT /api/auth/change-password` - Change password (protected)

### Course Routes
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses/enroll` - Enroll in course (protected)
- `GET /api/courses/enrolled/:userId` - Get user's enrolled courses (protected)

### Admin Routes
- `POST /api/admin/courses` - Create course (admin only)
- `PUT /api/admin/courses/:id` - Update course (admin only)
- `DELETE /api/admin/courses/:id` - Delete course (admin only)
- `POST /api/admin/blogs` - Create blog (admin only)
- `PUT /api/admin/blogs/:id` - Update blog (admin only)
- `DELETE /api/admin/blogs/:id` - Delete blog (admin only)

---

## 🎓 Popular Courses

The platform features these popular courses:
- **Python** - Learn Python programming fundamentals
- **React** - Master modern React development
- **SQL** - Database design and query optimization
- **Full Stack** - Complete web development from frontend to backend

---

## 🧪 Testing & Debugging

### Test User Account
- **Email**: `user@example.com`
- **Password**: `password123`

### Admin Account
- **Email**: `admin@learningplatform.com`
- **Password**: `admin123`

### Development Tips
- Use browser DevTools to inspect network requests
- Check browser Console for frontend errors
- Review backend logs in terminal for server errors
- Use MongoDB Compass to inspect database contents
- Postman can be used to test backend APIs directly

---

## 🚀 Deployment

### Prepare for Production

1. **Backend**:
   - Set `NODE_ENV=production`
   - Update `JWT_SECRET` with a strong random key
   - Use MongoDB Atlas for cloud database
   - Deploy to Heroku, Render, or similar service

2. **Frontend**:
   - Build the project: `npm run build`
   - Output in `dist/` directory
   - Deploy to Vercel, Netlify, or any static host

### Environment Variables for Production
```env
# Backend
NODE_ENV=production
PORT=5000
MONGO_URI=<production_mongodb_uri>
JWT_SECRET=<production_secret_key>
VITE_API_URL=<backend_production_url>

# Frontend
VITE_API_URL=<backend_production_url>
```

---

## 📝 Common Commands

### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm run seed     # Seed sample courses
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port 5000 already in use** | Change PORT in .env or kill process using the port |
| **MongoDB connection failed** | Ensure MongoDB is running or check connection string |
| **CORS errors** | Verify backend URL in frontend .env matches actual server |
| **JWT token expired** | Clear localStorage and login again |
| **Courses not loading** | Check MongoDB is running and has course data |
| **Admin dashboard not accessible** | Ensure user role is set to "admin" in database |

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [Tailwind CSS](https://tailwindcss.com)
- [JWT Auth](https://jwt.io)

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Aqsa Zubair** - Full Stack Developer

- Platform Creator & Lead Developer
- CEO & Founder of Learn Platform

---

## 📞 Support & Contact

For issues, questions, or suggestions:
- 📧 Email: contact@learningplatform.com
- 🌐 Visit: [Learn Platform Website](#)
- 💬 Contact Form: Available on the platform

---

**Thank you for using Learn Platform! Happy Learning! 🎓**
Write-Host "🎉 PROJECT STRUCTURE CREATED SUCCESSFULLY!" -ForegroundColor Cyan
Write-Host ""
Write-Host "📂 Project location: $HOME\Desktop\learn-platform" -ForegroundColor Yellow






backend/
├── data/                         ← CREATE THIS
│   └── courseSeedData.js        ← Course data goes here
│
├── scripts/                      ← CREATE THIS  
│   └── seedDatabase.js          ← CLI script goes here
│
└── src/
    ├── routes/
    │   └── courseSeed.js        ← API routes go here (rename courseSeedRoutes.js)
    │
    └── controllers/              ← OPTIONAL
        └── seedController.js    ← Extract logic here (cleaner MVC pattern)