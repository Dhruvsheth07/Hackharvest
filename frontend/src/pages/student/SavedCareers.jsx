import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Bookmark, Trash2, BookOpen, Scale, MapPin, Sparkles, Compass, AlertCircle } from 'lucide-react';

const SavedCareers = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedCareers();
  }, []);

  const fetchSavedCareers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/saved-careers');
      setSavedItems(data);
    } catch (error) {
      console.error('Error fetching saved careers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (savedId, careerId) => {
    try {
      await api.delete(`/saved-careers/${savedId || careerId}`);
      setSavedItems(prev => prev.filter(item => item._id !== savedId && item.careerId?._id !== careerId));
    } catch (error) {
      console.error('Error removing saved career:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">
            <Bookmark className="w-4 h-4 mr-1.5 fill-amber-500 text-amber-500" />
            Your Shortlist
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Saved Careers ({savedItems.length})
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Keep track of career pathways you are interested in exploring further or comparing.
          </p>
        </div>

        <Link
          to="/student/explore"
          className="inline-flex items-center px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex-shrink-0"
        >
          <Compass className="w-4 h-4 mr-1.5" />
          Explore More Careers
        </Link>
      </div>

      {/* Saved Careers Grid */}
      {savedItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((item) => {
            const career = item.careerId;
            if (!career) return null;

            return (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200/80 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md text-[11px] font-bold uppercase tracking-wider">
                      {career.category}
                    </span>
                    <button
                      onClick={() => handleRemove(item._id, career._id)}
                      className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
                    {career.name}
                  </h3>

                  <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
                    {career.simpleOverview || career.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {career.skills?.slice(0, 3).map((sk, i) => (
                      <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[11px] font-medium">
                        {sk}
                      </span>
                    ))}
                    {career.skills?.length > 3 && (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[11px]">
                        +{career.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/student/careers/${career._id}`}
                    className="flex-1 py-2 px-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs font-bold text-center transition-colors flex items-center justify-center"
                  >
                    <BookOpen className="w-3.5 h-3.5 mr-1" />
                    View Details
                  </Link>

                  <Link
                    to={`/student/roadmaps?career=${career._id}`}
                    className="p-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg text-xs font-bold transition-colors"
                    title="View Roadmap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  </Link>

                  <Link
                    to={`/student/compare?c1=${career._id}`}
                    className="p-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg text-xs font-bold transition-colors"
                    title="Compare"
                  >
                    <Scale className="w-3.5 h-3.5 text-indigo-600" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">No Saved Careers Yet</h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            You haven't bookmarked any careers. Browse through our database and bookmark careers you want to research or compare later!
          </p>
          <Link
            to="/student/explore"
            className="inline-flex items-center px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm"
          >
            <Compass className="w-4 h-4 mr-2" />
            Explore 30+ Careers Now
          </Link>
        </div>
      )}

    </div>
  );
};

export default SavedCareers;
