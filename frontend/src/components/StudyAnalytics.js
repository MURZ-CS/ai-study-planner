import React, { useEffect, useState } from 'react';
import { ChartBarIcon, ArrowTrendingUpIcon, ClockIcon } from '@heroicons/react/24/outline';
import { getAnalytics } from '../services/api';

const StudyAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 animate-pulse">
        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center text-gray-900 dark:text-white">
        <ChartBarIcon className="h-5 w-5 mr-2 text-blue-600" />
        Study Analytics Dashboard
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
          <ClockIcon className="h-8 w-8 mb-2" />
          <p className="text-sm opacity-90">Average Daily Study</p>
          <p className="text-2xl font-bold">{analytics?.average_study_hours || 4.5} hours</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
          <ArrowTrendingUpIcon className="h-8 w-8 mb-2" />
          <p className="text-sm opacity-90">Success Rate</p>
          <p className="text-2xl font-bold">{analytics?.success_rate || 85}%</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90">Best Study Time</p>
          <p className="text-md font-bold">{analytics?.most_productive_time || "Morning"}</p>
        </div>
      </div>
      
      <div>
        <p className="font-semibold mb-2 text-gray-900 dark:text-white">Popular Subjects:</p>
        <div className="flex flex-wrap gap-2">
          {(analytics?.popular_subjects || ["Mathematics", "Physics", "Computer Science"]).map((subject, idx) => (
            <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
              {subject}
            </span>
          ))}
        </div>
      </div>
      
      {/* Weekly trend visualization */}
      <div className="mt-4">
        <p className="font-semibold mb-2 text-gray-900 dark:text-white">Weekly Study Trend:</p>
        <div className="flex items-end space-x-2 h-32">
          {(analytics?.weekly_trend || [4, 4.5, 4.2, 5, 4.8, 4.3, 3.9]).map((hours, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-blue-500 rounded-t transition-all duration-500 hover:bg-blue-600"
                style={{ height: `${(hours / 8) * 100}%` }}
              ></div>
              <span className="text-xs mt-1 text-gray-600 dark:text-gray-400">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyAnalytics;