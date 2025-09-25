import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const { email, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/calendar" className="font-bold">Calender</Link>
          <nav className="flex items-center gap-3">
            <Link to="/calendar" className="text-sm">Calendar</Link>
            <Link to="/reminders" className="text-sm">Reminders</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggle} className="text-sm border px-2 py-1 rounded">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {email && <span className="text-sm text-gray-600 dark:text-gray-300">{email}</span>}
          {email && (
            <button className="text-sm border px-2 py-1 rounded" onClick={onLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
