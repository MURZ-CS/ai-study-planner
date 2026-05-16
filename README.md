# 🎓 AI Study Planner Assistant

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)

An AI-powered study planner that generates personalized daily schedules, revision plans, and subject prioritization based on exam dates, difficulty levels, and available study time.

## ✨ Features

- 🤖 **AI-Powered Planning**: Uses GPT to create optimized study schedules
- 📅 **Smart Prioritization**: Automatically prioritizes subjects based on exam dates and difficulty
- 🎯 **Personalized Schedules**: Adapts to your available study hours and preferences
- 🔄 **Revision Strategy**: Implements spaced repetition principles
- 💡 **AI Insights**: Get strategic recommendations for better learning
- 📱 **Responsive Design**: Works perfectly on desktop and mobile

## 🏗️ Architecture

### Backend (FastAPI)
- RESTful API with automatic OpenAPI documentation
- Pydantic models for request/response validation
- Modular structure (routes, services, models)
- CORS configured for frontend integration

### Frontend (React + Tailwind)
- Modern, responsive UI components
- Real-time form validation
- Loading states and error handling
- Smooth animations and transitions

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 16+
- OpenAI API key

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-study-planner.git
cd ai-study-planner