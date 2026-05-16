import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

const StudyForm = ({ onSubmit, isLoading }) => {
  const [subjects, setSubjects] = useState([
    { name: '', exam_date: '', difficulty: 5, priority: 'medium' }
  ]);
  const [dailyHours, setDailyHours] = useState(4);
  const [preferredTime, setPreferredTime] = useState('morning');
  const [includeBreaks, setIncludeBreaks] = useState(true);

  const addSubject = () => {
    setSubjects([...subjects, { 
      name: '', 
      exam_date: '', 
      difficulty: 5, 
      priority: 'medium' 
    }]);
  };

  const removeSubject = (index) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const updateSubject = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (subjects.some(s => !s.name || !s.exam_date)) {
      alert('Please fill in all subject names and exam dates');
      return;
    }
    
    onSubmit({
      subjects,
      daily_hours: dailyHours,
      preferred_study_time: preferredTime,
      include_breaks: includeBreaks
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-6">Create Your Study Plan</h2>
      
      {/* Subjects Section */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-3">
          Subjects & Exams
        </label>
        {subjects.map((subject, idx) => (
          <div key={idx} className="bg-gray-50 rounded-lg p-4 mb-3">
            <div className="grid gap-3">
              <input
                type="text"
                placeholder="Subject name"
                value={subject.name}
                onChange={(e) => updateSubject(idx, 'name', e.target.value)}
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="date"
                value={subject.exam_date}
                onChange={(e) => updateSubject(idx, 'exam_date', e.target.value)}
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <div className="flex gap-3">
                <select
                  value={subject.difficulty}
                  onChange={(e) => updateSubject(idx, 'difficulty', parseInt(e.target.value))}
                  className="flex-1 px-3 py-2 border rounded-lg"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(d => (
                    <option key={d} value={d}>Difficulty: {d}/10</option>
                  ))}
                </select>
                <select
                  value={subject.priority}
                  onChange={(e) => updateSubject(idx, 'priority', e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg"
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
            </div>
            {subjects.length > 1 && (
              <button
                type="button"
                onClick={() => removeSubject(idx)}
                className="mt-2 text-red-500 hover:text-red-700 text-sm"
              >
                <TrashIcon className="h-4 w-4 inline mr-1" />
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addSubject}
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
        >
          <PlusIcon className="h-4 w-4 inline mr-1" />
          Add Subject
        </button>
      </div>
      
      {/* Study Preferences */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Daily Study Hours: {dailyHours}
          </label>
          <input
            type="range"
            min="1"
            max="12"
            step="0.5"
            value={dailyHours}
            onChange={(e) => setDailyHours(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Preferred Study Time
          </label>
          <select
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="morning">Morning (6 AM - 12 PM)</option>
            <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
            <option value="evening">Evening (5 PM - 11 PM)</option>
          </select>
        </div>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={includeBreaks}
            onChange={(e) => setIncludeBreaks(e.target.checked)}
            className="mr-2"
          />
          <span className="text-gray-700">Include regular breaks</span>
        </label>
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
      >
        {isLoading ? 'Generating Plan...' : 'Generate AI Study Plan'}
      </button>
    </form>
  );
};

export default StudyForm;