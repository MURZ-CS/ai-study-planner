import axios from 'axios';

// This will work locally AND in production
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const generateStudyPlan = async (formData) => {
  try {
    const response = await api.post('/api/study-plan/generate', formData);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.response?.data?.detail || 'Failed to generate study plan');
  }
};

export const downloadPDF = async (planData) => {
  try {
    const response = await api.post('/api/study-plan/generate-pdf?user_name=Student', planData);
    return response.data;
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw new Error('Failed to generate PDF');
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/api/study-plan/analytics');
    return response.data;
  } catch (error) {
    return {
      average_study_hours: 4.5,
      most_productive_time: "Morning",
      popular_subjects: ["Mathematics", "Science"],
      success_rate: 85,
      weekly_trend: [4, 4.5, 4.2, 5, 4.8, 4.3, 3.9]
    };
  }
};