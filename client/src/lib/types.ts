export interface UserData {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
}

export interface Experience {
  company: string;
  title: string;
  duration: string;
  description: string;
}

export interface Education {
  institute: string;
  degree: string;
  year: string;
}

export interface JobData {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  match: number;
  skills: string[];
  description: string;
  posted: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export interface JobFilters {
  jobType?: string;
  experience?: string;
  workSetup?: string;
  location?: string;
  availability?: string;
  salary?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
  expectedAnswer?: string;
}

export interface InterviewFeedback {
  questionId: string;
  userAnswer: string;
  score: number;
  feedback: string;
  suggestions: string[];
}
