# 🚀 Learn Platform - Setup & Getting Started Guide

## 📋 Table of Contents
1. [Initial Setup](#initial-setup)
2. [Seeding the Database](#seeding-the-database)
3. [Running the Application](#running-the-application)
4. [Test Credentials](#test-credentials)
5. [Troubleshooting](#troubleshooting)

---

## Initial Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd learn-platform

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

#### Backend (`backend/.env`)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://learnplatform:gfPFH6YqNkZMc0j5@onlinelearn.sqyt0od.mongodb.net/learn-platform?retryWrites=true&w=majority&appName=onlinelearn
JWT_SECRET=learn_platform_super_secret_key_2024_change_in_production
JWT_EXPIRE=30d
```

#### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Seeding the Database

**⚠️ IMPORTANT: You MUST seed the database before running the application!**

The database needs to be populated with:
- Initial admin account
- Sample courses
- Sample blog posts

### Step-by-Step:

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Run the seed script:**
   ```bash
   npm run seed
   ```

3. **Expected Output:**
   ```
   ✅ MongoDB Connected
   📝 Creating admin account...
   ✅ Admin account created: admin@learningplatform.com
   🗑️  Cleared existing courses
   ✅ 10 courses seeded successfully
   🗑️  Cleared existing blogs
   ✅ 5 blog posts seeded successfully

   🎉 Database seeding completed successfully!

   📝 Test Credentials:
      Admin Email: admin@learningplatform.com
      Admin Password: admin123
      User Email: user@learningplatform.com
      User Password: password123
   ```

---

## Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Expected: `Server running in development mode on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Expected: `VITE v7.3.1  ready in 123 ms`

### Option 2: Run Both with Concurrently (Optional)

From root directory:
```bash
npm install -g concurrently

concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

---

## Test Credentials

### 👨‍💼 Admin Account
- **Email:** `admin@learningplatform.com`
- **Password:** `admin123456`
- **Access:** Admin Dashboard at `/admin/dashboard`

### 👤 Regular User (Create via Registration)
- Go to `/register`
- Create a new account
- Or use any test email with password `password123`

---

## API Endpoints Quick Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/admin/login` - Login as admin
- `GET /api/auth/profile` - Get user profile (protected)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses/:id/enroll` - Enroll in course (protected)

### Blogs
- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/:id` - Get blog details
- `POST /api/blogs` - Create blog (admin only)
- `PUT /api/blogs/:id` - Update blog (admin only)
- `DELETE /api/blogs/:id` - Delete blog (admin only)

### Contact
- `POST /api/contact` - Submit contact form

### Admin
- `GET /api/admin/stats` - Get dashboard stats (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `DELETE /api/admin/users/:id` - Delete user (admin only)

---

## Troubleshooting

### Issue: "MongoDB Connection Error"
**Solution:**
- Check your `MONGO_URI` in `backend/.env`
- Ensure MongoDB Atlas cluster is active
- Verify IP whitelist includes your current IP

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Kill the process using port 5000
# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force

# On Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: "CORS error when frontend tries to call backend"
**Solution:**
- Ensure backend is running on `http://localhost:5000`
- Verify frontend `.env` has correct `VITE_API_URL`
- Check browser console for exact error message

### Issue: "Admin login not working"
**Solution:**
- Run `npm run seed` again to recreate admin account
- Verify credentials: `admin@learningplatform.com` / `admin123`
- Check browser's Network tab to see login request/response

### Issue: "No courses appear after seeding"
**Solution:**
- Open MongoDB Compass
- Navigate to `learn-platform` database → `courses` collection
- Verify documents are present
- Check frontend console for API errors

### Issue: "Cannot enroll in courses"
**Solution:**
- Ensure you're logged in (check `/profile` page)
- Try different course
- Check browser console for error details
- Verify token is stored in localStorage

---

## Useful MongoDB Commands

```bash
# View all collections
db.listCollections()

# Count documents
db.courses.countDocuments()
db.users.countDocuments()
db.blogs.countDocuments()

# Find admin user
db.users.findOne({ role: 'admin' })

# Delete all test data and restart
db.courses.deleteMany({})
db.blogs.deleteMany({})
db.users.deleteMany({})
npm run seed
```

---

## Development Tips

1. **Use Browser DevTools:**
   - Network tab to inspect API calls
   - Application tab to check localStorage
   - Console to see error messages

2. **Use Postman:**
   - Test backend APIs without frontend
   - Save API collection for repeated testing
   - Test authentication with Bearer tokens

3. **Enable Backend Logging:**
   - All API requests are logged to console
   - Check server terminal for issues

4. **Hot Reload:**
   - Frontend: Saves automatically with Vite
   - Backend: Reloads automatically with Nodemon

---

## Next Steps

1. ✅ Seed database with `npm run seed`
2. ✅ Start backend: `npm run dev` (from backend folder)
3. ✅ Start frontend: `npm run dev` (from frontend folder)
4. ✅ Open `http://localhost:3002` in browser
5. ✅ Login with admin credentials or register new account
6. ✅ Explore admin dashboard and user dashboard
7. ✅ Browse and enroll in courses

---

## Support

For issues or questions:
- Check console errors (browser + backend terminal)
- Review this guide's troubleshooting section
- Check MongoDB connection in backend terminal
- Verify all `.env` variables are set correctly

**Happy Learning! 🎓**
