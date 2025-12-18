import React from 'react';
import { ArrowLeft, PlayCircle, FileText, Download } from 'lucide-react';
import { Course } from '../../types';

interface LessonViewProps {
  course: Course;
  lesson: any;
  onBack: () => void;
}

export function LessonView({ course, lesson, onBack }: LessonViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {course.title}
          </button>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{lesson.title}</h2>
            <p className="text-gray-600 mt-1">{lesson.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Lesson Content</h3>
              <p className="text-sm text-gray-600">Main learning materials</p>
            </div>
            <div className="p-6">
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <PlayCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">Video content would be displayed here</p>
                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Play Video</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Lesson Materials</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Lesson Notes.pdf</p>
                      <p className="text-sm text-gray-500">2.3 MB</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Worksheet.docx</p>
                      <p className="text-sm text-gray-500">1.1 MB</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Assignments for this Lesson</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Grammar Exercise</p>
                      <p className="text-sm text-gray-500">Complete the sentences</p>
                    </div>
                    <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">Start Assignment</button>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Vocabulary Quiz</p>
                      <p className="text-sm text-gray-500">Test your knowledge</p>
                    </div>
                    <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">Start Assignment</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Lesson Progress</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Completion</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Mark as Complete</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Discussion</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium">Sarah Johnson</p>
                  <p className="text-gray-600">Great explanation of past tense!</p>
                  <p className="text-gray-500 text-xs mt-1">1 hour ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Mike Chen</p>
                  <p className="text-gray-600">Can we have more examples?</p>
                  <p className="text-gray-500 text-xs mt-1">2 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}