import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, MessageSquare, Search, User, Menu as MenuIcon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/user';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  
  const handleUserMenuToggle = () => {
    setShowUserMenu(!showUserMenu);
  };
  
  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };
  
  return (
    <header className="bg-white border-b border-secondary-200 sticky top-0 z-30">
      <div className="px-4 py-3 md:px-6 flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center">
          <button 
            onClick={toggleSidebar}
            className="md:hidden mr-4 text-secondary-700 hover:text-primary-600"
            aria-label="Toggle sidebar"
          >
            <MenuIcon size={24} />
          </button>
          
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary-600 text-white h-8 w-8 rounded-md flex items-center justify-center font-bold text-xl">
              C
            </div>
            <span className="font-display text-lg md:text-xl font-bold text-secondary-900">CampusConnect</span>
          </Link>
        </div>
        
        {/* Search (hidden on mobile) */}
        <div className="hidden md:flex relative max-w-md w-full mx-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-secondary-400" />
          </div>
          <input
            type="search"
            placeholder="Search for events, people, or departments..."
            className="pl-10 pr-4 py-2 w-full border border-secondary-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        {/* Right section */}
        <div className="flex items-center space-x-1 md:space-x-4">
          {isAuthenticated ? (
            <>
              <button className="p-2 text-secondary-700 hover:text-primary-600 hover:bg-primary-50 rounded-full relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <button 
                className="p-2 text-secondary-700 hover:text-primary-600 hover:bg-primary-50 rounded-full"
                onClick={() => navigate('/messages')}
              >
                <MessageSquare size={20} />
              </button>
              
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 p-1 rounded-full hover:bg-secondary-100"
                  onClick={handleUserMenuToggle}
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-sm">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:block text-sm font-medium truncate max-w-[100px]">
                    {user?.name}
                  </span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-secondary-200 z-40">
                    <div className="p-3 border-b border-secondary-200">
                      <p className="font-medium text-secondary-900">{user?.name}</p>
                      <p className="text-sm text-secondary-600">{user?.email}</p>
                      <p className="text-xs text-secondary-500 mt-1 capitalize">
                        {user?.role} {user?.department ? `• ${user?.department}` : ''}
                      </p>
                    </div>
                    <div className="py-1">
                      <Link 
                        to={`/profile/${user?.id}`}
                        className="flex px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <User size={16} className="mr-2" />
                        Your Profile
                      </Link>
                      {user?.role === 'admin' && (
                        <Link 
                          to="/dashboard"
                          className="flex px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Menu size={16} className="mr-2" />
                          Dashboard
                        </Link>
                      )}
                    </div>
                    <div className="py-1 border-t border-secondary-200">
                      <button 
                        className="flex w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-secondary-100"
                        onClick={handleLogout}
                      >
                        Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/login" className="px-3 py-1.5 text-sm font-medium text-secondary-900 hover:text-primary-700">
                Log in
              </Link>
              <Link to="/register" className="px-3 py-1.5 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default React.memo(Header);