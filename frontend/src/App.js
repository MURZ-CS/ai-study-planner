import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import StudyForm from './components/StudyForm';
import StudyPlan from './components/StudyPlan';
import LoadingSpinner from './components/LoadingSpinner';
import DarkModeToggle from './components/DarkModeToggle';
import StudyAnalytics from './components/StudyAnalytics';
import ChatbotInterface from './components/ChatbotInterface';
import { generateStudyPlan, downloadPDF } from './services/api';
import { DocumentArrowDownIcon, ChatBubbleLeftRightIcon, ChartBarIcon } from '@heroicons/react/24/outline';

function App() {
  const [studyPlan, setStudyPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('form'); // 'form', 'chat', 'analytics'
  // Removed unused showAnalytics and setShowAnalytics

  const handleGeneratePlan = async (formData) => {
    setLoading(true);
    try {
      const plan = await generateStudyPlan(formData);
      setStudyPlan(plan);
      toast.success('Study plan generated successfully! 🎉');
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ 
          behavior: 'smooth' 
        });
      }, 100);
    } catch (error) {
      toast.error(error.message || 'Failed to generate study plan');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!studyPlan) {
      toast.error('Generate a study plan first');
      return;
    }
    
    toast.loading('Generating PDF...', { id: 'pdf' });
    try {
      const pdfData = await downloadPDF(studyPlan);
      // Create download link
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${pdfData.pdf_base64}`;
      link.download = pdfData.filename;
      link.click();
      toast.success('PDF downloaded!', { id: 'pdf' });
    } catch (error) {
      toast.error('Failed to generate PDF', { id: 'pdf' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Toaster position="top-right" />
      <DarkModeToggle />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                AI Study Planner
              </h1>
              <p className="text-lg opacity-90 max-w-2xl">
                Smart, personalized study schedules powered by artificial intelligence
              </p>
            </div>
            {studyPlan && (
              <button
                onClick={handleDownloadPDF}
                className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center"
              >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Download PDF
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="container mx-auto px-4 mt-8">
        <div className="flex space-x-4 border-b dark:border-gray-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab('form')}
            className={`px-4 py-2 font-semibold transition whitespace-nowrap ${
              activeTab === 'form' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 dark:text-gray-400 hover:text-blue-600'
            }`}
          >
            📝 Form Input
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2 font-semibold transition flex items-center whitespace-nowrap ${
              activeTab === 'chat' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 dark:text-gray-400 hover:text-blue-600'
            }`}
          >
            <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
            AI Chat
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 font-semibold transition flex items-center whitespace-nowrap ${
              activeTab === 'analytics' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 dark:text-gray-400 hover:text-blue-600'
            }`}
          >
            <ChartBarIcon className="h-4 w-4 mr-1" />
            Analytics
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input Methods */}
          <div className="space-y-6">
            {activeTab === 'form' && (
              <StudyForm onSubmit={handleGeneratePlan} isLoading={loading} />
            )}
            {activeTab === 'chat' && (
              <ChatbotInterface onPlanGenerated={handleGeneratePlan} />
            )}
            {activeTab === 'analytics' && (
              <StudyAnalytics />
            )}
          </div>
          
          {/* Right Column - Results */}
          <div id="results-section">
            {loading ? (
              <LoadingSpinner />
            ) : (
              studyPlan && <StudyPlan plan={studyPlan} />
            )}
            
            {!studyPlan && !loading && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Ready to ace your exams?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Fill out the form or chat with AI to get your personalized study plan
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;