import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Clock, Flag, CheckCircle, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';

const AptitudeTest = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [reviewMarked, setReviewMarked] = useState(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await api.get('/assessments/aptitude-questions');
        setQuestions(data);
        
        // Load saved state if any (not strictly required, but good practice)
        const savedAns = JSON.parse(localStorage.getItem('aptitudeAnswers') || '{}');
        setAnswers(savedAns);
        
        setLoading(false);
      } catch (error) {
        console.error('Failed to load aptitude questions', error);
      }
    };
    fetchQuestions();

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinalSubmit(); // auto submit on timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  const handleSelect = (ans) => {
    const qId = questions[currentIndex]._id;
    const newAnswers = { ...answers, [qId]: ans };
    setAnswers(newAnswers);
    localStorage.setItem('aptitudeAnswers', JSON.stringify(newAnswers));
  };

  const toggleReview = () => {
    const qId = questions[currentIndex]._id;
    const newReview = new Set(reviewMarked);
    if (newReview.has(qId)) {
      newReview.delete(qId);
    } else {
      newReview.add(qId);
    }
    setReviewMarked(newReview);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleFinalSubmit = async () => {
    try {
      const interestSaved = JSON.parse(localStorage.getItem('interestAnswers') || '{}');
      
      const interestAnswers = Object.keys(interestSaved).map(qId => ({
        questionId: qId,
        selectedCategory: interestSaved[qId]
      }));

      const aptitudeSubmit = Object.keys(answers).map(qId => ({
        questionId: qId,
        selectedAnswer: answers[qId]
      }));

      await api.post('/assessments/submit', {
        interestAnswers,
        aptitudeAnswers: aptitudeSubmit
      });

      // Clear local storage after success
      localStorage.removeItem('interestAnswers');
      localStorage.removeItem('aptitudeAnswers');
      
      navigate('/student/results');
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to submit assessment. Please try again.');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-full">Loading...</div>;
  if (!questions.length) return <div>No questions found.</div>;

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-6xl mx-auto py-6 h-full">
      
      {/* Main Question Area */}
      <div className="flex-1 flex flex-col bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <div>
            <span className="text-sm font-bold text-primary-700 bg-primary-100 px-3 py-1 rounded-full uppercase tracking-wider">
              {currentQ.category}
            </span>
            <span className="ml-4 text-sm font-medium text-gray-500">Question {currentIndex + 1}</span>
          </div>
          <div className="flex items-center text-rose-600 font-mono text-lg font-bold">
            <Clock className="w-5 h-5 mr-2" />
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          <h3 className="text-xl font-medium text-gray-900 mb-8">{currentQ.question}</h3>
          
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = answers[currentQ._id] === option;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left px-6 py-4 rounded-lg border-2 transition-all flex items-center ${
                    isSelected 
                      ? 'border-primary-500 bg-primary-50 text-primary-800' 
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                    isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                  }`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className="font-medium text-lg">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-200 disabled:opacity-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Previous
          </button>
          
          <button
            onClick={toggleReview}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md border ${
              reviewMarked.has(currentQ._id) ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Flag className={`w-4 h-4 mr-2 ${reviewMarked.has(currentQ._id) ? 'fill-orange-500 text-orange-500' : ''}`} /> 
            {reviewMarked.has(currentQ._id) ? 'Marked for Review' : 'Mark for Review'}
          </button>

          {currentIndex === questions.length - 1 ? (
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center px-6 py-2 text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
            >
              Submit Test <CheckCircle className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
              className="flex items-center px-6 py-2 text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              Next <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar Navigation Palette */}
      <div className="w-full lg:w-72 bg-white shadow rounded-lg p-4 flex flex-col max-h-[calc(100vh-200px)]">
        <h3 className="text-sm font-bold text-gray-900 uppercase mb-4">Question Palette</h3>
        <div className="grid grid-cols-5 gap-2 overflow-y-auto pr-2 pb-4">
          {questions.map((q, idx) => {
            const isAns = !!answers[q._id];
            const isRev = reviewMarked.has(q._id);
            const isCurr = currentIndex === idx;
            
            let bg = 'bg-gray-100 text-gray-600'; // Unanswered
            if (isAns) bg = 'bg-green-100 text-green-700 border-green-300';
            if (isRev) bg = 'bg-orange-100 text-orange-700 border-orange-300';
            if (isAns && isRev) bg = 'bg-blue-100 text-blue-700 border-blue-300';
            
            return (
              <button
                key={q._id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-10 rounded text-sm font-medium border flex items-center justify-center transition-all ${bg} ${
                  isCurr ? 'ring-2 ring-primary-500 ring-offset-1' : ''
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        
        <div className="mt-auto pt-4 border-t space-y-2 text-xs text-gray-600">
          <div className="flex items-center"><div className="w-3 h-3 rounded bg-green-100 border border-green-300 mr-2"></div> Answered</div>
          <div className="flex items-center"><div className="w-3 h-3 rounded bg-orange-100 border border-orange-300 mr-2"></div> Marked for Review</div>
          <div className="flex items-center"><div className="w-3 h-3 rounded bg-gray-100 border mr-2"></div> Not Visited / Unanswered</div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="mt-6 w-full py-2 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800"
        >
          Submit Test
        </button>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mx-auto mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-center text-gray-900 mb-2">Submit Final Assessment?</h3>
            <p className="text-center text-gray-500 mb-6">
              You have answered {answeredCount} out of {questions.length} questions. Once submitted, you cannot change your answers.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleFinalSubmit}
                className="flex-1 py-2 px-4 bg-primary-600 text-white rounded-md hover:bg-primary-700 font-medium"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AptitudeTest;
