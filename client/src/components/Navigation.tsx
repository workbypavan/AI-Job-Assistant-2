import { useState } from 'react';
import { ProfileSidebar } from './ProfileSidebar';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navigation = ({ currentPage, onNavigate }: NavigationProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleBack = () => {
    if (currentPage === 'resumeBuilder' || currentPage === 'jobMatching' || currentPage === 'mockInterview') {
      onNavigate('academy');
    } else if (currentPage === 'academy') {
      onNavigate('home');
    }
  };

  const handleGetStarted = () => {
    onNavigate('academy');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                <i className="fas fa-robot text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Ottobon
              </span>
            </div>

            {/* Back Button */}
            {currentPage !== 'home' && (
              <button
                onClick={handleBack}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                <i className="fas fa-arrow-left"></i>
                <span>Back</span>
              </button>
            )}

            {/* Navigation Items */}
            <div className="flex items-center space-x-6">
              {currentPage === 'home' && (
                <>
                  <button
                    onClick={handleGetStarted}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium flex items-center space-x-2"
                  >
                    <i className="fas fa-rocket"></i>
                    <span>Get Started</span>
                  </button>
                  <button 
                    onClick={() => onNavigate('academy')}
                    className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-medium flex items-center space-x-2"
                  >
                    <i className="fas fa-sign-in-alt"></i>
                    <span>Login</span>
                  </button>
                  <button 
                    onClick={() => onNavigate('academy')}
                    className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-medium flex items-center space-x-2"
                  >
                    <i className="fas fa-user-plus"></i>
                    <span>Sign Up</span>
                  </button>
                </>
              )}
              
              {/* Profile Icon */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                <i className="fas fa-user text-gray-600 dark:text-gray-300"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <ProfileSidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </>
  );
};
