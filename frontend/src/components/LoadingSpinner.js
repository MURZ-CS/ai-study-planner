import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center h-96">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
      <p className="text-gray-600 text-lg">AI is creating your personalized study plan...</p>
      <p className="text-gray-500 text-sm mt-2">This may take a few seconds</p>
    </div>
  );
};

export default LoadingSpinner;