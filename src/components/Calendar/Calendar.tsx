import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Calendar as CalendarIcon, Clock, Video, FileText, Plus } from 'lucide-react';

export function Calendar() {
  const today = new Date();
  const currentMonth = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const events = [
    {
      id: 1,
      date: '15',
      title: 'English Basics - Live Session',
      time: '3:00 PM',
      type: 'video',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      date: '16',
      title: 'Assignment Due: Essay Writing',
      time: '11:59 PM',
      type: 'deadline',
      color: 'bg-red-500'
    },
    {
      id: 3,
      date: '18',
      title: 'Advanced Grammar - Quiz Review',
      time: '2:00 PM',
      type: 'review',
      color: 'bg-green-500'
    },
    {
      id: 4,
      date: '22',
      title: 'Conversation Practice',
      time: '4:00 PM',
      type: 'video',
      color: 'bg-blue-500'
    }
  ];

  const getDaysInMonth = () => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getEventsForDay = (day: number) => {
    return events.filter(event => parseInt(event.date) === day);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Calendar</h2>
          <p className="text-gray-600 mt-2">View your schedule and upcoming events</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{currentMonth}</span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                  {day}
                </div>
              ))}
              {getDaysInMonth().map((day, index) => {
                const dayEvents = day ? getEventsForDay(day) : [];
                const isToday = day === today.getDate();
                
                return (
                  <div
                    key={index}
                    className={`border border-gray-200 rounded-lg p-2 min-h-[80px] ${
                      isToday ? 'bg-indigo-50 border-indigo-300' : 'bg-white'
                    }`}
                  >
                    {day && (
                      <>
                        <div className={`text-sm font-medium ${isToday ? 'text-indigo-600' : 'text-gray-900'}`}>
                          {day}
                        </div>
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 2).map(event => (
                            <div
                              key={event.id}
                              className={`text-xs p-1 rounded text-white ${event.color} truncate`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500">+{dayEvents.length - 2} more</div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CalendarIcon className="w-5 h-5 mr-2 text-indigo-600" />
              Upcoming Events
            </CardTitle>
            <CardDescription>Your next scheduled activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {events.map(event => (
              <div key={event.id} className="flex items-start space-x-3">
                <div className={`w-2 h-2 ${event.color} rounded-full mt-2`}></div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <CalendarIcon className="w-3 h-3 mr-1" />
                    {event.date}
                    <Clock className="w-3 h-3 ml-3 mr-1" />
                    {event.time}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}