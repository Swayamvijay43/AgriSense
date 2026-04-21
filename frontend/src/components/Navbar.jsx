import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CloudSun, Home, Leaf, LogIn, LogOut, MessageSquareText, ShieldPlus, ShoppingBag, Sprout, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-white/80 text-primary-900 shadow-sm'
        : 'text-slate-700 hover:bg-white/60 hover:text-primary-800'
    }`;

  return (
    <nav className="sticky top-0 z-20 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-[28px] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-900 text-primary-50 shadow-lg shadow-primary-900/20">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-slate-900">AgriSense</p>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Field Intelligence</p>
            </div>
          </Link>
          {user && (
            <div className="hidden xl:flex xl:items-center xl:gap-2 xl:pl-6">
              <NavLink to="/" className={navLinkClass}>
                <Home className="h-4 w-4" />
                Home
              </NavLink>
              <NavLink to="/dashboard" className={navLinkClass}>
                <Sprout className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink to="/crop-recommend" className={navLinkClass}>
                <Leaf className="h-4 w-4" />
                Crop AI
              </NavLink>
              <NavLink to="/disease-detect" className={navLinkClass}>
                <ShieldPlus className="h-4 w-4" />
                Disease
              </NavLink>
              <NavLink to="/weather" className={navLinkClass}>
                <CloudSun className="h-4 w-4" />
                Weather
              </NavLink>
              <NavLink to="/market" className={navLinkClass}>
                <ShoppingBag className="h-4 w-4" />
                Market
              </NavLink>
              <NavLink to="/chat" className={navLinkClass}>
                <MessageSquareText className="h-4 w-4" />
                AI Chat
              </NavLink>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-primary-900 text-white'
                      : 'bg-white/60 text-slate-700 hover:bg-white/85'
                  }`
                }
              >
                <User className="h-4 w-4" />
                {user.name}
              </NavLink>
              <button onClick={handleLogout} className="primary-button px-4 py-2.5">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="secondary-button px-4 py-2.5">
              <LogIn className="h-4 w-4" />
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

