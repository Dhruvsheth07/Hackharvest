import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  BookOpen, User, LogOut, Compass, Brain, Award, Settings, 
  Bookmark, Target, Briefcase, MapPin, Scale, Bot 
} from 'lucide-react';

const StudentLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/student/dashboard', icon: BookOpen },
    { name: 'My Profile', path: '/student/profile', icon: User },
    { name: 'Discover Myself', path: '/student/discover', icon: Compass },
    { name: 'Aptitude Test', path: '/student/test', icon: Brain },
    { name: 'Results', path: '/student/results', icon: Award },
    { name: 'Career Recommendations', path: '/student/recommendations', icon: Target },
    { name: 'Explore Careers', path: '/student/explore', icon: Briefcase },
    { name: 'Career Roadmaps', path: '/student/roadmaps', icon: MapPin },
    { name: 'Compare Careers', path: '/student/compare', icon: Scale },
    { name: 'AI Counsellor', path: '/student/counsellor', icon: Bot },
    { name: 'Saved Careers', path: '/student/saved', icon: Bookmark },
    { name: 'Settings', path: '/student/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col flex-shrink-0 border-r border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <Link to="/student/dashboard" className="block">
            <h1 className="text-2xl font-black bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
              CareerPath AI
            </h1>
            <p className="text-[11px] text-gray-500 font-medium mt-0.5">
              Discover Your Strengths. Explore Your Future.
            </p>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`flex items-center px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 shadow-2xs font-bold'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 mr-3 flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                    <span className="truncate">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex w-full items-center px-3.5 py-2 text-xs font-semibold rounded-xl text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white shadow-2xs border-b border-gray-100 px-6 py-3.5 flex justify-between items-center z-10">
          <div className="md:hidden">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
              CareerPath AI
            </h1>
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-medium text-gray-400">Student Portal</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="block text-xs font-bold text-gray-800">{user?.name}</span>
              <span className="block text-[10px] text-gray-400">Student Account</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-2xs">
              {user?.name?.charAt(0).toUpperCase() || 'S'}
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
