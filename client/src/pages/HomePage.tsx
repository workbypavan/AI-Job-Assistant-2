export const HomePage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Your AI-Powered{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Job Assistant
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Transform your career with our intelligent platform. Build better resumes, find perfect job matches, and ace interviews with AI-powered assistance.
            </p>
            <div className="flex justify-center">
              <i className="fas fa-chevron-down text-gray-400 bounce-gentle text-2xl"></i>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agents Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Your AI Job Assistant Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Resume Builder Agent */}
            <div className="group cursor-pointer">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-blue-300 dark:group-hover:border-blue-600">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-file-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Resume Builder Agent</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Create, enhance, and optimize your resume with AI-powered suggestions and professional templates.
                </p>
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
                  <span>Get started</span>
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform duration-300"></i>
                </div>
              </div>
            </div>

            {/* Job Matching Agent */}
            <div className="group cursor-pointer">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-emerald-300 dark:group-hover:border-emerald-600">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-search text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Job Matching Agent</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Find perfect job opportunities that match your skills, experience, and career goals.
                </p>
                <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Discover jobs</span>
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform duration-300"></i>
                </div>
              </div>
            </div>

            {/* Mock Interview Agent */}
            <div className="group cursor-pointer">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-purple-300 dark:group-hover:border-purple-600">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-microphone text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Mock Interview Agent</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Practice interviews with AI feedback to boost your confidence and performance.
                </p>
                <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium">
                  <span>Start practice</span>
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform duration-300"></i>
                </div>
              </div>
            </div>

            {/* Expert App Agent */}
            <div className="group cursor-pointer">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-orange-300 dark:group-hover:border-orange-600">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-graduation-cap text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert App Agent</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Get personalized career guidance and industry insights from AI experts.
                </p>
                <div className="flex items-center text-orange-600 dark:text-orange-400 font-medium">
                  <span>Get guidance</span>
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform duration-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
