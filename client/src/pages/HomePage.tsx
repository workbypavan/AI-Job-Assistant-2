export const HomePage = () => {
  return (
    <div className="animate-fade-in overflow-auto max-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Ottobon
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto">
              Everything at one place. AI Agents that mediate tasks, mentor careers, and manage workflows on a unified platform. 
              Explore AI-powered solutions crafted to enhance your personal growth and professional performance.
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Resume Builder Agent */}
            <div className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-file-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Resume Builder Agent</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Create, enhance, and optimize your resume with AI-powered suggestions and clean layouts.
                </p>
              </div>
            </div>

            {/* Job Matching Agent */}
            <div className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-search text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Job Matching Agent</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Discover ideal job opportunities tailored to your background using AI-driven recommendations.
                </p>
              </div>
            </div>

            {/* Mock Interview Agent */}
            <div className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-microphone text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Mock Interview Agent</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Practice job interviews with AI-generated questions and performance feedback.
                </p>
              </div>
            </div>
          </div>

          {/* Expert Guidance Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Get personalized career guidance and industry insights from AI experts</h2>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-6">
                  <div>
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <i className="fas fa-graduation-cap text-white text-3xl"></i>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-4">Expert App Agent</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Get AI-driven insights from industry experts to improve your job readiness and career planning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-12">Services we are providing</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Presales Agent */}
              <div className="group">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                    <i className="fas fa-handshake text-white text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Presales Agent</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Manage client funnels and qualify leads using guided AI interactions.
                  </p>
                </div>
              </div>

              {/* Marketing Agent */}
              <div className="group">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                    <i className="fas fa-bullhorn text-white text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Marketing Agent</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Automate content strategies and messaging with AI to boost outreach efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
