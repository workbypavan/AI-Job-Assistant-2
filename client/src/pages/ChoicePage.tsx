interface ChoicePageProps {
  onNavigate: (page: string) => void;
  userName?: string;
}

export const ChoicePage = ({ onNavigate, userName = 'User' }: ChoicePageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 animate-fade-in">
      <div className="max-w-4xl w-full">
        {/* Welcome Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Choose where you'd like to start your journey
          </p>
          <div className="mt-4 px-4 py-2 bg-blue-100 dark:bg-blue-900/20 rounded-full inline-block">
            <span className="text-sm text-blue-600 dark:text-blue-400">
              User ID: user_ay2cdv-jej
            </span>
          </div>
        </div>

        {/* Choice Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Academy Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-blue-200 dark:border-blue-700 hover:shadow-2xl transition-all duration-300 cursor-pointer group">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-graduation-cap text-white text-3xl"></i>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Academy</h2>
              <div className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 rounded-full text-sm font-medium mb-4">
                Active
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Access our AI-powered job assistant agents to build your resume, find matching jobs, practice interviews, and track your applications.
              </p>

              {/* Agent List */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-check-circle text-green-500 w-4"></i>
                    <span>Resume Builder Agent</span>
                  </div>
                  <span className="text-green-600 dark:text-green-400 font-medium">Available</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span>Job Matching Agent</span>
                  </div>
                  <span className="text-gray-500">Locked</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span>Mock Interview Agent</span>
                  </div>
                  <span className="text-gray-500">Locked</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span>Expert App</span>
                  </div>
                  <span className="text-gray-500">Locked</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('academy')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center space-x-2 group-hover:bg-blue-700"
              >
                <span>Enter Academy</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>

          {/* Services Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 opacity-75 cursor-not-allowed relative overflow-hidden">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-400 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
                <i className="fas fa-briefcase text-white text-3xl"></i>
                <i className="fas fa-lock absolute -top-2 -right-2 text-gray-500 bg-white dark:bg-gray-800 rounded-full p-2 text-sm"></i>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-500 mb-4">Services</h2>
              <div className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-sm font-medium mb-4">
                Coming Soon
              </div>
              
              <p className="text-gray-500 mb-8">
                Premium services including one-on-one career coaching, professional resume writing, and personalized job search strategies.
              </p>

              {/* Service List */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span className="text-gray-500">Career Coaching</span>
                  </div>
                  <span className="text-gray-400">Soon</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span className="text-gray-500">Resume Writing</span>
                  </div>
                  <span className="text-gray-400">Soon</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-lock text-gray-400 w-4"></i>
                    <span className="text-gray-500">Job Search Strategy</span>
                  </div>
                  <span className="text-gray-400">Soon</span>
                </div>
              </div>

              <div className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 font-medium py-4 rounded-xl flex items-center justify-center space-x-2">
                <i className="fas fa-lock"></i>
                <span>Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};