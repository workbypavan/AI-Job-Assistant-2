import { useState } from 'react';
import { useChat } from '../hooks/useChat';
import { useLocation } from 'wouter';

export const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const { messages, addMessage } = useChat();
  const [input, setInput] = useState('');
  const [, setLocation] = useLocation();

  const handleSend = () => {
    if (!input.trim()) return;
    
    addMessage(input, true);
    const userInput = input.toLowerCase();
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      if (userInput.includes("don't have") && userInput.includes('resume') || 
          userInput.includes('no resume') || 
          userInput.includes('create resume') ||
          userInput.includes('start from scratch')) {
        addMessage("I'll redirect you to the Resume Builder to start creating your resume from scratch!");
        setTimeout(() => {
          setLocation('/resume-builder?option=scratch');
          setIsOpen(false);
        }, 1500);
      } else if (userInput.includes('have a resume') || 
                 userInput.includes('update my resume') ||
                 userInput.includes('enhance my resume') ||
                 userInput.includes('improve resume')) {
        addMessage("I'll redirect you to the Resume Builder to upload and enhance your existing resume!");
        setTimeout(() => {
          setLocation('/resume-builder?option=upload');
          setIsOpen(false);
        }, 1500);
      } else if (userInput.includes('job description') ||
                 userInput.includes('update resume with jd') ||
                 userInput.includes('tailor resume')) {
        addMessage("I'll redirect you to the Resume Builder to create a JD-based resume!");
        setTimeout(() => {
          setLocation('/resume-builder?option=jd');
          setIsOpen(false);
        }, 1500);
      } else if (userInput.includes('resume') || userInput.includes('cv')) {
        addMessage("I'll redirect you to our Resume Builder where you can create, upload, or enhance your resume!");
        setTimeout(() => {
          setLocation('/resume-builder');
          setIsOpen(false);
        }, 1500);
      } else if (userInput.includes('job') || userInput.includes('career')) {
        addMessage("Looking for jobs? Our Job Matching Agent can help you find perfect opportunities!");
      } else if (userInput.includes('interview') || userInput.includes('practice')) {
        addMessage("Great! Our Mock Interview Agent can help you practice and improve your interview skills.");
      } else {
        addMessage("I can help you with resume building, job matching, and interview preparation. What would you like to work on?");
      }
    }, 1000);
  };

  return (
    <>
      {/* Chat Bubble */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 flex items-center justify-center"
        >
          <i className="fas fa-comments text-xl"></i>
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 max-h-[calc(100vh-120px)] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-30 flex flex-col">
          <div className="bg-blue-600 text-white p-4 rounded-t-xl flex-shrink-0">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">AI Assistant</h3>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:text-gray-200 transition-colors"
                  title={isMinimized ? 'Maximize' : 'Minimize'}
                >
                  <i className={`fas ${isMinimized ? 'fa-window-maximize' : 'fa-window-minimize'}`}></i>
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors"
                  title="Close"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>
          
          {!isMinimized && (
            <>
              <div className="flex-1 p-4 overflow-y-auto space-y-3 min-h-0">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                  <p className="text-sm">Hi! How can I help you today? I can assist with resumes, job matching, and interview preparation.</p>
                </div>
                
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
              
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about resumes, jobs, or interviews..."
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={handleSend}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <i className="fas fa-paper-plane text-sm"></i>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
