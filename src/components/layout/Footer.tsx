import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-secondary-200 py-6 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and description */}
          <div>
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary-600 text-white h-8 w-8 rounded-md flex items-center justify-center font-bold text-xl">
                C
              </div>
              <span className="font-display text-lg font-bold text-secondary-900">CampusConnect</span>
            </Link>
            <p className="mt-3 text-sm text-secondary-600">
              A secure, purpose-built platform for campus communities to discover events, 
              establish mentorships, and build professional networks.
            </p>
          </div>
          
          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-secondary-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/events" className="text-secondary-600 hover:text-primary-600">Events</Link>
              </li>
              <li>
                <Link to="/network" className="text-secondary-600 hover:text-primary-600">Network</Link>
              </li>
              <li>
                <Link to="/mentorship" className="text-secondary-600 hover:text-primary-600">Mentorship</Link>
              </li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-secondary-900 mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/help" className="text-secondary-600 hover:text-primary-600">Help Center</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-secondary-600 hover:text-primary-600">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="text-secondary-600 hover:text-primary-600">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-8 pt-4 border-t border-secondary-200 flex flex-col md:flex-row justify-between items-center text-sm text-secondary-500">
          <p>&copy; {currentYear} CampusConnect. All rights reserved.</p>
          <div className="mt-2 md:mt-0">
            <span>Made with care for your campus community</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);