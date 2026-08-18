import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  Target, CheckCircle2, AlertCircle, BookOpen, Bookmark, 
  Sparkles, Scale, MapPin, Compass 
} from 'lucide-react';

const CareerRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedIds, setSavedIds] = useState(new Set());
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    fetchRecommendationsAndSaved();
  }, []);

  const fetchRecommendationsAndSaved = async () => {
    try {
      setLoading(true);
      const [recRes, savedRes] = await Promise.all([
        api.get('/careers/recommendations'),
        api.get('/saved-careers')
      ]);
      setRecommendations(recRes.data.slice(0, 5));
      const savedSet = new Set(savedRes.data.map(s => s.careerId?._id || s.careerId));
      setSavedIds(savedSet);
    } catch (err) {
      if (err.response?.status === 400) {
        setError("You need to complete your assessment first to generate recommendations.");
      } else {
        setError("Failed to load recommendations. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = async (careerId) => {
    try {
      setSavingId(careerId);
      if (savedIds.has(careerId)) {
        await api.delete(`/saved-careers/${careerId}`);
        const next = new Set(savedIds);
        next.delete(careerId);
        setSavedIds(next);
      } else {
        await api.post('/saved-careers', { careerId });
        const next = new Set(savedIds);
        next.add(careerId);
        setSavedIds(next);
      }
    } catch (error) {
      console.error('Error toggling save:', error);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center max-w-lg mx-auto my-12 space-y-4">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">{error}</h2>
        <p className="text-sm text-gray-500">
          Take the 15-minute Interest Discovery & Aptitude test to unlock your customized career compatibility profile.
        </p>
        <Link
          to="/student/discover"
          className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm"
        >
          <Compass className="w-4 h-4 mr-2" />
          Take Assessment Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 border-l-4 border-primary-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-primary-600 mb-1">
            <Sparkles className="w-4 h-4 mr-1.5" />
            Top Recommendations
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 flex items-center">
            Your Top 5 Career Matches
          </h1>
          <p className="text-gray-600 text-sm mt-1 max-w-2xl leading-relaxed">
            Derived from your combined aptitude, interests, and profile match. These are neutral compatibility indicators, not rigid predictions of future success.
          </p>
        </div>

        <Link
          to="/student/explore"
          className="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-colors flex-shrink-0"
        >
          <Compass className="w-4 h-4 mr-1.5" />
          Browse All 30+ Careers
        </Link>
      </div>

      {/* Recommended Career Cards */}
      <div className="space-y-6">
        {recommendations.map((rec, index) => {
          const career = rec.career;
          const isSaved = savedIds.has(career._id);

          return (
            <div
              key={career._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all overflow-hidden flex flex-col md:flex-row"
            >
              {/* Left Score Column */}
              <div className="bg-gradient-to-br from-primary-50 via-indigo-50 to-white border-b md:border-b-0 md:border-r border-gray-100 p-6 md:w-1/3 flex flex-col items-center justify-center text-center">
                <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-4 border-primary-200 bg-white mb-3 shadow-2xs">
                  <span className="text-2xl font-black text-primary-700">{rec.matchScore}%</span>
                  <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="46" fill="transparent" stroke="#2563eb" strokeWidth="6" strokeDasharray={`${rec.matchScore * 2.89} 289`} />
                  </svg>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 mb-0.5">
                  Recommendation #{index + 1}
                </span>
                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                  {career.name}
                </h3>
                <span className="inline-block mt-2 px-3 py-0.5 bg-white border border-primary-200 text-primary-800 rounded-full text-xs font-semibold">
                  {career.category}
                </span>
              </div>

              {/* Right Content Column */}
              <div className="p-6 md:w-2/3 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-4">
                    {career.simpleOverview || career.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Why this matches you */}
                    <div className="bg-green-50/60 p-4 rounded-xl border border-green-100">
                      <h4 className="text-xs font-bold text-green-900 uppercase tracking-wide mb-2 flex items-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600 mr-1.5" />
                        Why this matches you:
                      </h4>
                      <ul className="space-y-1.5">
                        {rec.reasons?.map((reason, i) => (
                          <li key={i} className="text-xs text-green-800 flex items-start">
                            <span className="text-green-600 mr-1.5 font-bold">✓</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Areas to improve */}
                    <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-100">
                      <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide mb-2 flex items-center">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600 mr-1.5" />
                        Areas to develop:
                      </h4>
                      <ul className="space-y-1.5">
                        {rec.improveAreas?.length > 0 ? (
                          rec.improveAreas.map((area, i) => (
                            <li key={i} className="text-xs text-amber-800 flex items-start">
                              <span className="text-amber-500 mr-1.5 font-bold">•</span>
                              <span>{area}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-xs text-amber-800 italic">No major skill gaps identified.</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Key Skills */}
                  {career.skills?.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">Skills:</span>
                      {career.skills.map((sk, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[11px] font-medium">
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
                  <Link
                    to={`/student/careers/${career._id}`}
                    className="flex-1 py-2 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold text-center transition-colors flex items-center justify-center shadow-2xs"
                  >
                    <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                    Explore Career & Roadmap
                  </Link>

                  <Link
                    to={`/student/compare?c1=${career._id}`}
                    className="py-2 px-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold transition-colors flex items-center"
                    title="Compare with other careers"
                  >
                    <Scale className="w-3.5 h-3.5 mr-1 text-indigo-600" />
                    Compare
                  </Link>

                  <button
                    onClick={() => handleToggleSave(career._id)}
                    disabled={savingId === career._id}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors flex items-center ${
                      isSaved
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 mr-1 ${isSaved ? 'fill-amber-500 text-amber-500' : 'text-gray-400'}`} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default CareerRecommendations;
