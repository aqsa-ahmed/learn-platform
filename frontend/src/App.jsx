import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import Home from './pages/home';
import Register from './pages/Register';
import Login from './pages/login';
import Profile from './pages/Profile';
import Courses from './pages/Courses';
import Blogs from './pages/Blog';
import AdminDashboard from './pages/AdminDashboard';
import CreateCourse from './pages/Createcourse';
import EditCourse from './pages/Editcourse';
import CreateBlog from './pages/Createblog';
import EditBlog from './pages/Editblog';
import AboutUs from './pages/aboutus';
import Contact from './pages/contact';
import CookiePolicy from './pages/cookiepolicy';
import Disclaimers from './pages/disclaimers';
import PrivacyPolicy from './pages/privacypolicy';
import TermsCondition from './pages/termscondition';
import CourseDetail from './pages/CourseDetail';
import CourseDetailPage from './pages/courses/CourseDetailPage';
import BlogDetail from './pages/Blogdetail';
import ProtectedRoute from './utils/ProtectedRoute';
import AdminRoute from './utils/AdminRoute';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            
            {/* User Protected Routes */}
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>}/>

            {/* Admin Protected Routes */}
            <Route path="/admin/dashboard" element={ <AdminRoute> <AdminDashboard /> </AdminRoute> }/>
            <Route path="/AdminDashboard" element={ <AdminRoute> <AdminDashboard /> </AdminRoute> }/>
            <Route path="/admin/courses/create" element={<AdminRoute><CreateCourse /></AdminRoute>} />
            <Route path="/admin/courses/:id/edit" element={<AdminRoute><EditCourse /></AdminRoute>} />
            <Route path="/admin/blogs/create" element={<AdminRoute><CreateBlog /></AdminRoute>} />
            <Route path="/admin/blogs/:id/edit" element={<AdminRoute><EditBlog /></AdminRoute>} />

            {/* Public Pages */}
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<ProtectedRoute><CourseDetail /></ProtectedRoute>} />
            <Route path="/courses/:id/view" element={<ProtectedRoute><CourseDetailPage /></ProtectedRoute>} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/disclaimers" element={<Disclaimers />} />
            <Route path="/terms" element={<TermsCondition />} />

            {/* Legacy route redirects - redirect old dashboard routes to profile */}
            <Route path="/dashboard" element={<Navigate to="/profile" replace />} />
            <Route path="/UserDashboard" element={<Navigate to="/profile" replace />} />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

// (Routing components like course/blog details are provided by their pages.)

export default App;