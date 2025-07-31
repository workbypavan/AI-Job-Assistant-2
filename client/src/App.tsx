import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ChatBubble } from './components/ChatBubble';
import { HomePage } from './pages/HomePage';
import { ChoicePage } from './pages/ChoicePage';
import { AcademyPage } from './pages/AcademyPage';
import { ResumeBuilderPage } from './pages/ResumeBuilderPage';
import { JobMatchingPage } from './pages/JobMatchingPage';
import { MockInterviewPage } from './pages/MockInterviewPage';

type PageType = 'home' | 'choice' | 'academy' | 'resumeBuilder' | 'jobMatching' | 'mockInterview';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'choice':
        return <ChoicePage onNavigate={handleNavigate} userName="pavan" />;
      case 'academy':
        return <AcademyPage onNavigate={handleNavigate} />;
      case 'resumeBuilder':
        return <ResumeBuilderPage onNavigate={handleNavigate} />;
      case 'jobMatching':
        return <JobMatchingPage onNavigate={handleNavigate} />;
      case 'mockInterview':
        return <MockInterviewPage onNavigate={handleNavigate} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="pt-16">
        {renderCurrentPage()}
      </main>

      <ChatBubble />
    </div>
  );
}

export default App;
