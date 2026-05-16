import React from 'react';
import { CalendarIcon, ClockIcon, LightBulbIcon } from '@heroicons/react/24/outline';

const StudyPlan = ({ plan }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Subject Priorities */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <CalendarIcon className="h-5 w-5 mr-2 text-blue-600" />
          Subject Priorities
        </h3>
        <div className="space-y-2">
          {Object.entries(plan.subject_priorities).map(([subject, priority]) => (
            <div key={subject} className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="font-semibold">{subject}</span>
              <span className="text-sm text-gray-600">{priority}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Daily Schedule */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <ClockIcon className="h-5 w-5 mr-2 text-blue-600" />
          Daily Schedule
        </h3>
        <div className="space-y-3">
          {Object.entries(plan.daily_schedule).map(([day, schedule]) => (
            <details key={day} className="group">
              <summary className="cursor-pointer font-semibold p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                {day.replace('_', ' ').toUpperCase()}
              </summary>
              <div className="mt-2 p-3 text-gray-700 whitespace-pre-wrap">
                {schedule}
              </div>
            </details>
          ))}
        </div>
      </div>
      
      {/* Revision Plan */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <LightBulbIcon className="h-5 w-5 mr-2 text-blue-600" />
          Revision Strategy
        </h3>
        <ul className="list-disc list-inside space-y-2">
          {plan.revision_plan.map((item, idx) => (
            <li key={idx} className="text-gray-700">{item}</li>
          ))}
        </ul>
      </div>
      
      {/* AI Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-xl p-6 border border-blue-100">
        <h3 className="text-xl font-bold mb-2">💡 AI Insights</h3>
        <p className="text-gray-700">{plan.ai_insights}</p>
        <p className="mt-3 text-sm text-gray-500">
          Total study hours planned: {plan.total_study_hours} hours
        </p>
      </div>
    </div>
  );
};

export default StudyPlan;