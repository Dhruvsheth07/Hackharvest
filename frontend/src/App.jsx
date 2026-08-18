import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminLogin from './pages/auth/AdminLogin';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import DiscoverMyself from './pages/student/DiscoverMyself';
import AptitudeTest from './pages/student/AptitudeTest';
import Results from './pages/student/Results';
import CareerRecommendations from './pages/student/CareerRecommendations';
import ExploreCareers from './pages/student/ExploreCareers';
import CareerDetails from './pages/student/CareerDetails';
import CareerRoadmap from './pages/student/CareerRoadmap';
import CompareCareers from './pages/student/CompareCareers';
import SavedCareers from './pages/student/SavedCareers';
import AICounsellor from './pages/student/AICounsellor';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';

// Components
import Placeholder from './components/Placeholder';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={allowedRole === 'ADMIN' ? '/admin/login' : '/login'} />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard'} />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Student Routes */}
      <Route path="/student" element={<ProtectedRoute allowedRole="STUDENT"><StudentLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="discover" element={<DiscoverMyself />} />
        <Route path="test" element={<AptitudeTest />} />
        <Route path="results" element={<Results />} />
        <Route path="recommendations" element={<CareerRecommendations />} />
        <Route path="explore" element={<ExploreCareers />} />
        <Route path="careers/:id" element={<CareerDetails />} />
        <Route path="roadmaps" element={<CareerRoadmap />} />
        <Route path="compare" element={<CompareCareers />} />
        <Route path="counsellor" element={<AICounsellor />} />
        <Route path="saved" element={<SavedCareers />} />
        <Route path="settings" element={<Placeholder title="Settings" />} />
      </Route>

      {/* Protected Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN"><AdminLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<Placeholder title="Students Management" />} />
        <Route path="questions" element={<Placeholder title="Questions Bank" />} />
        <Route path="careers" element={<Placeholder title="Careers Database" />} />
        <Route path="roadmaps" element={<Placeholder title="Career Roadmaps" />} />
        <Route path="knowledge" element={<Placeholder title="Knowledge Base" />} />
        <Route path="analytics" element={<Placeholder title="Analytics" />} />
        <Route path="settings" element={<Placeholder title="Admin Settings" />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
