import { useState, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { mockUserData } from '../lib/mockData';
import { LoadingOverlay } from '../components/LoadingOverlay';

interface ResumeBuilderPageProps {
  onNavigate: (page: string) => void;
}

export const ResumeBuilderPage = ({ onNavigate }: ResumeBuilderPageProps) => {
  const { messages, addMessage } = useChat();
  const [currentView, setCurrentView] = useState<'default' | 'upload' | 'manual' | 'jd' | 'analyzing' | 'extracted' | 'enhanced' | 'jd-options'>('default');
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingConfig, setLoadingConfig] = useState({ title: '', message: '' });
  const [isChatMinimized, setIsChatMinimized] = useState(false);
  
  // Form data for live preview - starts blank for scratch mode
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    summary: '',
    education: [
      {
        degree: '',
        institution: '',
        year: '',
        gpa: ''
      }
    ],
    experience: [
      {
        title: '',
        company: '',
        period: '',
        description: ''
      }
    ],
    skills: [] as string[],
    customSections: [] as Array<{
      title: string;
      content: Array<{ title?: string; description?: string } | string>;
    }>
  });

  const [showCustomSectionDialog, setShowCustomSectionDialog] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [showViewFullResume, setShowViewFullResume] = useState(false);

  const handleOptionSelect = (option: 'scratch' | 'upload' | 'jd') => {
    addMessage(`Selected: ${option === 'scratch' ? 'Start from Scratch' : option === 'upload' ? 'Upload and Enhance' : 'JD-based Resume'}`, true);
    
    let responseText = '';
    if (option === 'upload') {
      responseText = "Great! Please upload your resume file and I'll help you enhance it.";
      setCurrentView('upload');
    } else if (option === 'scratch') {
      responseText = "Perfect! Let's build your resume from scratch. I'll guide you through each section.";
      // Keep form data blank for scratch mode
      setCurrentView('manual');
    } else if (option === 'jd') {
      responseText = "Excellent! Choose how you want to provide the job description to create a tailored resume.";
      setCurrentView('jd-options');
    }
    
    setTimeout(() => addMessage(responseText), 500);
  };

  // Handle URL parameters for direct navigation
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const option = urlParams.get('option');
    if (option === 'scratch') {
      handleOptionSelect('scratch');
    } else if (option === 'upload') {
      handleOptionSelect('upload');
    } else if (option === 'jd') {
      handleOptionSelect('jd');
    }
  }, []);

  const loadUserData = () => {
    // Load the real user data from the attached file
    setFormData({
      name: 'Pavan Nalla',
      email: 'npavanvskp@gmail.com',
      phone: '+91 9515223564',
      linkedin: 'www.linkedin.com/in/nallapavan',
      summary: 'An Electronics and Communication Engineering graduate actively seeking opportunities across diverse domains. Equipped with internship experience and a strong foundation in technical and interpersonal skills. Demonstrated leadership and adaptability through various positions of responsibility, showcasing a proactive approach, team collaboration, and a willingness to take on new challenges beyond my core field.',
      education: [
        {
          degree: 'B.Tech in Electronics & Communication Engineering',
          institution: 'Gandhi Institute of Technology & Management - Visakhapatnam',
          year: '2021-2025',
          gpa: ''
        },
        {
          degree: 'Intermediate - MPC',
          institution: 'Tirumala Junior College',
          year: '2019-2021',
          gpa: ''
        },
        {
          degree: '10th (CBSE)',
          institution: 'DR. KKR Gowtham',
          year: '2018-2019',
          gpa: ''
        }
      ],
      experience: [
        {
          title: 'Intern',
          company: 'Airports Authority of India',
          period: 'May - June 2024',
          description: 'Gained operational exposure to airport systems by shadowing airside operations, terminal management, and CNS systems, including DVOR and ILS. Observed and documented standard aviation procedures and safety technologies such as X-ray baggage screening, CCTV surveillance, and biometric access control.'
        },
        {
          title: 'Treasurer',
          company: 'IEEE APS Society',
          period: 'Aug 2024 - April 2025',
          description: 'Managed a budget of ₹20,000+ for university-level events; improved allocation transparency and reduced operational waste by 15%. Streamlined reporting processes and ensured financial accuracy using Google Sheets and MS Excel.'
        },
        {
          title: 'Creative Arts Co Lead',
          company: 'IEEE',
          period: 'Aug 2023 to Aug 2024',
          description: 'Directed design and setup for 10+ university exhibitions, driving 40% higher student participation. Collaborated cross-functionally to coordinate visual materials for branding and communications.'
        },
        {
          title: 'Technical Core Member',
          company: 'IEEE',
          period: 'Aug 2022 to Aug 2023',
          description: 'Developed Arduino-based automation prototypes, enhancing understanding of embedded systems and electronics. Presented mini-projects and guided peers in practical troubleshooting.'
        }
      ],
      skills: [
        'Data Analysis (Excel, Google Sheets)',
        'Data Interpretation (MS Excel, Google Sheets, Data Visualization)',
        'PowerPoint',
        'SQL',
        'Report Automation',
        'Digital Marketing (Beginner)',
        'Financial Literacy',
        'Cross-functional Collaboration',
        'Analytical Thinking',
        'Written & Verbal Communication',
        'Customer-Centric Approach',
        'Time Management',
        'Presentation Skills'
      ],
      customSections: [
        {
          title: 'PROJECTS',
          content: [
            {
              title: 'Distinguishing Ripeness Factor of Fruits',
              description: 'Conducted destructive vs. non-destructive testing with ~80% accuracy in ripeness detection. Analyzed data to support agricultural quality assessment and contributed to the foundation for future sensor-based, non-destructive detection systems.'
            }
          ]
        },
        {
          title: 'POSITIONS OF RESPONSIBILITY',
          content: [
            'IEEE APS Society - Treasurer (Aug 2024 - April 2025)',
            'IEEE - Creative Arts Co Lead (Aug 2023 to Aug 2024)',
            'IEEE - Technical Core Member (Aug 2022 to Aug 2023)'
          ]
        },
        {
          title: 'COMMUNITY INVOLVEMENT',
          content: [
            'National Service Scheme (NSS) Volunteer - Led 12+ outreach initiatives focused on environmental and social responsibility. Coordinated logistics and reporting during government school visits and beach cleanups.'
          ]
        }
      ]
    });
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
        loadUserData(); // Load the real user data
        setCurrentView('extracted');
        addMessage('✅ Resume uploaded and parsed successfully! Review the extracted data and make any edits needed.');
      }, 4000);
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
    }, 4500);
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
    }, 3000);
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

  const handleFormDataChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEducationChange = (index: number, field: string, value: string) => {
    const newEducation = [...formData.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    setFormData(prev => ({ ...prev, education: newEducation }));
  };

  const handleExperienceChange = (index: number, field: string, value: string) => {
    const newExperience = [...formData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setFormData(prev => ({ ...prev, experience: newExperience }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', institution: '', year: '', gpa: '' }]
    }));
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, { title: '', company: '', period: '', description: '' }]
    }));
  };

  const addCustomSection = () => {
    if (newSectionTitle.trim()) {
      setFormData(prev => ({
        ...prev,
        customSections: [...prev.customSections, { title: newSectionTitle.toUpperCase(), content: [''] }]
      }));
      setNewSectionTitle('');
      setShowCustomSectionDialog(false);
    }
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !formData.skills.includes(skill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const downloadResume = () => {
    // Create downloadable resume content
    const resumeContent = `${formData.name.toUpperCase()}
${formData.linkedin}
email: ${formData.email}
PHONE: ${formData.phone}

${'_'.repeat(60)}

EDUCATION
${formData.education.map(edu => `${edu.institution}\t${edu.year}
${edu.degree}`).join('\n')}

${'_'.repeat(60)}

EXPERIENCE
${formData.experience.map(exp => `${exp.company.toUpperCase()}\t${exp.period}
${exp.title}
- ${exp.description}`).join('\n\n')}

${'_'.repeat(60)}

SKILLS
${formData.skills.join(', ')}`;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.name.replace(' ', '_')}_Resume.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderPreviewContent = () => {
    switch (currentView) {
      case 'default':
        return (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-file-alt text-blue-600 dark:text-blue-400 text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">Choose an option to get started</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Select one of the resume building options from the chat panel to begin.</p>
            
            {/* Show the same 3 options in preview */}
            <div className="max-w-md mx-auto space-y-3">
              <button 
                onClick={() => handleOptionSelect('scratch')}
                className="w-full flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors"
              >
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-edit text-blue-600 dark:text-blue-400"></i>
                </div>
                <div className="text-left">
                  <div className="font-medium">1. Start from Scratch</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Build your resume step by step</div>
                </div>
              </button>
              
              <button 
                onClick={() => handleOptionSelect('upload')}
                className="w-full flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors"
              >
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-upload text-green-600 dark:text-green-400"></i>
                </div>
                <div className="text-left">
                  <div className="font-medium">2. Upload and Enhance Existing Resume</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Improve your current resume</div>
                </div>
              </button>
              
              <button 
                onClick={() => handleOptionSelect('jd')}
                className="w-full flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-500 transition-colors"
              >
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-bullseye text-purple-600 dark:text-purple-400"></i>
                </div>
                <div className="text-left">
                  <div className="font-medium">3. JD-based Resume Builder</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Tailor your resume for a specific job</div>
                </div>
              </button>
            </div>
          </div>
        );

      case 'jd-options':
        return (
          <div className="max-w-2xl mx-auto py-8">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold mb-3">JD-based Resume Builder</h3>
              <p className="text-gray-600 dark:text-gray-400">Choose how you want to provide the job description</p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <h4 className="font-medium mb-4">Option 1: Paste Job Posting URL</h4>
                <input 
                  type="url" 
                  placeholder="https://example.com/job-posting"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Fetch Job Details
                </button>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <h4 className="font-medium mb-4">Option 2: Paste Job Description Directly</h4>
                <textarea 
                  placeholder="Paste the complete job description here..."
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                ></textarea>
                <button 
                  onClick={() => setCurrentView('manual')}
                  className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Build Tailored Resume
                </button>
              </div>
            </div>
          </div>
        );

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

      case 'manual':
        return (
          <div className="grid lg:grid-cols-2 gap-8 h-full">
            {/* Left: Form */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-6 overflow-y-auto">
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold">Build Your Resume</h3>
              </div>
              
              <div className="space-y-6">
                {/* Personal Details */}
                <div>
                  <h4 className="text-lg font-semibold border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">Personal Details</h4>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => handleFormDataChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => handleFormDataChange('email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <input 
                        type="text" 
                        value={formData.phone}
                        onChange={(e) => handleFormDataChange('phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">LinkedIn</label>
                      <input 
                        type="text" 
                        value={formData.linkedin}
                        onChange={(e) => handleFormDataChange('linkedin', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium mb-1">Professional Summary</label>
                    <textarea 
                      value={formData.summary}
                      onChange={(e) => handleFormDataChange('summary', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                </div>

                {/* Education */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold">Education</h4>
                    <button 
                      onClick={addEducation}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <i className="fas fa-plus mr-1"></i>Add Education
                    </button>
                  </div>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 mb-4">
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Degree</label>
                          <input 
                            type="text" 
                            value={edu.degree}
                            onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Year</label>
                          <input 
                            type="text" 
                            value={edu.year}
                            onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Institution</label>
                        <input 
                          type="text" 
                          value={edu.institution}
                          onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Experience */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold">Experience</h4>
                    <button 
                      onClick={addExperience}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <i className="fas fa-plus mr-1"></i>Add Experience
                    </button>
                  </div>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 mb-4">
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Job Title</label>
                          <input 
                            type="text" 
                            value={exp.title}
                            onChange={(e) => handleExperienceChange(index, 'title', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Company</label>
                          <input 
                            type="text" 
                            value={exp.company}
                            onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">Period</label>
                        <input 
                          type="text" 
                          value={exp.period}
                          onChange={(e) => handleExperienceChange(index, 'period', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea 
                          value={exp.description}
                          onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold">Skills</h4>
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        placeholder="Add a skill..."
                        className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addSkill((e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 text-sm rounded-full">
                        {skill}
                        <button 
                          onClick={() => setFormData(prev => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }))}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Custom Sections */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold">Custom Sections</h4>
                    <button 
                      onClick={() => setShowCustomSectionDialog(true)}
                      className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <i className="fas fa-plus mr-1"></i>Add Custom Section
                    </button>
                  </div>
                  {formData.customSections.map((section, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 mb-4">
                      <h5 className="font-medium mb-2">{section.title}</h5>
                      {section.content.map((item, itemIndex) => (
                        <textarea
                          key={itemIndex}
                          value={typeof item === 'string' ? item : `${item.title || ''}: ${item.description || ''}`}
                          onChange={(e) => {
                            const newSections = [...formData.customSections];
                            newSections[index].content[itemIndex] = e.target.value;
                            setFormData(prev => ({ ...prev, customSections: newSections }));
                          }}
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm mb-2"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Preview */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border-2 border-gray-200 dark:border-gray-700 overflow-y-auto">
              <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{formData.name}</h1>
                  <p className="text-sm text-gray-600">{formData.email}</p>
                  <p className="text-sm text-gray-600">{formData.phone}</p>
                  <p className="text-sm text-gray-600">{formData.linkedin}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">PROFESSIONAL SUMMARY</h2>
                  <p className="text-sm text-gray-700 leading-relaxed">{formData.summary}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">PROFESSIONAL EXPERIENCE</h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                        <span className="text-sm text-gray-600">{exp.period}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-700 mb-1">{exp.company}</p>
                      <p className="text-sm text-gray-600">• {exp.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">EDUCATION</h2>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                          <p className="text-sm text-gray-700">{edu.institution}</p>
                        </div>
                        <span className="text-sm text-gray-600">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">CORE COMPETENCIES</h2>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* Custom Sections in Preview */}
                {formData.customSections.map((section, index) => (
                  <div key={index} className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">{section.title}</h2>
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex} className="mb-2">
                        {typeof item === 'string' ? (
                          <p className="text-sm text-gray-700">{item}</p>
                        ) : (
                          <div>
                            {item.title && <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>}
                            {item.description && <p className="text-sm text-gray-600">• {item.description}</p>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center space-x-4 mt-6">
                <button 
                  onClick={() => setShowViewFullResume(true)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                >
                  <i className="fas fa-eye mr-2"></i>View Full Resume
                </button>
                <button 
                  onClick={downloadResume}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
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
          </div>
        );

      case 'extracted':
        return (
          <div className="grid lg:grid-cols-2 gap-8 h-full">
            {/* Left: Extracted Data Form */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-6 overflow-y-auto">
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold">Review Extracted Data</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">These details were extracted from your resume. You can edit if needed.</p>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-lg font-semibold border-b border-gray-200 dark:border-gray-700 pb-2">Personal Details</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => handleFormDataChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => handleFormDataChange('email', e.target.value)}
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
          <div className="grid lg:grid-cols-2 gap-8 h-full">
            {/* Before */}
            <div>
              <h4 className="text-lg font-medium mb-4 text-center">Before</h4>
              <div className="bg-white p-8 rounded-lg shadow-lg" style={{ fontFamily: 'Arial, sans-serif' }}>
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{formData.name}</h1>
                  <p className="text-sm text-gray-600">{formData.email}</p>
                  <p className="text-sm text-gray-600">{formData.phone}</p>
                  <p className="text-sm text-gray-600">{formData.linkedin}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">PROFESSIONAL SUMMARY</h2>
                  <p className="text-sm text-gray-700 leading-relaxed">{formData.summary}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">PROFESSIONAL EXPERIENCE</h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                        <span className="text-sm text-gray-600">{exp.period}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-700 mb-1">{exp.company}</p>
                      <p className="text-sm text-gray-600">• {exp.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">EDUCATION</h2>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                          <p className="text-sm text-gray-700">{edu.institution}</p>
                        </div>
                        <span className="text-sm text-gray-600">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">CORE COMPETENCIES</h2>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* After - Enhanced Format */}
            <div>
              <h4 className="text-lg font-medium mb-4 text-center">After</h4>
              <div className="bg-white p-8 rounded-lg shadow-lg" style={{ fontFamily: 'Arial, sans-serif', fontSize: '12px', lineHeight: '1.4' }}>
                {/* Header */}
                <div className="text-center mb-4">
                  <h1 className="text-xl font-bold text-black uppercase tracking-wide">{formData.name}</h1>
                  <p className="text-xs text-black mt-1">{formData.linkedin}</p>
                  <p className="text-xs text-black">email: {formData.email}</p>
                  <p className="text-xs text-black">PHONE: {formData.phone}</p>
                </div>

                <hr className="border-black mb-4" />

                {/* Education */}
                <div className="mb-4">
                  <h2 className="text-sm font-bold text-black uppercase mb-2">EDUCATION</h2>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-xs text-black">{edu.institution}</p>
                          <p className="text-xs text-black">{edu.degree}</p>
                        </div>
                        <p className="text-xs text-black">{edu.year}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="border-black mb-4" />

                {/* Experience */}
                <div className="mb-4">
                  <h2 className="text-sm font-bold text-black uppercase mb-2">EXPERIENCE</h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between mb-1">
                        <p className="text-xs font-bold text-black uppercase">{exp.company}</p>
                        <p className="text-xs text-black">{exp.period}</p>
                      </div>
                      <p className="text-xs text-black mb-1">{exp.title}</p>
                      <p className="text-xs text-black">- {exp.description}</p>
                    </div>
                  ))}
                </div>

                <hr className="border-black mb-4" />

                {/* Skills */}
                <div>
                  <h2 className="text-sm font-bold text-black uppercase mb-2">SKILLS</h2>
                  <p className="text-xs text-black">{formData.skills.join(', ')}</p>
                </div>
              </div>
            </div>
            
            <div className="col-span-2 flex justify-center space-x-4 mt-6">
              <button 
                onClick={downloadResume}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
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
              <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[calc(100vh-200px)]">
                {/* Welcome Message */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <p className="text-sm">Welcome! I'm here to help you build an amazing resume. Choose one of the options in the preview screen to get started.</p>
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

      {/* Custom Section Dialog */}
      {showCustomSectionDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Add Custom Section</h3>
            <input
              type="text"
              value={newSectionTitle}
              onChange={(e) => setNewSectionTitle(e.target.value)}
              placeholder="Enter section title (e.g., Certifications, Projects)"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowCustomSectionDialog(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={addCustomSection}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Add Section
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Full Resume Modal */}
      {showViewFullResume && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Full Resume Preview</h3>
                <button
                  onClick={() => setShowViewFullResume(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg" style={{ fontFamily: 'Arial, sans-serif', fontSize: '12px', lineHeight: '1.4' }}>
                {/* Complete resume format matching the attached image */}
                <div className="text-center mb-4">
                  <h1 className="text-xl font-bold text-black uppercase tracking-wide">{formData.name}</h1>
                  <p className="text-xs text-black mt-1">{formData.linkedin}</p>
                  <p className="text-xs text-black">email: {formData.email}</p>
                  <p className="text-xs text-black">PHONE: {formData.phone}</p>
                </div>

                {formData.summary && (
                  <>
                    <p className="text-sm text-black mb-4 leading-relaxed">{formData.summary}</p>
                    <hr className="border-black mb-4" />
                  </>
                )}

                {/* Education */}
                {formData.education.some(edu => edu.degree || edu.institution) && (
                  <>
                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-black uppercase mb-2">EDUCATION</h2>
                      {formData.education.map((edu, index) => (
                        <div key={index} className="mb-3">
                          <div className="flex justify-between">
                            <div>
                              <p className="text-xs text-black">{edu.institution}</p>
                              <p className="text-xs text-black">{edu.degree}</p>
                            </div>
                            <p className="text-xs text-black">{edu.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <hr className="border-black mb-4" />
                  </>
                )}

                {/* Experience */}
                {formData.experience.some(exp => exp.title || exp.company) && (
                  <>
                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-black uppercase mb-2">EXPERIENCE</h2>
                      {formData.experience.map((exp, index) => (
                        <div key={index} className="mb-3">
                          <div className="flex justify-between mb-1">
                            <p className="text-xs font-bold text-black uppercase">{exp.company}</p>
                            <p className="text-xs text-black">{exp.period}</p>
                          </div>
                          <p className="text-xs text-black mb-1">{exp.title}</p>
                          <p className="text-xs text-black">- {exp.description}</p>
                        </div>
                      ))}
                    </div>
                    <hr className="border-black mb-4" />
                  </>
                )}

                {/* Custom Sections */}
                {formData.customSections.map((section, index) => (
                  <div key={index}>
                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-black uppercase mb-2">{section.title}</h2>
                      {section.content.map((item, itemIndex) => (
                        <div key={itemIndex} className="mb-2">
                          {typeof item === 'string' ? (
                            <p className="text-xs text-black leading-relaxed">{item}</p>
                          ) : (
                            <div>
                              {item.title && <p className="text-xs font-bold text-black">{item.title}</p>}
                              {item.description && <p className="text-xs text-black">- {item.description}</p>}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <hr className="border-black mb-4" />
                  </div>
                ))}

                {/* Skills */}
                {formData.skills.length > 0 && (
                  <div>
                    <h2 className="text-sm font-bold text-black uppercase mb-2">SKILLS</h2>
                    <p className="text-xs text-black">{formData.skills.join(', ')}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-center space-x-4 mt-6">
                <button 
                  onClick={downloadResume}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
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
          </div>
        </div>
      )}
    </>
  );
};
