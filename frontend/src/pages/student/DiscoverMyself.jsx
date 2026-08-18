import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

const DiscoverMyself = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await api.get('/assessments/interest-questions');
        setQuestions(data);
        
        // Load any previously saved answers from local storage
        const saved = JSON.parse(localStorage.getItem('interestAnswers') || '{}');
        setAnswers(saved);
        
        setLoading(false);
      } catch (error) {
        console.error('Failed to load questions', error);
      }
    };
    fetchQuestions();
  }, []);

  const handleSelect = (categoryId) => {
    const newAnswers = { ...answers, [questions[currentIndex]._id]: categoryId };
    setAnswers(newAnswers);
    localStorage.setItem('interestAnswers', JSON.stringify(newAnswers));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleComplete = () => {
    // Navigate to Aptitude Test
    navigate('/student/test');
  };

  if (loading) return <div className="flex justify-center items-center h-full">Loading...</div>;
  if (!questions.length) return <div>No questions found.</div>;

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Interest Discovery</h2>
        <p className="mt-2 text-gray-500">Discover what activities resonate with you most.</p>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        {/* Progress Bar */}
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <span className="text-sm font-medium text-gray-500">Question {currentIndex + 1} of {questions.length}</span>
          <div className="w-1/2 bg-gray-200 rounded-full h-2.5">
            <div className="bg-primary-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-xl font-medium text-gray-900 mb-6">{currentQ.question}</h3>
          
          <div className="space-y-4">
            {currentQ.options.map((option, idx) => {
              const isSelected = answers[currentQ._id] === option.category;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(option.category)}
                  className={`w-full text-left px-6 py-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between ${
                    isSelected 
                      ? 'border-primary-500 bg-primary-50 text-primary-700' 
                      : 'border-gray-200 hover:border-primary-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <span className="font-medium">{option.text}</span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-primary-500" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-8 py-5 bg-gray-50 border-t border-gray-200 flex justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
              currentIndex === 0 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </button>
          
          {isLastQuestion ? (
            <button
              onClick={handleComplete}
              disabled={!answers[currentQ._id]}
              className={`flex items-center px-6 py-2 text-sm font-medium rounded-md text-white ${
                !answers[currentQ._id] 
                  ? 'bg-primary-300 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 shadow-sm'
              }`}
            >
              Proceed to Aptitude Test
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!answers[currentQ._id]}
              className={`flex items-center px-6 py-2 text-sm font-medium rounded-md text-white ${
                !answers[currentQ._id] 
                  ? 'bg-primary-300 cursor-not-allowed' 
                  : 'bg-primary-600 hover:bg-primary-700 shadow-sm'
              }`}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscoverMyself;
