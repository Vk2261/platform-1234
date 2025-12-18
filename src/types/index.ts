export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
}

export interface Student {
  id: string;
  name: string;
  email: string;
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  notes?: string;
  enrolledAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  lastUpdated: string;
  students?: string[];
  lessons?: Lesson[];
  assignments?: Assignment[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content?: string;
  order: number;
}

export interface Assignment {
  id: string;
  type: string;
  title: string;
  description?: string;
  content?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  courseId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  attachment?: {
    name: string;
    size: string;
  };
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}