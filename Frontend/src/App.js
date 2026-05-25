import './App.css';
import{BrowserRouter, Routes, Route} from 'react-router-dom';
import Contact from './pages/contactComponent';
import Home from './pages/homeComponent';
import Courses from './pages/coursesComponent';
import Navbar from './pages/navbarComponent';
import About from './pages/aboutComponent'
import Register from './pages/register';
import Login from './pages/login'
import InstructorDashboard from './pages/instructorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/studentDashboard'
import Footer from './pages/footerComponent';
import NotFound from './pages/NotFound';
import { AuthProvider, ProtectedRoute } from './pages/routeGuard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Watermark component
const Watermark = () => (
  <div
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 0,
      pointerEvents: 'none',
      backgroundImage: `url('./pages/concept-of-e-learning-a-learning-management-system-through-a-network-with-an-emphasis-on-learners-as-the-center-in-teaching-and-learning-blended-sty-2R145J8.jpg')`,
      backgroundRepeat: 'repeat',
      backgroundSize: '400px auto',
      opacity: 0.08,
      backgroundAttachment: 'fixed',
    }}
  />
);

function App() {
  return (
   <AuthProvider>
   <BrowserRouter>
     <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative'}}>
       <Watermark />
       <div style={{flex: 1, position: 'relative', zIndex: 1}}>
         <Routes>
           <Route path="/" element={<Navbar />}>
             <Route index element={<Home />} />
             <Route path="home" element={<Home />} />
             <Route path="contact" element={<Contact />} />
             <Route path="courses" element={<Courses />} />
             <Route path="about" element={<About />} />
             <Route path="register" element={<Register />} />
             <Route path="login" element={<Login />} />
           </Route>
           <Route path="/studentDashboard" element={<ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>} />
           <Route path="/instructorDashboard" element={<ProtectedRoute requiredRole="instructor"><InstructorDashboard /></ProtectedRoute>} />
           <Route path="/AdminDashboard" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
           <Route path="/forgot-password" element={<ForgotPassword />} />
           <Route path="/reset-password" element={<ResetPassword />} />
           <Route path="*" element={<NotFound />} />
         </Routes>
       </div>
       <Footer />
     </div>
   </BrowserRouter>
   </AuthProvider>
  );
}

export default App;
