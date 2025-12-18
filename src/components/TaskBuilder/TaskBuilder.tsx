import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { 
  Plus, 
  Trash2, 
  Save, 
  Eye, 
  Copy, 
  Download, 
  Upload, 
  Settings, 
  Clock, 
  Target, 
  BookOpen,
  Type,
  Image,
  Video,
  Mic,
  FileText,
  Move,
  CheckSquare,
  RadioIcon,
  Hash,
  Link,
  Star,
  Zap,
  Users,
  Calendar,
  Award
} from 'lucide-react';

interface TaskItem {
  id: string;
  type: string;
  content: any;
  points: number;
  timeLimit?: number;
}

interface TaskBuilderProps {
  onSave: (task: any) => void;
}

export function TaskBuilder({ onSave }: TaskBuilderProps) {
  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    course: '',
    difficulty: 'medium',
    timeLimit: 30,
    points: 100,
    allowRetries: true,
    showFeedback: true,
    randomizeQuestions: false,
    items: [] as TaskItem[]
  });

  const [activeTab, setActiveTab] = useState('content');

  const taskTypes = [
    { id: 'text', name: 'Text Question', icon: Type, color: 'bg-blue-500' },
    { id: 'multiple-choice', name: 'Multiple Choice', icon: CheckSquare, color: 'bg-green-500' },
    { id: 'true-false', name: 'True/False', icon: RadioIcon, color: 'bg-yellow-500' },
    { id: 'fill-blank', name: 'Fill in the Blank', icon: Edit, color: 'bg-purple-500' },
    { id: 'drag-drop', name: 'Drag & Drop', icon: Move, color: 'bg-indigo-500' },
    { id: 'image-upload', name: 'Image Upload', icon: Image, color: 'bg-pink-500' },
    { id: 'video-response', name: 'Video Response', icon: Video, color: 'bg-red-500' },
    { id: 'audio-record', name: 'Audio Recording', icon: Mic, color: 'bg-orange-500' },
    { id: 'essay', name: 'Essay', icon: FileText, color: 'bg-teal-500' },
    { id: 'matching', name: 'Matching', icon: Link, color: 'bg-cyan-500' },
    { id: 'ordering', name: 'Ordering', icon: Hash, color: 'bg-gray-500' },
    { id: 'word-bank', name: 'Word Bank', icon: BookOpen, color: 'bg-emerald-500' },
  ];

  const addTaskItem = (type: string) => {
    const newItem: TaskItem = {
      id: Date.now().toString(),
      type,
      content: getDefaultContent(type),
      points: 10
    };
    setTaskData({
      ...taskData,
      items: [...taskData.items, newItem]
    });
  };

  const getDefaultContent = (type: string) => {
    switch (type) {
      case 'text':
        return { question: '', placeholder: 'Enter your answer' };
      case 'multiple-choice':
        return { question: '', options: ['', '', '', ''], correctAnswer: 0 };
      case 'true-false':
        return { question: '', correctAnswer: true };
      case 'fill-blank':
        return { sentence: '', blanks: [''], wordBank: [''] };
      case 'drag-drop':
        return { question: '', items: [], targets: [] };
      case 'essay':
        return { prompt: '', minWords: 100, maxWords: 500 };
      default:
        return { question: '' };
    }
  };

  const removeTaskItem = (id: string) => {
    setTaskData({
      ...taskData,
      items: taskData.items.filter(item => item.id !== id)
    });
  };

  const updateTaskItem = (id: string, updates: Partial<TaskItem>) => {
    setTaskData({
      ...taskData,
      items: taskData.items.map(item => 
        item.id === id ? { ...item, ...updates } : item
      )
    });
  };

  const saveTask = () => {
    onSave(taskData);
  };

  const duplicateTask = () => {
    const duplicated = {
      ...taskData,
      title: `${taskData.title} (Copy)`,
      items: taskData.items.map(item => ({
        ...item,
        id: Date.now().toString() + Math.random()
      }))
    };
    setTaskData(duplicated);
  };

  const exportTask = () => {
    const dataStr = JSON.stringify(taskData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${taskData.title || 'task'}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importTask = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          setTaskData(imported);
        } catch (error) {
          alert('Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  const renderTaskItemEditor = (item: TaskItem) => {
    switch (item.type) {
      case 'text':
        return (
          <div className="space-y-3">
            <div>
              <Label>Question</Label>
              <Textarea
                value={item.content.question}
                onChange={(e) => updateTaskItem(item.id, {
                  content: { ...item.content, question: e.target.value }
                })}
                placeholder="Enter your question"
              />
            </div>
            <div>
              <Label>Placeholder Text</Label>
              <Input
                value={item.content.placeholder}
                onChange={(e) => updateTaskItem(item.id, {
                  content: { ...item.content, placeholder: e.target.value }
                })}
                placeholder="Answer placeholder"
              />
            </div>
          </div>
        );
      
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            <div>
              <Label>Question</Label>
              <Textarea
                value={item.content.question}
                onChange={(e) => updateTaskItem(item.id, {
                  content: { ...item.content, question: e.target.value }
                })}
                placeholder="Enter your question"
              />
            </div>
            <div>
              <Label>Options</Label>
              {item.content.options.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2 mt-2">
                  <input
                    type="radio"
                    name={`correct-${item.id}`}
                    checked={item.content.correctAnswer === index}
                    onChange={() => updateTaskItem(item.id, {
                      content: { ...item.content, correctAnswer: index }
                    })}
                  />
                  <Input
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...item.content.options];
                      newOptions[index] = e.target.value;
                      updateTaskItem(item.id, {
                        content: { ...item.content, options: newOptions }
                      });
                    }}
                    placeholder={`Option ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'essay':
        return (
          <div className="space-y-3">
            <div>
              <Label>Essay Prompt</Label>
              <Textarea
                value={item.content.prompt}
                onChange={(e) => updateTaskItem(item.id, {
                  content: { ...item.content, prompt: e.target.value }
                })}
                placeholder="Enter the essay prompt"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Min Words</Label>
                <Input
                  type="number"
                  value={item.content.minWords}
                  onChange={(e) => updateTaskItem(item.id, {
                    content: { ...item.content, minWords: parseInt(e.target.value) }
                  })}
                />
              </div>
              <div>
                <Label>Max Words</Label>
                <Input
                  type="number"
                  value={item.content.maxWords}
                  onChange={(e) => updateTaskItem(item.id, {
                    content: { ...item.content, maxWords: parseInt(e.target.value) }
                  })}
                />
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div>
            <Label>Question</Label>
            <Textarea
              value={item.content.question}
              onChange={(e) => updateTaskItem(item.id, {
                content: { ...item.content, question: e.target.value }
              })}
              placeholder="Enter your question"
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Task Builder</h1>
          <p className="text-gray-600 mt-2">Create engaging assignments for your students</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={duplicateTask}>
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </Button>
          <Button variant="outline" onClick={exportTask}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <label className="cursor-pointer">
            <Button variant="outline" asChild>
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Import
              </span>
            </Button>
            <input type="file" accept=".json" onChange={importTask} className="hidden" />
          </label>
          <Button onClick={saveTask}>
            <Save className="w-4 h-4 mr-2" />
            Save Task
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {['content', 'settings', 'preview'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Task Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Task Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Task Title</Label>
                  <Input
                    value={taskData.title}
                    onChange={(e) => setTaskData({...taskData, title: e.target.value})}
                    placeholder="Enter task title"
                  />
                </div>
                
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={taskData.description}
                    onChange={(e) => setTaskData({...taskData, description: e.target.value})}
                    placeholder="Task description"
                  />
                </div>

                <div>
                  <Label>Course</Label>
                  <Select value={taskData.course} onValueChange={(value) => setTaskData({...taskData, course: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english-basics">English Basics</SelectItem>
                      <SelectItem value="advanced-grammar">Advanced Grammar</SelectItem>
                      <SelectItem value="conversation">Conversation Practice</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Difficulty</Label>
                  <Select value={taskData.difficulty} onValueChange={(value) => setTaskData({...taskData, difficulty: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Time Limit (min)</Label>
                    <Input
                      type="number"
                      value={taskData.timeLimit}
                      onChange={(e) => setTaskData({...taskData, timeLimit: parseInt(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label>Total Points</Label>
                    <Input
                      type="number"
                      value={taskData.points}
                      onChange={(e) => setTaskData({...taskData, points: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Task Types */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Question Type
                </CardTitle>
                <CardDescription>Choose from various question formats</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {taskTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => addTaskItem(type.id)}
                        className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className={`w-10 h-10 ${type.color} rounded-lg flex items-center justify-center mb-2`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{type.name}</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Task Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Task Questions ({taskData.items.length})
                  </span>
                  <Badge variant="secondary">{taskData.points} points total</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {taskData.items.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
                    <p className="text-gray-600 mb-4">Add your first question to get started</p>
                    <Button onClick={() => addTaskItem('text')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Question
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {taskData.items.map((item, index) => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <Badge variant="outline">Q{index + 1}</Badge>
                            <span className="font-medium">
                              {taskTypes.find(t => t.id === item.type)?.name}
                            </span>
                            <Badge variant="secondary">{item.points} pts</Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeTaskItem(item.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        {renderTaskItemEditor(item)}
                        
                        <div className="mt-4 flex items-center space-x-4">
                          <div>
                            <Label className="text-xs">Points</Label>
                            <Input
                              type="number"
                              value={item.points}
                              onChange={(e) => updateTaskItem(item.id, { points: parseInt(e.target.value) })}
                              className="w-20 h-8"
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Time Limit (sec)</Label>
                            <Input
                              type="number"
                              value={item.timeLimit || ''}
                              onChange={(e) => updateTaskItem(item.id, { timeLimit: parseInt(e.target.value) || undefined })}
                              className="w-20 h-8"
                              placeholder="No limit"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Advanced Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Student Options</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Allow Retries</Label>
                    <p className="text-sm text-gray-600">Students can attempt the task multiple times</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={taskData.allowRetries}
                    onChange={(e) => setTaskData({...taskData, allowRetries: e.target.checked})}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Show Feedback</Label>
                    <p className="text-sm text-gray-600">Display correct answers after submission</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={taskData.showFeedback}
                    onChange={(e) => setTaskData({...taskData, showFeedback: e.target.checked})}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Randomize Questions</Label>
                    <p className="text-sm text-gray-600">Show questions in random order</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={taskData.randomizeQuestions}
                    onChange={(e) => setTaskData({...taskData, randomizeQuestions: e.target.checked})}
                    className="w-4 h-4 text-indigo-600 rounded"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Grading Options</h3>
                
                <div>
                  <Label>Passing Score (%)</Label>
                  <Input
                    type="number"
                    placeholder="70"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Grade Release</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="When to release grades" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediately</SelectItem>
                      <SelectItem value="deadline">After deadline</SelectItem>
                      <SelectItem value="manual">Manually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Late Submission Policy</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select policy" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="allow">Allow with penalty</SelectItem>
                      <SelectItem value="not-allow">Not allowed</SelectItem>
                      <SelectItem value="no-penalty">Allow without penalty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <Users className="w-6 h-6 mb-2" />
                  <span className="text-sm">Assign to Students</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Calendar className="w-6 h-6 mb-2" />
                  <span className="text-sm">Schedule</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Award className="w-6 h-6 mb-2" />
                  <span className="text-sm">Add Badge</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Zap className="w-6 h-6 mb-2" />
                  <span className="text-sm">AI Assistant</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'preview' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              Preview Task
            </CardTitle>
            <CardDescription>See how students will experience this task</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Task Preview</h3>
              <p className="text-gray-600 mb-4">
                {taskData.title ? `"${taskData.title}"` : 'Untitled Task'} will appear here
              </p>
              <div className="space-y-2 text-left max-w-2xl mx-auto">
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-sm text-gray-600">
                    <strong>Questions:</strong> {taskData.items.length}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Time Limit:</strong> {taskData.timeLimit} minutes
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Total Points:</strong> {taskData.points}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Difficulty:</strong> {taskData.difficulty}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}