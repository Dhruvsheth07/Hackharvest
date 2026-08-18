import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  Bot, Send, User, Sparkles, Target, Brain, Trash2, 
  BookOpen, Compass, AlertCircle, CheckCircle2, ChevronRight, MessageSquare
} from 'lucide-react';

const suggestedPrompts = [
  "Which careers suit me?",
  "I like biology but don't want to become a doctor.",
  "Can I become a software engineer if my maths is weak?",
  "What should I study after Class 10?",
  "Show me alternative paths.",
  "Help me compare engineering and design."
];

const AICounsellor = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [studentSummary, setStudentSummary] = useState(null);
  const [allCareers, setAllCareers] = useState([]);
  const [selectedCareerId, setSelectedCareerId] = useState('');

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    fetchConversationAndProfile();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const fetchConversationAndProfile = async () => {
    try {
      setInitialLoading(true);
      const [convRes, careersRes] = await Promise.all([
        api.get('/ai/conversation'),
        api.get('/careers')
      ]);

      setStudentSummary(convRes.data.studentSummary);
      setAllCareers(careersRes.data);

      const serverMessages = convRes.data.conversation?.messages || [];
      if (serverMessages.length === 0) {
        // Provide standard welcome greeting if conversation is new
        setMessages([
          {
            role: 'assistant',
            content: `Hi! I'm your AI Career Counsellor 👋\n\nI know your assessment results and interests, so I can help you explore careers, understand career paths, and make an informed decision.\n\nWhat would you like to explore?`,
            timestamp: new Date()
          }
        ]);
      } else {
        setMessages(serverMessages);
      }

      if (convRes.data.conversation?.selectedCareer) {
        setSelectedCareerId(convRes.data.conversation.selectedCareer._id || convRes.data.conversation.selectedCareer);
      }
    } catch (error) {
      console.error('Error fetching counselling session:', error);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsg = {
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/counsellor', {
        message: text,
        selectedCareerId: selectedCareerId || null
      });

      const assistantMsg = {
        role: 'assistant',
        content: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Error in chat response:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "I apologize, but I encountered a momentary connection issue. Please try asking again!",
          timestamp: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (window.confirm("Do you want to reset your conversation history with your career counsellor?")) {
      try {
        await api.delete('/ai/conversation');
        setMessages([
          {
            role: 'assistant',
            content: `Hi! I'm your AI Career Counsellor 👋\n\nI know your assessment results and interests, so I can help you explore careers, understand career paths, and make an informed decision.\n\nWhat would you like to explore?`,
            timestamp: new Date()
          }
        ]);
      } catch (error) {
        console.error('Error resetting chat:', error);
      }
    }
  };

  if (initialLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const aptitude = studentSummary?.aptitudeScores;
  const topInterest = Object.keys(studentSummary?.interestScores || {})[0] || 'Technology';

  return (
    <div className="max-w-7xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-primary-600 mb-1">
            <Sparkles className="w-4 h-4 mr-1.5" />
            Supportive AI Advisory
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 flex items-center">
            AI Career Counsellor
          </h1>
          <p className="text-gray-500 text-xs md:text-sm mt-0.5">
            Personalized, student-friendly guidance connected to your actual aptitude scores and interest profile.
          </p>
        </div>

        <button
          onClick={handleClearChat}
          className="inline-flex items-center px-3.5 py-2 bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 border border-gray-200 rounded-xl text-xs font-semibold transition-colors self-start md:self-auto"
          title="Reset conversation"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1.5" />
          Reset Chat
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-250px)] min-h-[600px]">
        
        {/* Left Column: My Career Profile Panel */}
        <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between overflow-y-auto space-y-6">
          
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Student Profile
              </span>
              <h2 className="text-lg font-bold text-gray-900 flex items-center mt-0.5">
                <Brain className="w-4 h-4 mr-1.5 text-primary-600" />
                My Career Profile
              </h2>
            </div>

            {/* Aptitude Scores Breakdown */}
            {aptitude ? (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2.5">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Aptitude Results
                </h3>
                <div className="space-y-2">
                  {[
                    { label: 'Logical Reasoning', val: aptitude.Logical, color: 'bg-indigo-500' },
                    { label: 'Numerical Ability', val: aptitude.Numerical, color: 'bg-blue-500' },
                    { label: 'Verbal Ability', val: aptitude.Verbal, color: 'bg-teal-500' },
                    { label: 'Spatial Reasoning', val: aptitude.Spatial, color: 'bg-purple-500' }
                  ].map((item) => (
                    <div key={item.label} className="text-xs space-y-0.5">
                      <div className="flex justify-between font-medium text-gray-700">
                        <span>{item.label}</span>
                        <span className="font-bold text-gray-900">{item.val}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className={`${item.color} h-1.5 rounded-full`} style={{ width: `${item.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-800">
                <p className="font-semibold">Assessment Pending</p>
                <p className="mt-1">Complete your assessment to unlock fully tailored aptitude responses.</p>
                <Link to="/student/discover" className="block text-primary-600 font-bold mt-1.5 underline">
                  Take Assessment →
                </Link>
              </div>
            )}

            {/* Top Interest Indicator */}
            <div className="p-3.5 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 rounded-xl text-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-purple-700 uppercase">Primary Interest</span>
                <p className="text-sm font-bold text-purple-900">{topInterest}</p>
              </div>
              <span className="px-2.5 py-1 bg-purple-200 text-purple-800 rounded-lg font-bold text-[10px] uppercase">
                High
              </span>
            </div>

            {/* Top Recommended Careers */}
            {studentSummary?.topRecommendations?.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center">
                  <Target className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  Top Matched Careers
                </span>
                <div className="space-y-1.5">
                  {studentSummary.topRecommendations.map((rec) => (
                    <button
                      key={rec.career._id}
                      onClick={() => handleSendMessage(`Tell me about becoming a ${rec.career.name}`)}
                      className="w-full p-2.5 bg-gray-50 hover:bg-primary-50 border border-gray-200 hover:border-primary-200 rounded-xl text-left flex items-center justify-between transition-colors group"
                    >
                      <div>
                        <p className="text-xs font-bold text-gray-900 group-hover:text-primary-700">
                          {rec.career.name}
                        </p>
                        <span className="text-[10px] text-gray-500">{rec.career.category}</span>
                      </div>
                      <span className="text-xs font-bold text-primary-600">
                        {rec.matchScore}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specific Career Focus Context Dropdown */}
            <div className="pt-2 border-t border-gray-100">
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                Discuss Specific Career Context
              </label>
              <select
                value={selectedCareerId}
                onChange={(e) => setSelectedCareerId(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-semibold text-gray-800 outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="">General Counselling (All Fields)</option>
                {allCareers.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-400 italic leading-snug">
            Your counsellor answers using your live test scores, interests, and our career knowledge base.
          </div>
        </div>

        {/* Right Column: Chat Window */}
        <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between overflow-hidden">
          
          {/* Chat Header */}
          <div className="px-6 py-3.5 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">CareerPath AI Assistant</h3>
                <span className="inline-flex items-center text-[10px] text-emerald-600 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                  Online • Supportive Secondary Advisor
                </span>
              </div>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, idx) => {
              const isAssistant = msg.role === 'assistant';

              return (
                <div
                  key={idx}
                  className={`flex items-start gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed shadow-2xs ${
                      isAssistant
                        ? 'bg-slate-50 border border-slate-200 text-slate-800 whitespace-pre-wrap'
                        : 'bg-primary-600 text-white font-medium'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {!isAssistant && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-gray-500 flex items-center space-x-2">
                  <span className="animate-pulse">Thinking and analyzing your profile...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts Pills */}
          <div className="px-6 py-2 bg-slate-50/80 border-t border-gray-100 overflow-x-auto flex gap-2 no-scrollbar">
            {suggestedPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt)}
                disabled={loading}
                className="px-3 py-1.5 bg-white hover:bg-primary-50 border border-gray-200 hover:border-primary-200 text-gray-700 hover:text-primary-700 rounded-lg text-xs font-medium whitespace-nowrap transition-colors shadow-2xs flex-shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask anything about streams, careers, skills, or subjects..."
                disabled={loading}
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-xs md:text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || loading}
                className="px-5 py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-40 text-white rounded-xl font-bold text-xs md:text-sm transition-all shadow-sm flex items-center justify-center flex-shrink-0"
              >
                <Send className="w-4 h-4 mr-1.5" />
                Send
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AICounsellor;
