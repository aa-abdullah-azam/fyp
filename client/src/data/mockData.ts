import { User, Lesson, Achievement, ForumPost, Certificate, LiveSession, LeaderboardEntry, Quiz } from '../types';

export const currentUser: User = {
  id: 1,
  username: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  role: "student",
  level: "intermediate",
  points: 1247,
  streak: 7,
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150"
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Present Perfect Tense",
    description: "Learn how to use present perfect tense in English",
    category: "grammar",
    level: "intermediate",
    content: "Present perfect tense content...",
    order: 1,
    isActive: true,
    progress: 75
  },
  {
    id: 2,
    title: "Business Vocabulary",
    description: "Essential vocabulary for professional settings",
    category: "vocabulary",
    level: "intermediate",
    content: "Business vocabulary content...",
    order: 2,
    isActive: true,
    progress: 60
  },
  {
    id: 3,
    title: "Pronunciation Practice",
    description: "Improve your English pronunciation",
    category: "speaking",
    level: "intermediate",
    content: "Pronunciation content...",
    order: 3,
    isActive: true,
    progress: 30
  }
];

export const achievements: Achievement[] = [
  {
    id: 1,
    type: "streak",
    title: "Week Warrior",
    description: "7-day learning streak",
    icon: "fas fa-fire",
    earnedAt: "2024-03-15T10:00:00Z",
    isNew: true
  },
  {
    id: 2,
    type: "completion",
    title: "Grammar Master",
    description: "Completed all grammar lessons",
    icon: "fas fa-trophy",
    earnedAt: "2024-03-10T15:30:00Z"
  },
  {
    id: 3,
    type: "vocabulary",
    title: "Vocabulary Builder",
    description: "Learned 100 new words",
    icon: "fas fa-star",
    earnedAt: "2024-03-08T12:00:00Z"
  }
];

export const forumPosts: ForumPost[] = [
  {
    id: 1,
    author: "Mike Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40",
    title: 'When to use "have been" vs "had been"?',
    content: "I'm confused about the difference between present perfect continuous and past perfect continuous. Can someone explain with examples?",
    category: "Grammar",
    likes: 12,
    replies: 8,
    timestamp: "2 hours ago"
  },
  {
    id: 2,
    author: "Anna Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40",
    title: "Best strategies for improving pronunciation?",
    content: "Looking for effective techniques to work on my American accent. Any recommendations for apps or exercises?",
    category: "Speaking",
    likes: 23,
    replies: 15,
    timestamp: "4 hours ago"
  },
  {
    id: 3,
    author: "David Kim",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40",
    title: "Idioms for business conversations",
    content: "Can someone share common idioms used in professional English? I have a job interview next week.",
    category: "Vocabulary",
    likes: 9,
    replies: 6,
    timestamp: "1 day ago"
  }
];

export const certificates: Certificate[] = [
  {
    id: 1,
    course: "Grammar Fundamentals",
    score: 92,
    issuedAt: "March 15, 2024"
  },
  {
    id: 2,
    course: "Vocabulary Builder",
    score: 88,
    issuedAt: "February 28, 2024"
  }
];

export const liveSessions: LiveSession[] = [
  {
    id: 1,
    title: "Conversational English",
    tutor: "Dr. James Wilson",
    tutorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=48&h=48",
    time: "Today, 3:00 PM - 4:00 PM",
    duration: "1 hour",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Business English",
    tutor: "Sarah Chen",
    tutorAvatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=48&h=48",
    time: "Tomorrow, 10:00 AM - 11:00 AM",
    duration: "1 hour",
    status: "upcoming"
  }
];

export const leaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    user: {
      id: 2,
      username: "Alex Chen",
      email: "alex@email.com",
      role: "student",
      level: "advanced",
      points: 2450,
      streak: 12,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40"
    },
    points: 2450,
    streak: 12
  },
  {
    rank: 2,
    user: {
      id: 3,
      username: "Maria Garcia",
      email: "maria@email.com",
      role: "student",
      level: "intermediate",
      points: 2280,
      streak: 9,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40"
    },
    points: 2280,
    streak: 9
  },
  {
    rank: 3,
    user: {
      id: 4,
      username: "James Wilson",
      email: "james@email.com",
      role: "student",
      level: "advanced",
      points: 2150,
      streak: 8,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40"
    },
    points: 2150,
    streak: 8
  },
  {
    rank: 7,
    user: currentUser,
    points: 1247,
    streak: 7,
    isCurrentUser: true
  }
];

export const sampleQuiz: Quiz = {
  id: 1,
  title: "Grammar Quiz",
  category: "grammar",
  currentQuestion: 2,
  score: 0,
  isCompleted: false,
  questions: [
    {
      id: 1,
      question: 'Choose the correct form of the verb: "I _______ to London three times this year."',
      options: ["went", "have been", "was going", "go"],
      correctAnswer: 1,
      explanation: "Present perfect tense is used for actions that happened at an unspecified time and have relevance to the present."
    },
    {
      id: 2,
      question: 'Which sentence is grammatically correct?',
      options: [
        "She don't like coffee",
        "She doesn't likes coffee", 
        "She doesn't like coffee",
        "She not like coffee"
      ],
      correctAnswer: 2,
      explanation: "In third person singular, we use 'doesn't' + base form of the verb."
    },
    {
      id: 3,
      question: 'Complete the sentence: "If I _______ rich, I would travel the world."',
      options: ["am", "was", "were", "would be"],
      correctAnswer: 2,
      explanation: "In hypothetical situations, we use 'were' for all persons in the second conditional."
    }
  ]
};
