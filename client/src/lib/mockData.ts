import { UserData, JobData, InterviewQuestion } from './types';

export const mockUserData: UserData = {
  name: "Pavan Nalla",
  email: "npavanvskp@gmail.com",
  phone: "+91 9515223564",
  linkedin: "www.linkedin.com/in/nallapavan",
  summary: "An Electronics and Communication Engineering graduate actively seeking opportunities across diverse domains. Equipped with internship experience and a strong foundation in technical and interpersonal skills. Demonstrated leadership and adaptability through various positions of responsibility, showcasing a proactive approach, team collaboration, and a willingness to take on new challenges beyond my core field.",
  experience: [
    {
      company: "Airports Authority of India",
      title: "Intern",
      duration: "May - June 2024",
      description: "Gained operational exposure to airport systems by shadowing airside operations, terminal management, and CNS (Communication, Navigation, and Surveillance) systems, including DVOR and ILS. Observed and documented standard aviation procedures and safety technologies such as X-ray baggage screening, CCTV surveillance, and biometric access control, building an understanding of compliance-driven workflows."
    },
    {
      company: "IEEE APS Society",
      title: "Treasurer", 
      duration: "Aug 2024 - April 2025",
      description: "Managed a budget of ₹20,000+ for university-level events; improved allocation transparency and reduced operational waste by 15%. Streamlined reporting processes and ensured financial accuracy using Google Sheets and MS Excel."
    },
    {
      company: "IEEE",
      title: "Creative Arts Co Lead",
      duration: "Aug 2023 to Aug 2024",
      description: "Directed design and setup for 10+ university exhibitions, driving 40% higher student participation. Collaborated cross-functionally to coordinate visual materials for branding and communications."
    },
    {
      company: "IEEE",
      title: "Technical Core Member",
      duration: "Aug 2022 to Aug 2023",
      description: "Developed Arduino-based automation prototypes, enhancing understanding of embedded systems and electronics. Presented mini-projects and guided peers in practical troubleshooting."
    }
  ],
  education: [
    {
      institute: "Gandhi Institute of Technology & Management - Visakhapatnam",
      degree: "B.Tech in Electronics & Communication Engineering",
      year: "2021-2025"
    },
    {
      institute: "Tirumala Junior College",
      degree: "Intermediate - MPC",
      year: "2019-2021"
    },
    {
      institute: "DR. KKR Gowtham",
      degree: "10th (CBSE)",
      year: "2018-2019"
    }
  ],
  skills: [
    "Data Analysis (Excel, Google Sheets)",
    "Data Interpretation (MS Excel, Google Sheets, Data Visualization)",
    "PowerPoint",
    "SQL",
    "Report Automation",
    "Digital Marketing (Beginner)",
    "Financial Literacy",
    "Cross-functional Collaboration",
    "Analytical Thinking",
    "Written & Verbal Communication",
    "Customer-Centric Approach",
    "Time Management",
    "Presentation Skills"
  ]
};

export const mockJobs: JobData[] = [
  {
    id: "1",
    title: "Python Developer",
    company: "TechCorp Solutions",
    location: "Remote",
    type: "Full-time",
    salary: "₹4-6 LPA",
    match: 89,
    skills: ["Python", "Data Analysis", "SQL", "Fresh Graduate"],
    description: "Looking for a motivated Python developer to join our growing team. Perfect for recent graduates with strong analytical skills.",
    posted: "2 days ago"
  },
  {
    id: "2", 
    title: "Data Analyst",
    company: "DataInsights Ltd",
    location: "Hybrid - Bangalore",
    type: "Full-time",
    salary: "₹3-5 LPA",
    match: 86,
    skills: ["Excel", "Data Visualization", "SQL", "PowerPoint"],
    description: "Join our analytics team to work on exciting data projects. Great opportunity for someone with Excel and SQL skills.",
    posted: "3 days ago"
  },
  {
    id: "3",
    title: "Full Stack Engineer", 
    company: "InnovateHub",
    location: "On-site - Mumbai",
    type: "Full-time",
    salary: "₹5-8 LPA",
    match: 74,
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    description: "Seeking a full-stack developer to build innovative web applications. Great learning opportunity with modern tech stack.",
    posted: "1 day ago"
  }
];

export const mockInterviewQuestions: InterviewQuestion[] = [
  {
    id: "1",
    question: "Tell me about yourself and your background in programming.",
    category: "introduction"
  },
  {
    id: "2", 
    question: "Tell me about a time you overcame a challenge.",
    category: "behavioral"
  },
  {
    id: "3",
    question: "Why do you want to work as a Python Developer?",
    category: "motivation"
  }
];

export const generateRandomUserId = (): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = 'user_';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
