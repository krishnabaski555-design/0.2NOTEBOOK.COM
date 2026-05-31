import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Search, Upload, User as UserIcon, LogOut } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Navbar() {
  const { user, logout } = useAppContext();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">0.2 Notebook</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link
                to="/"
                className={`${isActive('/') ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
              >
                Home
              </Link>
              <Link
                to="/notes"
                className={`${isActive('/notes') ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
              >
                Notes Library
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/notes" className="text-gray-400 hover:text-gray-500 p-2 rounded-full hover:bg-gray-100 hidden sm:block">
              <Search className="w-5 h-5" />
            </Link>
            
            {user ? (
              <>
                <Link
                  to="/upload"
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </Link>
                <Link
                  to="/dashboard"
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
                  title="Dashboard"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-gray-100"
                  title="Log out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/auth?mode=login" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                  Log in
                </Link>
                <Link
                  to="/auth?mode=register"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
