import { useState } from 'react';
import { useChat } from '../hooks/useChat';
import { mockInterviewQuestions } from '../lib/mockData';
import { LoadingOverlay } from '../components/LoadingOverlay';

interface MockInterviewPageProps {
  onNavigate: (page: string) => void;
}

export const MockInterviewPage = ({ onNavigate }: MockInterviewPageProps) => {
  const { messages, addMessage } = useChat();
  const [currentView, setCurrentView] = useState<'setup' | 'quickQuestions' | 'loading' | 'interview' | 'feedback' | 'completion'>('setup');
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingConfig, setLoadingConfig] = useState({ title: '', message: '' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [appliedRole, setAppliedRole] = useState('Python Developer');
  const [quickAnswers, setQuickAnswers] = useState({
    targetRole: '',
    experience: '',
    domain: ''
  });
  const [progressStage, setProgressStage] = useState(0);

  const handleStartPrep = () => {
    setCurrentView('quickQuestions');
    addMessage('Great! Let me get some details to personalize your interview.');
  };

  const handleSubmitQuestions = () => {
    setCurrentView('loading');
    setIsLoading(true);
    setProgressStage(0);
    setLoadingConfig({
      title: 'Preparing Your Interview',
      message: 'Analyzing your resume and responses to tailor your interview'
    });
    
    // Simulate loading stages
    setTimeout(() => setProgressStage(1), 1000);
    setTimeout(() => setProgressStage(2), 2000);
    setTimeout(() => {
      setIsLoading(false);
      setCurrentView('interview');
      addMessage('Interview setup complete! Ready to begin.');
    }, 3000);
  };

  const handleStartHandsFree = () => {
    setIsRecording(true);
    
    // Simulate live transcript
    setTimeout(() => {
      const mockTranscript = "Myself Pavan. I completed my engineering in ECE. I've worked on a few Arduino-based projects and have experience with data analysis through my internship at Airports Authority of India. I'm passionate about technology and always eager to learn new things.";
      
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < mockTranscript.length) {
          setTranscript(mockTranscript.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
          // Show AI response after transcript is complete
          setTimeout(() => {
            addMessage("That's great! Can you tell me more about your ECE background and how it relates to Python development?");
          }, 2000);
        }
      }, 50);
    }, 1000);
  };

  const handleEndInterview = () => {
    setCurrentView('feedback');
    addMessage('Interview completed! Generating your feedback...');
  };

  const handleShowCompletion = () => {
    setCurrentView('completion');
  };

  const handleReturnHome = () => {
    onNavigate('home');
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    
    addMessage(chatInput, true);
    setChatInput('');
    
    setTimeout(() => {
      addMessage("I understand. I'm here to help you practice and improve your interview skills!");
    }, 1000);
  };

  const renderPreviewContent = () => {
    switch (currentView) {
      case 'setup':
        return (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold mb-4">Mock Interview Setup</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              In your last Job Match session, you applied for the role:{' '}
              <span className="font-semibold text-blue-600">Python Developer</span>
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Do you want to prepare for a mock interview tailored to this role?
            </p>
            
            <div className="flex gap-4 justify-center">
              <button 
                onClick={handleStartPrep}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Yes, Let's Start
              </button>
              <button className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                Choose Different Role
              </button>
            </div>
          </div>
        );

      case 'quickQuestions':
        return (
          <div className="max-w-md mx-auto py-12">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h4 className="text-lg font-semibold mb-4 text-center">Quick Questions</h4>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-center text-sm">
                Help us tailor your interview experience
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Target Role</label>
                  <input 
                    type="text" 
                    defaultValue="Python Developer"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Years of Experience</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                    <option>0-1 years (Entry Level)</option>
                    <option>1-3 years (Junior)</option>
                    <option>3-5 years (Mid-level)</option>
                    <option>5+ years (Senior)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Domain</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                    <option>Web Development</option>
                    <option>Data Science</option>
                    <option>Machine Learning</option>
                    <option>Backend Development</option>
                    <option>Full Stack Development</option>
                  </select>
                </div>
                
                <button 
                  onClick={handleSubmitQuestions}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Submit Answers
                </button>
              </div>
            </div>
          </div>
        );

      case 'loading':
        const stages = ['Resume Analysis', 'Question Generation', 'Interview Preview'];
        return (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <i className="fas fa-cog text-white text-3xl animate-spin"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Preparing Your Interview</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Analyzing your resume and responses to tailor your interview</p>
            
            {/* Progress Stages */}
            <div className="flex justify-center space-x-4 mb-6">
              {stages.map((stage, index) => (
                <div key={index} className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm ${
                  index <= progressStage 
                    ? 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {index < progressStage ? (
                    <i className="fas fa-check text-green-600"></i>
                  ) : index === progressStage ? (
                    <i className="fas fa-spinner animate-spin"></i>
                  ) : (
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  )}
                  <span>{stage}</span>
                </div>
              ))}
            </div>
            
            <div className="w-64 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mx-auto">
              <div className="bg-purple-600 h-2 rounded-full transition-all duration-300" style={{ width: `${((progressStage + 1) / 3) * 100}%` }}></div>
            </div>
          </div>
        );

      case 'interview':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user-tie text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold">AI Interviewer</h3>
                <p className="text-gray-600 dark:text-gray-400">Python Developer Interview</p>
              </div>

              <div className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                  <h4 className="font-semibold mb-2">Current Question:</h4>
                  <p className="text-lg">{mockInterviewQuestions[currentQuestion]?.question || "Tell me about yourself and your background in programming."}</p>
                </div>

                {!isRecording ? (
                  <div className="text-center">
                    <button 
                      onClick={handleStartHandsFree}
                      className="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 transition-colors font-medium text-lg"
                    >
                      🎤 Start Hands-Free Mode
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                      <h4 className="font-semibold mb-4 flex items-center">
                        <i className="fas fa-microphone text-red-500 mr-2 animate-pulse"></i>
                        Live Transcript:
                      </h4>
                      <div className="text-gray-700 dark:text-gray-300 leading-relaxed min-h-[4rem]">
                        {transcript && (
                          <p className="typing-animation">{transcript}</p>
                        )}
                      </div>
                    </div>

                    <div className="text-center">
                      <button 
                        onClick={handleEndInterview}
                        className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors font-medium"
                      >
                        End Interview
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );

      case 'feedback':
        return (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Interview Feedback</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-purple-600 mb-2">76/100</div>
                  <p className="text-gray-600 dark:text-gray-400">Overall Score</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Python Developer • {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h4 className="text-lg font-semibold mb-4">Question Analysis</h4>
              
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h5 className="font-medium mb-2">Question: "Tell me about yourself"</h5>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded p-3 mb-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Your Answer: "Myself Pavan. I completed my engineering in ECE. I've worked on Arduino projects and data analysis..."
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded p-3 mb-4">
                    <h6 className="font-medium text-green-800 dark:text-green-400 mb-2">Suggested Better Answer:</h6>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      "I'm Pavan Nalla, an Electronics and Communication Engineering graduate with a passion for technology and problem-solving. 
                      During my internship at Airports Authority of India, I gained hands-on experience with technical systems and data analysis. 
                      I've developed skills in Python, data analysis, and project management through my leadership roles. 
                      I'm particularly interested in leveraging my technical background and analytical skills in a Python development role."
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-500">6/10</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Communication</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">7/10</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Technical</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-500">5/10</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Clarity</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={handleShowCompletion}
                className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Continue to Summary
              </button>
            </div>
          </div>
        );

      case 'completion':
        return (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-trophy text-white text-3xl"></i>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">🎉 You're all set for your Python Developer job!</h3>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded">
                    <span className="text-green-800 dark:text-green-400">✅ Enhanced Resume</span>
                    <i className="fas fa-check text-green-600"></i>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded">
                    <span className="text-green-800 dark:text-green-400">✅ Applied for Job</span>
                    <i className="fas fa-check text-green-600"></i>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded">
                    <span className="text-green-800 dark:text-green-400">✅ Mock Interview Completed</span>
                    <i className="fas fa-check text-green-600"></i>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleReturnHome}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2 mx-auto"
              >
                <i className="fas fa-home"></i>
                <span>Return to Home</span>
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-microphone text-white text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Mock Interview Agent</h3>
            <p className="text-gray-600 dark:text-gray-400">Choose an option from the chat to begin your interview preparation.</p>
          </div>
        );
    }
  };

  return (
    <>
      <div className="flex h-screen pt-16">
        {/* Chat Panel */}
        <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold">Mock Interview Agent</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Practice with AI-powered interviews</p>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin space-y-4">
            {/* Initial message */}
            {currentView === 'interview' && (
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <p className="text-sm">I'll now minimize for full screen view. I'm here if you need help!</p>
              </div>
            )}
            
            {/* Chat Messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`rounded-lg p-3 ${
                  message.isUser
                    ? 'bg-gray-100 dark:bg-gray-700 ml-8'
                    : 'bg-purple-50 dark:bg-purple-900/20'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            ))}
          </div>
          
          {currentView !== 'interview' && (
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
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          )}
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
