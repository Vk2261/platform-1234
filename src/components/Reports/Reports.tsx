import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { BarChart3, TrendingUp, Users, Download, FileText, Calendar } from 'lucide-react';

export function Reports() {
  const reportData = [
    {
      title: 'Student Progress Report',
      description: 'Overall performance and completion rates',
      lastGenerated: '2 days ago',
      type: 'progress'
    },
    {
      title: 'Assignment Statistics',
      description: 'Submission rates and average scores',
      lastGenerated: '1 week ago',
      type: 'assignment'
    },
    {
      title: 'Attendance Report',
      description: 'Video session attendance and participation',
      lastGenerated: '3 days ago',
      type: 'attendance'
    },
    {
      title: 'Course Engagement',
      description: 'Student activity and interaction metrics',
      lastGenerated: '5 days ago',
      type: 'engagement'
    }
  ];

  const quickStats = [
    {
      label: 'Total Students',
      value: '156',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      label: 'Avg. Completion Rate',
      value: '87%',
      change: '+5%',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      label: 'Assignments Submitted',
      value: '1,234',
      change: '+23%',
      icon: FileText,
      color: 'bg-purple-500'
    },
    {
      label: 'Active Courses',
      value: '8',
      change: '+2',
      icon: BarChart3,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Reports</h2>
          <p className="text-gray-600 mt-2">Generate and view detailed analytics</p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Available Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2 text-indigo-600" />
            Available Reports
          </CardTitle>
          <CardDescription>Generate and download detailed reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportData.map((report, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{report.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                      <Calendar className="w-3 h-3 mr-1" />
                      Last generated: {report.lastGenerated}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                    <Button size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Generate
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}