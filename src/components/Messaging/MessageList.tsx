import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { MessageCircle, Send, Search, User, Clock, Paperclip } from 'lucide-react';
import { Message } from '../../types';

interface MessageListProps {
  messages: Message[];
  onMessagesChange: (messages: Message[]) => void;
}

export function MessageList({ messages, onMessagesChange }: MessageListProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>('english-basics');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const courses = [
    { id: 'english-basics', name: 'English Basics', unread: 3 },
    { id: 'advanced-grammar', name: 'Advanced Grammar', unread: 1 },
    { id: 'conversation', name: 'Conversation Practice', unread: 0 },
  ];

  const courseMessages = messages.filter(m => m.courseId === selectedCourse);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        courseId: selectedCourse,
        senderId: 'current-user',
        senderName: 'You',
        content: newMessage,
        timestamp: new Date().toISOString(),
        type: 'text'
      };
      onMessagesChange([...messages, message]);
      setNewMessage('');
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-[calc(100vh-200px)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Messages</h2>
          <p className="text-gray-600 mt-2">Communicate with your students and teachers</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
        {/* Course List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Courses</CardTitle>
            <CardDescription>Select a course to view messages</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {courses.map(course => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`w-full text-left p-3 hover:bg-gray-50 transition-colors ${
                    selectedCourse === course.id ? 'bg-indigo-50 border-l-4 border-indigo-600' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">{course.name}</p>
                        <p className="text-xs text-gray-500">Click to view messages</p>
                      </div>
                    </div>
                    {course.unread > 0 && (
                      <Badge className="bg-red-500 text-white">{course.unread}</Badge>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Message Area */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2 text-indigo-600" />
              {courses.find(c => c.id === selectedCourse)?.name}
            </CardTitle>
            <CardDescription>Course discussion and announcements</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {courseMessages.length === 0 ? (
                <div className="text-center py-12">
                  <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
                  <p className="text-gray-600">Start the conversation with a message</p>
                </div>
              ) : (
                courseMessages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderId === 'current-user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md ${message.senderId === 'current-user' ? 'order-2' : ''}`}>
                      <div className="flex items-center space-x-2 mb-1">
                        {message.senderId !== 'current-user' && (
                          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                            <User className="w-3 h-3 text-gray-600" />
                          </div>
                        )}
                        <span className="text-xs text-gray-500">{message.senderName}</span>
                        <span className="text-xs text-gray-400">{formatTime(message.timestamp)}</span>
                      </div>
                      <div
                        className={`px-4 py-2 rounded-lg ${
                          message.senderId === 'current-user'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        {message.type === 'text' && <p className="text-sm">{message.content}</p>}
                        {message.type === 'file' && (
                          <div className="flex items-center space-x-2">
                            <Paperclip className="w-4 h-4" />
                            <span className="text-sm">{message.content}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Message Input */}
            <div className="border-t pt-4">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}