import { useState } from 'react';
import { useChat } from '../hooks/useChat';
import { mockJobs } from '../lib/mockData';
import { JobFilters } from '../lib/types';
import { LoadingOverlay } from '../components/LoadingOverlay';

interface JobMatchingPageProps {
  onNavigate: (page: string) => void;
}

export const JobMatchingPage = ({ onNavigate }: JobMatchingPageProps) => {
  const { messages, addMessage } = useChat();
  const [currentView, setCurrentView] = useState<'initial' | 'filters' | 'results'>('initial');
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingConfig, setLoadingConfig] = useState({ title: '', message: '' });
  const [currentFilterStep, setCurrentFilterStep] = useState(1);
  const [jobFilters, setJobFilters] = useState<JobFilters>({});
  const [appliedJob, setAppliedJob] = useState<string | null>(null);

  const handleStartFilters = () => {
    setCurrentView('filters');
    addMessage('Great! Answer these questions to find better matches for you.');
  };

  const handleFilterSelection = (key: keyof JobFilters, value: string) => {
    setJobFilters(prev => ({ ...prev, [key]: value }));
    addMessage(`${key}: ${value}`, true);
  };

  const handleNextStep = () => {
    if (currentFilterStep < 6) {
      setCurrentFilterStep(currentFilterStep + 1);
    } else {
      // Complete filters
      setIsLoading(true);
      setLoadingConfig({
        title: 'Matching jobs...',
        message: 'Finding the best opportunities for you'
      });
      
      setTimeout(() => {
        setIsLoading(false);
        setCurrentView('results');
        addMessage('✅ These are the best suitable jobs based on your responses.');
      }, 2000);
    }
  };

  const handlePrevStep = () => {
    if (currentFilterStep > 1) {
      setCurrentFilterStep(currentFilterStep - 1);
    }
  };

  const handleQuickApply = (jobTitle: string) => {
    setAppliedJob(jobTitle);
    addMessage(`✅ You applied for ${jobTitle}.`);
    
    setTimeout(() => {
      addMessage(
        'Want to do a quick mock interview for this role?',
        false
      );
      // Add follow-up button in chat
      setTimeout(() => {
        const followUpDiv = document.createElement('div');
        followUpDiv.className = 'bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4';
        followUpDiv.innerHTML = `
          <button onclick="window.goToMockInterview?.()" class="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors">
            Try Mock Interview
          </button>
        `;
        
        // Add to last message container
        const chatContainer = document.querySelector('.chat-height');
        if (chatContainer) {
          chatContainer.appendChild(followUpDiv);
        }
      }, 500);
    }, 1000);
  };

  // Expose function globally for the button
  (window as any).goToMockInterview = () => {
    setIsLoading(true);
    setLoadingConfig({
      title: 'Setting up your mock interview...',
      message: 'Preparing questions for your role'
    });
    
    setTimeout(() => {
      setIsLoading(false);
      onNavigate('mockInterview');
    }, 2000);
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    
    addMessage(chatInput, true);
    setChatInput('');
    
    setTimeout(() => {
      addMessage("I understand. Let me help you find the perfect job opportunities!");
    }, 1000);
  };

  const renderFilterStep = () => {
    const steps = [
      {
        title: "What type of job are you looking for?",
        options: [
          { value: "full-time", label: "Full-time", desc: "Permanent employment" },
          { value: "part-time", label: "Part-time", desc: "Flexible hours" },
          { value: "contract", label: "Contract", desc: "Project-based work" },
          { value: "internship", label: "Internship", desc: "Learning opportunity" }
        ],
        key: 'jobType' as keyof JobFilters
      },
      {
        title: "What's your experience level?",
        options: [
          { value: "entry", label: "Entry Level (0-1 years)", desc: "Fresh graduate" },
          { value: "junior", label: "Junior (1-3 years)", desc: "Some experience" },
          { value: "mid", label: "Mid-level (3-5 years)", desc: "Solid experience" },
          { value: "senior", label: "Senior (5+ years)", desc: "Leadership experience" }
        ],
        key: 'experience' as keyof JobFilters
      },
      {
        title: "What's your preferred work setup?",
        options: [
          { value: "remote", label: "Remote", desc: "Work from anywhere" },
          { value: "onsite", label: "On-site", desc: "Office-based" },
          { value: "hybrid", label: "Hybrid", desc: "Mix of both" }
        ],
        key: 'workSetup' as keyof JobFilters
      },
      {
        title: "Preferred work location?",
        options: [
          { value: "bangalore", label: "Bangalore", desc: "" },
          { value: "mumbai", label: "Mumbai", desc: "" },
          { value: "delhi", label: "Delhi", desc: "" },
          { value: "hyderabad", label: "Hyderabad", desc: "" },
          { value: "anywhere", label: "Anywhere in India", desc: "" }
        ],
        key: 'location' as keyof JobFilters
      },
      {
        title: "When can you start?",
        options: [
          { value: "immediately", label: "Immediately", desc: "Available right away" },
          { value: "2weeks", label: "Within 2 weeks", desc: "Need some time" },
          { value: "1month", label: "Within 1 month", desc: "Standard notice" },
          { value: "flexible", label: "Flexible", desc: "Depends on opportunity" }
        ],
        key: 'availability' as keyof JobFilters
      },
      {
        title: "Expected salary range?",
        options: [
          { value: "3-5", label: "₹3-5 LPA", desc: "Entry level" },
          { value: "5-8", label: "₹5-8 LPA", desc: "Mid-range" },
          { value: "8-12", label: "₹8-12 LPA", desc: "Experienced" },
          { value: "12+", label: "₹12+ LPA", desc: "Senior level" }
        ],
        key: 'salary' as keyof JobFilters
      }
    ];

    const currentStep = steps[currentFilterStep - 1];
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Find Your Perfect Job</h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Step {currentFilterStep} of 6
          </div>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentFilterStep / 6) * 100}%` }}
          />
        </div>

        <h4 className="text-lg font-medium mb-4">{currentStep.title}</h4>
        
        <div className={`grid gap-3 ${currentStep.options.length === 4 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {currentStep.options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                handleFilterSelection(currentStep.key, option.value);
                setTimeout(handleNextStep, 500);
              }}
              className="p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-left"
            >
              <div className="font-medium">{option.label}</div>
              {option.desc && (
                <div className="text-sm text-gray-600 dark:text-gray-400">{option.desc}</div>
              )}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrevStep}
            disabled={currentFilterStep === 1}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          <button
            onClick={handleNextStep}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {currentFilterStep === 6 ? 'Find Jobs' : 'Next →'}
          </button>
        </div>
      </div>
    );
  };

  const renderJobResults = () => {
    return (
      <div>
        <h3 className="text-xl font-semibold mb-6">
          {currentView === 'results' ? 'Personalized Job Matches' : 'Recommended Jobs for You'}
        </h3>
        
        <div className="space-y-4">
          {mockJobs.map((job) => (
            <div key={job.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-semibold">{job.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{job.company}</p>
                  <p className="text-sm text-gray-500">{job.location} • Posted {job.posted}</p>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                    job.match >= 90 ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400' :
                    job.match >= 80 ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400' :
                    'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                  }`}>
                    {job.match}% Match
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{job.salary}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4">{job.description}</p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleQuickApply(job.title)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Quick Apply
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPreviewContent = () => {
    switch (currentView) {
      case 'filters':
        return renderFilterStep();
      case 'results':
        return renderJobResults();
      default:
        return renderJobResults();
    }
  };

  return (
    <>
      <div className="flex h-screen pt-16">
        {/* Chat Panel */}
        <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold">Job Matching Agent</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Find your perfect job match</p>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin space-y-4 chat-height">
            {/* Initial messages */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <p className="text-sm">Based on your enhanced resume, we've found a few jobs that match your profile.</p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <p className="text-sm mb-3">Would you like to check other jobs using new filters?</p>
              <button 
                onClick={handleStartFilters}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <i className="fas fa-filter"></i>
                <span>Use Filters</span>
              </button>
            </div>

            {/* Chat Messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`rounded-lg p-3 ${
                  message.isUser
                    ? 'bg-gray-100 dark:bg-gray-700 ml-8'
                    : 'bg-green-50 dark:bg-green-900/20'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        
        {/* Preview Panel */}
        <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-6 overflow-y-auto scrollbar-thin">
          {renderPreviewContent()}
        </div>
      </div>

      <LoadingOverlay 
        isVisible={isLoading}
        title={loadingConfig.title}
        message={loadingConfig.message}
        onComplete={() => setIsLoading(false)}
      />
    </>
  );
};
