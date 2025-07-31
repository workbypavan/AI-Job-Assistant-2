import { useState } from 'react';
import { useChat } from '../hooks/useChat';
import { mockUserData } from '../lib/mockData';
import { LoadingOverlay } from '../components/LoadingOverlay';

interface ResumeBuilderPageProps {
  onNavigate: (page: string) => void;
}

export const ResumeBuilderPage = ({ onNavigate }: ResumeBuilderPageProps) => {
  const { messages, addMessage } = useChat();
  const [currentView, setCurrentView] = useState<'default' | 'upload' | 'manual' | 'jd' | 'analyzing' | 'extracted' | 'enhanced'>('default');
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingConfig, setLoadingConfig] = useState({ title: '', message: '' });
  const [isChatMinimized, setIsChatMinimized] = useState(false);

  const handleOptionSelect = (option: 'scratch' | 'upload' | 'jd') => {
    addMessage(`Selected: ${option === 'scratch' ? 'Start from Scratch' : option === 'upload' ? 'Upload and Enhance' : 'JD-based Resume'}`, true);
    
    let responseText = '';
    if (option === 'upload') {
      responseText = "Great! Please upload your resume file and I'll help you enhance it.";
      setCurrentView('upload');
    } else if (option === 'scratch') {
      responseText = "Perfect! Let's build your resume from scratch. I'll guide you through each section.";
      setCurrentView('manual');
    } else if (option === 'jd') {
      responseText = "Excellent! Upload your resume and paste the job description to create a tailored version.";
      setCurrentView('jd');
    }
    
    setTimeout(() => addMessage(responseText), 500);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setCurrentView('analyzing');
      setIsLoading(true);
      setLoadingConfig({
        title: 'Analyzing your resume...',
        message: 'Please wait while we extract and process your information.'
      });
      
      setTimeout(() => {
        setIsLoading(false);
        setCurrentView('extracted');
        addMessage('✅ Resume uploaded and parsed successfully! Review the extracted data and make any edits needed.');
      }, 3000);
    }
  };

  const handleEnhance = () => {
    setIsLoading(true);
    setLoadingConfig({
      title: 'Enhancing your resume...',
      message: 'Applying AI improvements and optimizations'
    });
    
    setTimeout(() => {
      setIsLoading(false);
      setCurrentView('enhanced');
      addMessage('🎉 Your resume has been enhanced! Check out the before and after comparison.');
    }, 3000);
  };

  const handleSeeJobMatches = () => {
    setIsLoading(true);
    setLoadingConfig({
      title: 'Finding job matches...',
      message: 'Analyzing your profile for perfect opportunities'
    });
    
    setTimeout(() => {
      setIsLoading(false);
      onNavigate('jobMatching');
    }, 2000);
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    
    addMessage(chatInput, true);
    setChatInput('');
    
    setTimeout(() => {
      if (chatInput.toLowerCase().includes("don't have") || chatInput.toLowerCase().includes("no resume")) {
        addMessage("No problem! Let's start filling out your details manually.");
        handleOptionSelect('scratch');
      } else if (chatInput.toLowerCase().includes("have a resume") || chatInput.toLowerCase().includes("upload")) {
        addMessage("Great! Please upload your resume file below.");
        handleOptionSelect('upload');
      } else {
        addMessage("I understand. Please select one of the options above to get started with your resume.");
      }
    }, 1000);
  };

  const renderPreviewContent = () => {
    switch (currentView) {
      case 'upload':
        return (
          <div className="text-center py-12">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 hover:border-blue-500 transition-colors">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-cloud-upload-alt text-blue-600 dark:text-blue-400 text-2xl"></i>
              </div>
              <h4 className="text-lg font-medium mb-2">Upload Your Resume</h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Drag and drop your resume file here or click to browse</p>
              <input 
                type="file" 
                id="resumeUpload" 
                className="hidden" 
                accept=".pdf,.doc,.docx" 
                onChange={handleFileUpload}
              />
              <button 
                onClick={() => document.getElementById('resumeUpload')?.click()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Choose File
              </button>
            </div>
          </div>
        );

      case 'analyzing':
        return (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <i className="fas fa-cog text-white text-3xl animate-spin"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Analyzing your resume...</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Please wait while we extract and process your information.</p>
            <div className="w-64 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mx-auto">
              <div className="bg-blue-600 h-2 rounded-full transition-all duration-300 animate-pulse" style={{ width: '75%' }}></div>
            </div>
          </div>
        );

      case 'extracted':
        return (
          <div>
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold">Review Extracted Data</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">These details were extracted from your resume. You can edit if needed.</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Extracted Data Form */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-6">
                <h4 className="text-lg font-semibold border-b border-gray-200 dark:border-gray-700 pb-2">Personal Details</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <input 
                      type="text" 
                      defaultValue={mockUserData.name}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input 
                      type="email" 
                      defaultValue={mockUserData.email}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input 
                      type="tel" 
                      defaultValue={mockUserData.phone}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">LinkedIn</label>
                    <input 
                      type="url" 
                      defaultValue={mockUserData.linkedin}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                </div>
                
                <div>
                  <h5 className="font-medium mb-2 border-b border-gray-200 dark:border-gray-700 pb-1">Education</h5>
                  <div className="space-y-3">
                    {mockUserData.education.map((edu, index) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded p-3">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="font-medium">{edu.degree}</span>
                            <p className="text-gray-600 dark:text-gray-400">{edu.institute}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-gray-600 dark:text-gray-400">{edu.year}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="text-blue-600 dark:text-blue-400 text-sm mt-2 flex items-center">
                    <i className="fas fa-plus mr-1"></i>Add Education
                  </button>
                </div>
                
                <div>
                  <h5 className="font-medium mb-2 border-b border-gray-200 dark:border-gray-700 pb-1">Experience</h5>
                  <div className="space-y-3">
                    {mockUserData.experience.slice(0, 2).map((exp, index) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded p-3">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="font-medium">{exp.title}</span>
                            <p className="text-gray-600 dark:text-gray-400">{exp.company}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-gray-600 dark:text-gray-400">{exp.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="text-blue-600 dark:text-blue-400 text-sm mt-2 flex items-center">
                    <i className="fas fa-plus mr-1"></i>Add Experience
                  </button>
                </div>
                
                <button 
                  onClick={handleEnhance}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <i className="fas fa-magic mr-2"></i>Enhance Resume
                </button>
              </div>
              
              {/* Right: A4 Preview */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                <h4 className="text-lg font-semibold mb-4 text-center">{mockUserData.name}</h4>
                <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-lg a4-preview">
                  <div className="text-center border-b border-gray-200 pb-3 mb-4">
                    <h1 className="text-xl font-bold text-gray-900">{mockUserData.name}</h1>
                    <p className="text-gray-600 text-sm">{mockUserData.email}</p>
                    <p className="text-gray-600 text-sm">{mockUserData.phone} | {mockUserData.linkedin}</p>
                  </div>
                  
                  <div className="space-y-3 text-xs">
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-1 mb-2">PROFESSIONAL SUMMARY</h2>
                      <p className="text-gray-700 leading-relaxed">{mockUserData.summary.substring(0, 200)}...</p>
                    </div>
                    
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-1 mb-2">PROFESSIONAL EXPERIENCE</h2>
                      <div className="space-y-2">
                        <div>
                          <p className="font-medium text-gray-900">Technical Intern</p>
                          <p className="text-gray-600">Airports Authority of India • May - June 2024</p>
                          <p className="text-gray-700 text-xs">Gained operational exposure to airport systems...</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-1 mb-2">EDUCATION</h2>
                      <div>
                        <p className="font-medium text-gray-900">B.Tech in Electronics & Communication Engineering</p>
                        <p className="text-gray-600">Gandhi Institute of Technology & Management - Visakhapatnam • 2021-2025</p>
                      </div>
                    </div>
                    
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-1 mb-2">CORE COMPETENCIES</h2>
                      <div className="grid grid-cols-3 gap-1 text-xs">
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">Data Analysis</span>
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">Digital Marketing</span>
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">Python</span>
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">MS Excel</span>
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">Google Sheets</span>
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded">PowerPoint</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'enhanced':
        return (
          <div>
            <h3 className="text-xl font-semibold mb-6 text-center">Resume Enhancement Complete!</h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Before */}
              <div>
                <h4 className="text-lg font-medium mb-4 text-center">Before</h4>
                <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-lg a4-preview">
                  <div className="text-center border-b border-gray-200 pb-4 mb-4">
                    <h1 className="text-xl font-bold text-gray-900">{mockUserData.name}</h1>
                    <p className="text-gray-600 text-sm">{mockUserData.email} | {mockUserData.phone}</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h2 className="text-base font-semibold text-gray-900 mb-1">Experience</h2>
                      <p className="text-gray-700">Technical Intern at Airports Authority of India</p>
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-gray-900 mb-1">Education</h2>
                      <p className="text-gray-700">B.Tech in ECE from GITAM</p>
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-gray-900 mb-1">Skills</h2>
                      <p className="text-gray-700">Data Analysis, Python, Excel</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* After */}
              <div>
                <h4 className="text-lg font-medium mb-4 text-center">After</h4>
                <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-lg a4-preview">
                  <div className="text-center border-b-2 border-blue-600 pb-4 mb-4">
                    <h1 className="text-2xl font-bold text-gray-900">{mockUserData.name}</h1>
                    <p className="text-blue-600 font-medium">Electronics & Communication Engineering Graduate</p>
                    <div className="flex justify-center space-x-4 text-sm text-gray-600 mt-2">
                      <span>📧 {mockUserData.email}</span>
                      <span>📱 {mockUserData.phone}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-sm">
                    <div>
                      <h2 className="text-base font-semibold text-blue-600 border-l-4 border-blue-600 pl-2 mb-2">PROFESSIONAL SUMMARY</h2>
                      <p className="text-gray-700 leading-relaxed">
                        Results-driven Electronics & Communication Engineering graduate with hands-on experience in airport systems and technical operations. 
                        Proven track record in data analysis, process optimization, and cross-functional collaboration through leadership roles.
                      </p>
                    </div>
                    
                    <div>
                      <h2 className="text-base font-semibold text-blue-600 border-l-4 border-blue-600 pl-2 mb-2">CORE COMPETENCIES</h2>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div>
                          <p className="font-medium text-gray-800">Technical:</p>
                          <p className="text-gray-700">Python, SQL, Data Analysis</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">Business:</p>
                          <p className="text-gray-700">Excel, PowerPoint, Leadership</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4 mt-8">
              <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                <i className="fas fa-download mr-2"></i>Download Resume
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                <i className="fas fa-share mr-2"></i>Share
              </button>
              <button 
                onClick={handleSeeJobMatches}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                <i className="fas fa-arrow-right mr-2"></i>See Job Matches
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-file-alt text-white text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Choose an option to get started</h3>
            <p className="text-gray-600 dark:text-gray-400">Select one of the resume building options from the chat panel to begin.</p>
          </div>
        );
    }
  };

  return (
    <>
      <div className="flex h-screen pt-16">
        {/* Chat Panel */}
        <div className={`${isChatMinimized ? 'w-16' : 'w-1/3'} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-all duration-300`}>
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            {!isChatMinimized && (
              <div>
                <h2 className="text-xl font-semibold">Resume Builder</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Let's build your perfect resume</p>
              </div>
            )}
            <button
              onClick={() => setIsChatMinimized(!isChatMinimized)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              title={isChatMinimized ? 'Expand chat' : 'Minimize chat'}
            >
              <i className={`fas ${isChatMinimized ? 'fa-expand' : 'fa-compress'}`}></i>
            </button>
          </div>
          
          {!isChatMinimized && (
            <>
              <div className="flex-1 p-4 overflow-y-auto scrollbar-thin space-y-4">
                {/* Welcome Message */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <p className="text-sm">Welcome! I'm here to help you build an amazing resume. Choose one of the options below to get started:</p>
                </div>
                
                {/* Options */}
                <div className="space-y-2">
                  <button 
                    onClick={() => handleOptionSelect('scratch')}
                    className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mt-1">
                      <i className="fas fa-edit text-blue-600 dark:text-blue-400 text-sm"></i>
                    </div>
                    <div>
                      <div className="font-medium">1. Start from Scratch</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Build your resume step by step</div>
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => handleOptionSelect('upload')}
                    className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mt-1">
                      <i className="fas fa-upload text-green-600 dark:text-green-400 text-sm"></i>
                    </div>
                    <div>
                      <div className="font-medium">2. Upload and Enhance Existing Resume</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Improve your current resume</div>
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => handleOptionSelect('jd')}
                    className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-start space-x-3"
                  >
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mt-1">
                      <i className="fas fa-bullseye text-purple-600 dark:text-purple-400 text-sm"></i>
                    </div>
                    <div>
                      <div className="font-medium">3. JD-based Resume Builder</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Tailor your resume for a specific job</div>
                    </div>
                  </button>
                </div>

                {/* Chat Messages */}
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`rounded-lg p-3 ${
                      message.isUser
                        ? 'bg-gray-100 dark:bg-gray-700 ml-8'
                        : 'bg-blue-50 dark:bg-blue-900/20'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                ))}
              </div>
              
              {/* Chat Input */}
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
            </>
          )}
          
          {isChatMinimized && (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <i className="fas fa-comments text-blue-600 dark:text-blue-400 text-xl"></i>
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
