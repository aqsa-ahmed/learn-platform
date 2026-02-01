# 🚀 Quick Start - Learn Platform

## ⚡ Get Running in 5 Minutes

### 1️⃣ Install Dependencies (first time only)
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2️⃣ Seed Database (MUST DO!)
```bash
cd backend
npm run seed
```
✅ Creates admin account + 10 courses + 5 blogs

### 3️⃣ Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
👀 Watch for: `Server running in development mode on port 5000`

### 4️⃣ Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
👀 Watch for: Port number displayed (usually 3002 or 5173)

### 5️⃣ Open in Browser
```
http://localhost:3002
```

---

## 🔐 Login & Test

### Admin Login
```
Email: admin@learningplatform.com
Password: admin123
→ Go to: Admin Dashboard
```

### User Registration
```
→ Go to: /register
→ Create account
→ Browse courses and enroll
```

---

## 📍 Important Pages

| Page | URL | Access |
|------|-----|--------|
| Home | `/` | Public |
| Register | `/register` | Public |
| Login | `/login` | Public |
| Courses | `/courses` | Public |
| Course Details | `/courses/:id` | Need login |
| Blogs | `/blogs` | Public |
| Profile | `/profile` | Need login |
| Admin Dashboard | `/admin/dashboard` | Admin only |
| Contact | `/contact` | Public |
| About Us | `/about` | Public |

---

## 🆘 Troubleshooting

**MongoDB won't connect?**
→ Run `npm run seed` first - it tests the connection

**Port 5000 in use?**
```bash
# Windows:
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**Frontend not connecting to backend?**
→ Check frontend `.env` has: `VITE_API_URL=http://localhost:5000/api`

**No courses showing?**
→ Run `npm run seed` to populate database

---

## 📚 Available Courses

1. Python Programming Fundamentals
2. Advanced Python: OOP & Design Patterns
3. React.js: Build Modern Web Applications
4. Advanced React: State Management
5. SQL Mastery: Database Design
6. Advanced SQL: Optimization
7. Full Stack Development: MERN Stack
8. Java Programming Basics
9. JavaScript Essentials
10. Node.js & Express: Build APIs

---

## 📝 Test Blog Posts

1. Getting Started with Python in 2024
2. React Hooks: The Complete Guide
3. SQL Performance Optimization Tips
4. Full Stack Development Career Path
5. JavaScript ES6+ Features You Should Know

---

## ✨ What's Working

✅ User login/registration  
✅ Course browsing & enrollment  
✅ User dashboard with progress tracking  
✅ Admin dashboard with analytics  
✅ Blog system (read, create, edit, delete)  
✅ Contact form  
✅ Responsive design  
✅ JWT authentication  
✅ Role-based access control  

---

## 📖 Full Documentation

- **Setup Guide:** See `SETUP_GUIDE.md`
- **Project Details:** See `README.md`
- **Completion Report:** See `PROJECT_COMPLETION_REPORT.md`

---

**That's it! Your platform is ready! 🎉**

For issues, check the terminal output or browser console.
