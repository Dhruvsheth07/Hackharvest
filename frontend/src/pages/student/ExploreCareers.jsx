import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  Search, Briefcase, BookOpen, Bookmark, Sparkles, 
  Scale, MapPin, SlidersHorizontal, ArrowUpDown
} from 'lucide-react';

const categoriesList = [
  'All',
  'Technology',
  'Healthcare',
  'Engineering',
  'Business',
  'Finance',
  'Design',
  'Law',
  'Science',
  'Arts',
  'Government',
  'Media',
  'Social Services'
];

const ExploreCareers = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('match'); // 'match', 'az', 'za', 'category'
  const [savedIds, setSavedIds] = useState(new Set());
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    fetchCareersAndSaved();
  }, [sortBy, selectedCategory]);

  const fetchCareersAndSaved = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (sortBy) params.sort = sortBy;
      if (searchTerm) params.search = searchTerm;

      const [careersRes, savedRes] = await Promise.all([
        api.get('/careers', { params }),
        api.get('/saved-careers')
      ]);

      setCareers(careersRes.data);
      const savedSet = new Set(savedRes.data.map(s => s.careerId?._id || s.careerId));
      setSavedIds(savedSet);
    } catch (error) {
      console.error('Error fetching careers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCareersAndSaved();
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
      console.error('Error toggling save status:', error);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-primary-600 mb-1">
            <Briefcase className="w-4 h-4 mr-1.5" />
            Career Explorer
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Explore All Careers ({careers.length})
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Search, filter, compare, and learn about 30+ career pathways across every sector.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/student/compare"
            className="inline-flex items-center px-4 py-2 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-colors"
          >
            <Scale className="w-4 h-4 mr-1.5" />
            Open Career Compare
          </Link>
          <Link
            to="/student/roadmaps"
            className="inline-flex items-center px-4 py-2 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold hover:bg-rose-100 transition-colors"
          >
            <MapPin className="w-4 h-4 mr-1.5" />
            Visual Roadmaps
          </Link>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search careers by name, skills, or keywords (e.g. Doctor, AI, Law)..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold transition-all shadow-sm flex-shrink-0"
          >
            Search
          </button>
        </form>

        {/* Categories Pill Bar */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort Selector Bar */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-500">
          <span className="font-medium">Showing {careers.length} career pathways</span>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-semibold text-gray-700">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-50 border border-gray-300 rounded-lg px-2.5 py-1 text-xs font-semibold text-gray-800 outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="match">Profile Match (Highest)</option>
              <option value="az">Alphabetical (A to Z)</option>
              <option value="za">Alphabetical (Z to A)</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>
      </div>

      {/* Careers Grid */}
      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
        </div>
      ) : careers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careers.map((career) => {
            const isSaved = savedIds.has(career._id);
            const matchScore = career.matchScore;

            return (
              <div
                key={career._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-100 transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-md text-[11px] font-bold uppercase tracking-wider">
                      {career.category}
                    </span>

                    {/* Bookmark Icon Button */}
                    <button
                      onClick={() => handleToggleSave(career._id)}
                      disabled={savingId === career._id}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isSaved
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-gray-600'
                      }`}
                      title={isSaved ? 'Remove Bookmark' : 'Bookmark Career'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {career.name}
                  </h3>

                  <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">
                    {career.simpleOverview || career.description}
                  </p>

                  {/* Profile Match Score Pill if present */}
                  {matchScore !== null && matchScore !== undefined && (
                    <div className="inline-flex items-center px-2.5 py-1 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-bold">
                      <Sparkles className="w-3 h-3 mr-1 text-emerald-600" />
                      {matchScore}% Profile Match
                    </div>
                  )}

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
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

                {/* Card Actions Footer */}
                <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex items-center gap-2">
                  <Link
                    to={`/student/careers/${career._id}`}
                    className="flex-1 py-2 px-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold text-center transition-colors flex items-center justify-center shadow-2xs"
                  >
                    <BookOpen className="w-3.5 h-3.5 mr-1" />
                    Explore
                  </Link>

                  <Link
                    to={`/student/roadmaps?career=${career._id}`}
                    className="p-2 bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                    title="View Career Roadmap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  </Link>

                  <Link
                    to={`/student/compare?c1=${career._id}`}
                    className="p-2 bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                    title="Compare with other careers"
                  >
                    <Scale className="w-3.5 h-3.5 text-indigo-600" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center space-y-3">
          <Briefcase className="w-10 h-10 text-gray-400 mx-auto" />
          <h3 className="text-base font-bold text-gray-700">No Careers Found</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Try adjusting your search keywords or switching category filters.
          </p>
        </div>
      )}

    </div>
  );
};

export default ExploreCareers;
