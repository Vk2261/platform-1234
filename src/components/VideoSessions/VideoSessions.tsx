import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Video, Calendar, Clock, Users, Plus } from 'lucide-react';

export function VideoSessions() {
  const upcomingSessions = [
    {
      id: 1,
      title: 'English Basics - Live Session',
      course: 'English Basics',
      time: 'Today, 3:00 PM',
      duration: '45 minutes',
      participants: 12
    },
    {
      id: 2,
      title: 'Advanced Grammar Discussion',
      course: 'Advanced Grammar',
      time: 'Tomorrow, 2:00 PM',
      duration: '60 minutes',
      participants: 8
    },
    {
      id: 3,
      title: 'Conversation Practice',
      course: 'Conversation Practice',
      time: 'Friday, 4:00 PM',
      duration: '30 minutes',
      participants: 15
    }
  ];

  const pastSessions = [
    {
      id: 4,
      title: 'Introduction to Verbs',
      course: 'English Basics',
      time: 'Yesterday, 3:00 PM',
      duration: '45 minutes',
      participants: 10,
      recording: true
    },
    {
      id: 5,
      title: 'Pronunciation Workshop',
      course: 'Conversation Practice',
      time: '2 days ago',
      duration: '30 minutes',
      participants: 14,
      recording: true
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Video Sessions</h2>
          <p className="text-gray-600 mt-2">Schedule and join live video sessions</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Session
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-indigo-600" />
              Upcoming Sessions
            </CardTitle>
            <CardDescription>Join your scheduled live sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingSessions.map(session => (
              <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{session.title}</h4>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Upcoming</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{session.course}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {session.time}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {session.participants}
                    </div>
                  </div>
                  <Button size="sm">
                    <Video className="w-4 h-4 mr-1" />
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Past Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-gray-600" />
              Past Sessions
            </CardTitle>
            <CardDescription>View recordings of previous sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pastSessions.map(session => (
              <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{session.title}</h4>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">Completed</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{session.course}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {session.time}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {session.participants}
                    </div>
                  </div>
                  {session.recording && (
                    <Button variant="outline" size="sm">
                      <Video className="w-4 h-4 mr-1" />
                      Watch Recording
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}