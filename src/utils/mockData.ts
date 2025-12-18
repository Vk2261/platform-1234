import { Course, Student, Message } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'English Basics',
    description: 'Learn the fundamentals of English grammar and vocabulary',
    duration: '8 weeks',
    lessons: [],
    enrolledStudents: 15,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Advanced Grammar',
    description: 'Master complex grammatical structures and advanced concepts',
    duration: '12 weeks',
    lessons: [],
    enrolledStudents: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Conversation Practice',
    description: 'Improve your speaking skills through interactive sessions',
    duration: '6 weeks',
    lessons: [],
    enrolledStudents: 12,
    createdAt: new Date().toISOString()
  }
];

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    experience: 'Intermediate',
    enrolledAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    experience: 'Beginner',
    notes: 'Very motivated student, shows great progress',
    enrolledAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    experience: 'Advanced',
    enrolledAt: new Date().toISOString()
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    courseId: 'english-basics',
    senderId: 'teacher-1',
    senderName: 'Teacher',
    content: 'Welcome to English Basics! Please introduce yourself.',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    type: 'text'
  },
  {
    id: '2',
    courseId: 'english-basics',
    senderId: 'student-1',
    senderName: 'John Doe',
    content: 'Hello! I\'m excited to learn English with everyone.',
    timestamp: new Date(Date.now() - 3000000).toISOString(),
    type: 'text'
  },
  {
    id: '3',
    courseId: 'advanced-grammar',
    senderId: 'teacher-1',
    senderName: 'Teacher',
    content: 'Don\'t forget about the quiz tomorrow!',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    type: 'text'
  }
];