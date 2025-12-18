import React, { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { TeacherDashboard } from './components/Dashboard/TeacherDashboard';
import { StudentDashboard } from './components/Dashboard/StudentDashboard';
import { StudentList } from './components/Students/StudentList';
import { MessageList } from './components/Messaging/MessageList';
import { NotificationCenter } from './components/Notification/NotificationCenter';
import { CourseList } from './components/Courses/CourseList';
import { VideoSessions } from './components/VideoSessions/VideoSessions';
import { Calendar } from './components/Calendar/Calendar';
import { Reports } from './components/Reports/Reports';
import { Assignments } from './components/Assignments/Assignments';
import { Course, Student, Message } from './types';
import { mockCourses, mockStudents, mockMessages } from './utils/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [userRole, setUserRole] = useState<'teacher' | 'student'>('teacher');
  const [courses, setCourses] = useLocalStorage<Course[]>('courses', mockCourses);
  const [students, setStudents] = useLocalStorage<Student[]>('students', mockStudents);
  const [messages, setMessages] = useLocalStorage<Message[]>('messages', mockMessages);
  const [notifications, setNotifications] = useState<any[]>([]);

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now() }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 3000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return userRole === 'teacher' 
          ? <TeacherDashboard courses={courses} students={students} />
          : <StudentDashboard courses={courses} />;
      case 'courses':
        return <CourseList courses={courses} onCoursesChange={setCourses} userRole={userRole} />;
      case 'students':
        return <StudentList students={students} onStudentsChange={setStudents} />;
      case 'messages':
        return <MessageList messages={messages} onMessagesChange={setMessages} />;
      case 'videosessions':
        return <VideoSessions />;
      case 'calendar':
        return <Calendar />;
      case 'reports':
        return <Reports />;
      case 'assignments':
        return <Assignments />;
      default:
        return <TeacherDashboard courses={courses} students={students} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userRole={userRole} onRoleToggle={setUserRole} />
      <div className="flex">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} userRole={userRole} />
        <main className="flex-1 p-6">
          {renderPage()}
        </main>
      </div>
      <NotificationCenter notifications={notifications} />
    </div>
  );
}

export default App;