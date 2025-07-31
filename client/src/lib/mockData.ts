import { UserData, JobData, InterviewQuestion } from './types';

export const mockUserData: UserData = {
  name: "Pavan Nalla",
  email: "npavanvskp@gmail.com",
  phone: "+91 9515223564",
  linkedin: "www.linkedin.com/in/nallapavan",
  summary: "An Electronics and Communication Engineering graduate actively seeking opportunities across diverse domains. Equipped with internship experience and a strong foundation in technical and interpersonal skills.",
  experience: [
    {
      company: "Airports Authority of India",
      title: "Technical Intern",
      duration: "May 2024 - June 2024",
      description: "Gained operational exposure to airport systems by shadowing airside operations, terminal management, and CNS workflows."
    },
    {
      company: "IEEE APS Society",
      title: "Treasurer", 
      duration: "Aug 2024 - April 2025",
      description: "Managed a budget of ₹20,000+ for university-level events; improved allocation transparency and reduced operational waste by 15%."
    }
  ],
  education: [
    {
      institute: "Gandhi Institute of Technology & Management - Visakhapatnam",
      degree: "B.Tech in Electronics & Communication Engineering",
      year: "2021-2025"
    }
  ],
  skills: ["Data Analysis", "Digital Marketing", "Python", "MS Excel", "Google Sheets", "PowerPoint", "SQL"]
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
