import React, { useState } from 'react';
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

const ChatbotInterface = ({ onPlanGenerated }) => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hi! I'm your AI study assistant. Tell me about your studies, and I'll create a personalized plan! 📚" }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false); // This is used, keep it

  const parseUserIntent = (message) => {
    // Natural language processing for study plan extraction
    const subjects = [];
    const messageLower = message.toLowerCase();
    
    // Simple NLP to extract subjects and exam dates
    const subjectMatches = messageLower.match(/(math|physics|chemistry|biology|history|english|computer)[^.]*?exam on ([^.,]+)/gi);
    
    if (subjectMatches) {
      subjectMatches.forEach(match => {
        const subjectMatch = match.match(/(math|physics|chemistry|biology|history|english|computer)/i);
        const dateMatch = match.match(/\d{1,2}\/\d{1,2}\/\d{4}|\d{4}-\d{2}-\d{2}/);
        
        if (subjectMatch && dateMatch) {
          subjects.push({
            name: subjectMatch[0].charAt(0).toUpperCase() + subjectMatch[0].slice(1),
            exam_date: dateMatch[0],
            difficulty: 5,
            priority: 'medium'
          });
        }
      });
    }
    
    // Extract daily hours
    const hoursMatch = messageLower.match(/(\d+(?:\.\d+)?)\s*hours?/);
    const dailyHours = hoursMatch ? parseFloat(hoursMatch[1]) : 4;
    
    return { subjects, dailyHours };
  };

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    
    // Add user message
    setMessages(prev => [...prev, { type: 'user', text: input }]);
    const userInput = input;
    setInput('');
    setIsProcessing(true);
    
    // Show typing indicator
    setMessages(prev => [...prev, { type: 'typing', text: '...' }]);
    
    try {
      // Parse natural language input
      const { subjects, dailyHours } = parseUserIntent(userInput);
      
      if (subjects.length === 0) {
        setMessages(prev => [
          ...prev.slice(0, -1),
          { type: 'bot', text: "I couldn't understand your subjects. Please try saying something like: 'I need to study Math with exam on 2024-03-20 and Physics with exam on 2024-04-15 for 4 hours daily'" }
        ]);
      } else {
        // Generate plan from parsed data
        const planData = {
          subjects: subjects,
          daily_hours: dailyHours,
          preferred_study_time: 'morning',
          include_breaks: true
        };
        
        // Call API
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/api/study-plan/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(planData)
        });
        
        const plan = await response.json();
        
        setMessages(prev => [
          ...prev.slice(0, -1),
          { type: 'bot', text: "Great! I've created your study plan based on what you told me. Check it out below! 🎉", plan: plan }
        ]);
        
        if (onPlanGenerated) onPlanGenerated(plan);
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [
        ...prev.slice(0, -1),
        { type: 'bot', text: "Sorry, I had trouble creating your plan. Please try again or use the form." }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex flex-col h-[600px]">
      <div className="p-4 border-b dark:border-gray-700">
        <h3 className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
          <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2 text-blue-600" />
          AI Chat Assistant
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Describe your study needs naturally</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => {
          if (msg.type === 'typing') {
            return (
              <div key={idx} className="flex justify-start">
                <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-3 max-w-[70%]">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            );
          }
          
          return (
            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] rounded-lg p-3 ${
                msg.type === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                {msg.plan && (
                  <button 
                    onClick={() => onPlanGenerated(msg.plan)}
                    className="mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition"
                  >
                    View Your Plan →
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="p-4 border-t dark:border-gray-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="e.g., I have Math exam on March 20, Physics on April 15, and can study 4 hours daily"
            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            disabled={isProcessing}
          />
          <button
            onClick={handleSend}
            disabled={isProcessing || !input.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            <PaperAirplaneIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotInterface;