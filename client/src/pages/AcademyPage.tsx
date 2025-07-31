interface AcademyPageProps {
  onNavigate: (page: string) => void;
}

export const AcademyPage = ({ onNavigate }: AcademyPageProps) => {
  const agentCards = [
    {
      id: 'resumeBuilder',
      title: 'Resume Builder Agent',
      description: 'Build and enhance your resume',
      icon: 'fas fa-file-alt',
      gradient: 'from-blue-500 to-blue-600',
      status: 'active',
      onClick: () => {
        console.log('Resume Builder clicked');
        onNavigate('resumeBuilder');
      }
    },
    {
      id: 'jobMatching',
      title: 'Job Matching Agent', 
      description: 'Find perfect job matches',
      icon: 'fas fa-search',
      gradient: 'from-emerald-500 to-emerald-600',
      status: 'locked',
      onClick: () => {}
    },
    {
      id: 'mockInterview',
      title: 'Mock Interview Agent',
      description: 'Practice with AI interviews', 
      icon: 'fas fa-microphone',
      gradient: 'from-purple-500 to-purple-600',
      status: 'locked',
      onClick: () => {}
    },
    {
      id: 'expertApp',
      title: 'Expert App',
      description: 'Get career guidance',
      icon: 'fas fa-graduation-cap', 
      gradient: 'from-orange-500 to-orange-600',
      status: 'active',
      onClick: () => {
        console.log('Expert App clicked');
        // onNavigate('expertApp'); // Will be implemented later
      }
    }
  ];

  const serviceCards = [
    {
      title: 'Presales Agent',
      description: 'Manage client funnels and qualify leads using guided AI interactions',
      icon: 'fas fa-handshake',
      gradient: 'from-teal-500 to-teal-600'
    },
    {
      title: 'Marketing Agent', 
      description: 'Automate content strategies and messaging with AI to boost outreach efficiency',
      icon: 'fas fa-bullhorn',
      gradient: 'from-pink-500 to-pink-600'
    }
  ];

  return (
    <div className="p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Your AI Job Assistance Team</h1>
        
        {/* Job Assistant Agents */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Job Assistant Agents</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {agentCards.slice(0, 3).map((agent) => (
              <div key={agent.id} className="cursor-pointer group relative" onClick={agent.status === 'active' ? agent.onClick : undefined}>
                <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 ${
                  agent.status === 'active' 
                    ? 'border-2 border-blue-300 dark:border-blue-600 hover:scale-105' 
                    : 'border border-gray-200 dark:border-gray-700 opacity-60'
                }`}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${agent.gradient} rounded-xl flex items-center justify-center mb-4 relative ${
                    agent.status === 'active' ? '' : 'bg-gray-400'
                  }`}>
                    <i className={`${agent.icon} text-white text-2xl`}></i>
                    {agent.status === 'locked' && (
                      <i className="fas fa-lock absolute -top-2 -right-2 text-gray-500 bg-white dark:bg-gray-800 rounded-full p-1 text-xs"></i>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{agent.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{agent.description}</p>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    agent.status === 'active' 
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                      : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400'
                  }`}>
                    {agent.status === 'active' ? 'Available' : '🔒 Locked'}
                  </div>
                  
                  {agent.status === 'active' && (
                    <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                      <i className="fas fa-arrow-right"></i>
                      <span>Start</span>
                    </button>
                  )}
                </div>
                
                {agent.status === 'locked' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-xl">
                    <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm">
                      🔒 Complete Resume Builder to Unlock
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Expert App Block */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">Get personalized career guidance and industry insights from AI experts</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-8">
                <div>
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <i className="fas fa-graduation-cap text-white text-4xl"></i>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-2xl font-semibold">Expert App</h3>
                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 rounded-full text-sm font-medium">
                      Available
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                    Get AI-driven insights from industry experts to improve your job readiness and career planning.
                  </p>
                  <button 
                    onClick={agentCards[3].onClick}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-8 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-arrow-right"></i>
                    <span>Start Expert App</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-xl font-semibold mb-6">Services we are providing</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {serviceCards.map((service, index) => (
              <div key={index} className="cursor-pointer group relative">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 opacity-60 filter blur-sm">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 relative bg-gray-400`}>
                    <i className={`${service.icon} text-white text-2xl`}></i>
                    <i className="fas fa-lock absolute -top-2 -right-2 text-gray-500 bg-white dark:bg-gray-800 rounded-full p-1 text-xs"></i>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{service.description}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-xl">
                  <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm">
                    🔒 Complete Resume Builder to Unlock
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
