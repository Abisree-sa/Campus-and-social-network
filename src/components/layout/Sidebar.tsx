import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { 
  X, 
  Home, 
  Calendar, 
  Users, 
  MessageSquare, 
  BookOpen, 
  Settings, 
  BarChart3, 
  PlusCircle, 
  UsersRound, 
  Share2 
} from "lucide-react";
import { UserRole } from "@/types/user";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = React.memo(({ isOpen, onClose }: SidebarProps) => {
  const { user } = useAuth();

  const navItems = [
    { 
      label: 'Home', 
      path: '/', 
      icon: <Home size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
    { 
      label: 'Events', 
      path: '/events', 
      icon: <Calendar size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
    { 
      label: 'Network', 
      path: '/network', 
      icon: <Users size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
    { 
      label: 'Groups', 
      path: '/groups', 
      icon: <UsersRound size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
    { 
      label: 'Mentorship', 
      path: '/mentorship', 
      icon: <Share2 size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY] 
    },
    { 
      label: 'Messages', 
      path: '/messages', 
      icon: <MessageSquare size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
    { 
      label: 'Resources', 
      path: '/resources', 
      icon: <BookOpen size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY] 
    },
    { 
      label: 'Dashboard', 
      path: '/dashboard', 
      icon: <BarChart3 size={20} />, 
      roles: [UserRole.ADMIN] 
    },
    { 
      label: 'Settings', 
      path: '/settings', 
      icon: <Settings size={20} />, 
      roles: [UserRole.STUDENT, UserRole.ALUMNI, UserRole.FACULTY, UserRole.ADMIN] 
    },
  ];

  const filteredNavItems = navItems.filter(item => {
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  // Create Event button only shown for Faculty and Admin
  const showCreateButton = user && (user.role === UserRole.FACULTY || user.role === UserRole.ADMIN);

  // Close sidebar on small screens when clicking a link
  const closeSidebar = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  // Close sidebar when pressing escape key
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscKey);
    }

    return () => {
      window.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" 
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-900 w-64 transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:z-auto`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-display font-medium text-gray-800 dark:text-white">Navigation</h2>
            <button 
              onClick={onClose} 
              className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 py-4 overflow-y-auto">
            <ul className="px-2 space-y-1">
              {filteredNavItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => 
                      `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg ${
                        isActive 
                          ? "bg-primary-50 text-primary-700 dark:bg-primary-900 dark:text-primary-100" 
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                      }`
                    }
                    onClick={closeSidebar}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Create button at bottom */}
          {showCreateButton && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <NavLink
                to="/events/create"
                className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700"
                onClick={closeSidebar}
              >
                <PlusCircle size={18} className="mr-2" />
                <span>Create Event</span>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </>
  );
});

export default Sidebar;