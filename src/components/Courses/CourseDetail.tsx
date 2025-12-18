import React, { useState } from 'react';
import { ArrowLeft, Plus, BookOpen, Users, Calendar } from 'lucide-react';
import { Course, Assignment } from '../../types';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
  onLessonSelect: (lesson: any) => void;
}

const assignmentTypes = [
  'Text', 'Image (vertical)', 'Image Carousel', 'GIF', 'Video', 'Audio', 'Voice Recording',
  'Drag Word to Gap', 'Enter Word in Gap', 'Select Word for Gap',
  'Drag Word to Image', 'Enter Word on Image', 'Select Word on Image',
  'Untimed Test', 'Timed Test', 'True/False/Not Stated',
  'Make Sentence from Words', 'Sort Words into Columns', 'Put Text in Order',
  'Unscramble Word', 'Match Words', 'Add Article', 'Write an Essay',
  'Add Text', 'Make Wordlist', 'Write Notes', 'Add External Link'
];

export function CourseDetail({ course, onBack, onLessonSelect }: CourseDetailProps) {
  const [assignments, setAssignments] = useState<Assignment[]>(course.assignments || []);
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    type: '',
    title: '',
    description: '',
    content: ''
  });

  const handleCreateAssignment = () => {
    if (newAssignment.type && newAssignment.title) {
      const assignment: Assignment = {
        id: Date.now().toString(),
        type: newAssignment.type,
        title: newAssignment.title,
        description: newAssignment.description,
        content: newAssignment.content,
        createdAt: new Date().toISOString()
      };
      setAssignments([...assignments, assignment]);
      setNewAssignment({ type: '', title: '', description: '', content: '' });
      setShowAssignmentForm(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{course.title}</h2>
            <p className="text-gray-600 mt-1">{course.description}</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Active Course</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Lessons</h3>
              <p className="text-sm text-gray-600">Course content and materials</p>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {course.lessons?.map((lesson, index) => (
                  <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer" onClick={() => onLessonSelect(lesson)}>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{lesson.title}</p>
                        <p className="text-sm text-gray-500">{lesson.description}</p>
                      </div>
                    </div>
                    <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">View</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Assignments</h3>
                  <p className="text-sm text-gray-600">Tasks and assessments</p>
                </div>
                <button
                  onClick={() => setShowAssignmentForm(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Assignment
                </button>
              </div>
            </div>
            <div className="p-6">
              {showAssignmentForm && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-4">Create New Assignment</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Type</label>
                      <select 
                        value={newAssignment.type} 
                        onChange={(e) => setNewAssignment({...newAssignment, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">Select assignment type</option>
                        {assignmentTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input 
                        type="text" 
                        value={newAssignment.title} 
                        onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})} 
                        placeholder="Assignment title"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea 
                        value={newAssignment.description} 
                        onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})} 
                        placeholder="Assignment description"
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                      <textarea 
                        value={newAssignment.content} 
                        onChange={(e) => setNewAssignment({...newAssignment, content: e.target.value})} 
                        placeholder="Assignment content or instructions"
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button onClick={handleCreateAssignment} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Create Assignment</button>
                      <button onClick={() => setShowAssignmentForm(false)} className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
                    </div>
                  </div>
                </div>
              )}
              <div className="space-y-3">
                {assignments.map(assignment => (
                  <div key={assignment.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-sm text-gray-500">{assignment.type}</p>
                      </div>
                      <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">{assignment.type}</span>
                    </div>
                    {assignment.description && (
                      <p className="text-sm text-gray-600 mt-2">{assignment.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Course Info</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center text-sm">
                <Users className="w-4 h-4 mr-2 text-gray-500" />
                <span className="text-gray-600">Students:</span>
                <span className="ml-auto font-medium">{course.students?.length || 0}</span>
              </div>
              <div className="flex items-center text-sm">
                <BookOpen className="w-4 h-4 mr-2 text-gray-500" />
                <span className="text-gray-600">Lessons:</span>
                <span className="ml-auto font-medium">{course.lessons?.length || 0}</span>
              </div>
              <div className="flex items-center text-sm">
                <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                <span className="text-gray-600">Created:</span>
                <span className="ml-auto font-medium">{course.createdAt}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium">John Doe completed Lesson 3</p>
                  <p className="text-gray-500">2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Jane Smith submitted assignment</p>
                  <p className="text-gray-500">4 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}