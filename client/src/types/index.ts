export interface User {
  id: number;
  username: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  level: 'beginner' | 'intermediate' | 'advanced';
  points: number;
  streak: number;
  avatar?: string;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  category: 'grammar' | 'vocabulary' | 'speaking' | 'listening' | 'writing';
  level: 'beginner' | 'intermediate' | 'advanced';
  content: string;
  order: number;
  isActive: boolean;
  progress?: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: number;
  title: string;
  category: string;
  questions: QuizQuestion[];
  currentQuestion: number;
  score: number;
  isCompleted: boolean;
}

export interface Achievement {
  id: number;
  type: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
  isNew?: boolean;
}

export interface ForumPost {
  id: number;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  timestamp: string;
}

export interface Certificate {
  id: number;
  course: string;
  score: number;
  issuedAt: string;
  downloadUrl?: string;
}

export interface LiveSession {
  id: number;
  title: string;
  tutor: string;
  tutorAvatar: string;
  time: string;
  duration: string;
  status: 'upcoming' | 'live' | 'completed';
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  streak: number;
  isCurrentUser?: boolean;
}
