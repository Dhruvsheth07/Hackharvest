import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  Scale, Plus, X, ArrowLeft, Target, BookOpen, Layers, 
  GitFork, Briefcase, TrendingUp, AlertCircle, Sparkles, Check
} from 'lucide-react';

const CompareCareers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allCareers, setAllCareers] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/careers');
        setAllCareers(data);

        const c1 = searchParams.get('c1');
        const c2 = searchParams.get('c2');
        const c3 = searchParams.get('c3');

        const initial = [];
        if (c1 && data.some(c => c._id === c1)) initial.push(c1);
        if (c2 && data.some(c => c._id === c2)) initial.push(c2);
        if (c3 && data.some(c => c._id === c3)) initial.push(c3);

        // If no or only 1 career specified in URL, pick sensible defaults
        if (initial.length === 0 && data.length >= 2) {
          initial.push(data[0]._id, data[1]._id);
        } else if (initial.length === 1 && data.length >= 2) {
          const second = data.find(c => c._id !== initial[0]);
          if (second) initial.push(second._id);
        }

        setSelectedIds(initial);
      } catch (error) {
        console.error('Error fetching careers for comparison:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCareers();
  }, []);

  const updateSelected = (index, newId) => {
    const updated = [...selectedIds];
    updated[index] = newId;
    setSelectedIds(updated);
    syncUrlParams(updated);
  };

  const addSlot = () => {
    if (selectedIds.length < 3) {
      const unused = allCareers.find(c => !selectedIds.includes(c._id));
      if (unused) {
        const updated = [...selectedIds, unused._id];
        setSelectedIds(updated);
        syncUrlParams(updated);
      }
    }
  };

  const removeSlot = (index) => {
    if (selectedIds.length > 2) {
      const updated = selectedIds.filter((_, i) => i !== index);
      setSelectedIds(updated);
      syncUrlParams(updated);
    }
  };

  const syncUrlParams = (ids) => {
    const params = {};
    if (ids[0]) params.c1 = ids[0];
    if (ids[1]) params.c2 = ids[1];
    if (ids[2]) params.c3 = ids[2];
    setSearchParams(params);
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const comparedCareers = selectedIds.map(id => allCareers.find(c => c._id === id)).filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            <Scale className="w-4 h-4 mr-1.5" />
            Objective Matrix
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Compare Career Paths
          </h1>
          <p className="text-gray-600 text-sm mt-1 max-w-2xl">
            Evaluate 2 or 3 careers side-by-side across skill sets, education routes, growth, and requirements. All comparisons are neutral guidance.
          </p>
        </div>

        {selectedIds.length < 3 && (
          <button
            onClick={addSlot}
            className="inline-flex items-center px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex-shrink-0"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Add 3rd Career
          </button>
        )}
      </div>

      {/* Selectors Bar */}
      <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-4`}>
        {comparedCareers.map((c, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Career Slot #{idx + 1}
              </span>
              {selectedIds.length > 2 && (
                <button
                  onClick={() => removeSlot(idx)}
                  className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                  title="Remove from comparison"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              value={c._id}
              onChange={(e) => updateSelected(idx, e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm font-bold text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              {allCareers.map(opt => (
                <option key={opt._id} value={opt._id}>
                  {opt.name} ({opt.category})
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Side-by-Side Comparison Table / Matrix */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
        
        {/* Row 1: Profile Match Score */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <Sparkles className="w-4 h-4 mr-1.5 text-primary-600" />
            Your Personalized Profile Match
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="p-4 rounded-xl bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-100 text-center">
                <span className="text-2xl md:text-3xl font-black text-primary-700">
                  {c.matchScore !== undefined && c.matchScore !== null ? `${c.matchScore}%` : 'Assessment Needed'}
                </span>
                <span className="block text-xs font-bold text-gray-800 mt-1">{c.name}</span>
                <span className="text-[11px] text-gray-500">{c.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Overview */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <BookOpen className="w-4 h-4 mr-1.5 text-blue-600" />
            About the Career
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="text-xs md:text-sm text-gray-700 leading-relaxed space-y-2">
                <p className="font-semibold text-gray-900">{c.name}</p>
                <p className="text-gray-600">{c.simpleOverview || c.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Key Skills */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <Layers className="w-4 h-4 mr-1.5 text-indigo-600" />
            Required Skill Sets
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="flex flex-wrap gap-1.5">
                {c.skills?.map((sk, i) => (
                  <span key={i} className="px-2.5 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md text-xs font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 4: Recommended School Subjects */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <BookOpen className="w-4 h-4 mr-1.5 text-purple-600" />
            Key School Subjects (Class 9-12)
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="flex flex-wrap gap-1.5">
                {c.requiredSubjects?.map((sub, i) => (
                  <span key={i} className="px-2.5 py-1 bg-purple-50 border border-purple-100 text-purple-700 rounded-md text-xs font-medium">
                    {sub}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 5: Aptitude Requirements */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <Target className="w-4 h-4 mr-1.5 text-emerald-600" />
            Target Aptitude Profile (Out of 100)
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="space-y-2 text-xs">
                {['Numerical', 'Logical', 'Verbal', 'Spatial'].map((aptKey) => {
                  const val = c.requiredAptitude?.[aptKey] || 0;
                  return (
                    <div key={aptKey} className="space-y-1">
                      <div className="flex justify-between font-medium text-gray-700">
                        <span>{aptKey}</span>
                        <span className="font-bold">{val}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${val}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Row 6: Education & Alternative Routes */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <GitFork className="w-4 h-4 mr-1.5 text-primary-600" />
            Primary Education Pathway
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="text-xs text-gray-700 space-y-2">
                {c.educationRoutes?.map((r, i) => (
                  <div key={i} className="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                    {r}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 7: Work Areas */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <Briefcase className="w-4 h-4 mr-1.5 text-teal-600" />
            Work Areas / Industry Sectors
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="flex flex-wrap gap-1.5">
                {c.workAreas?.map((wa, i) => (
                  <span key={i} className="px-2.5 py-1 bg-teal-50 border border-teal-100 text-teal-800 rounded-md text-xs font-medium">
                    {wa}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 8: Career Growth */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1.5 text-blue-600" />
            Career Growth Hierarchy
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="space-y-1.5 text-xs text-gray-700">
                {c.growthStages?.map((stg, i) => (
                  <div key={i} className="flex items-center text-xs">
                    <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold inline-flex items-center justify-center mr-2">
                      {i + 1}
                    </span>
                    <span className="font-medium text-gray-800">{stg}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 9: Challenges & Key Considerations */}
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1.5 text-orange-500" />
            Key Considerations & Challenges
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <ul key={c._id} className="space-y-1.5 text-xs text-gray-600">
                {c.challenges?.map((ch, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-orange-400 mr-1.5 font-bold">•</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Actions Row */}
        <div className="p-6 bg-gray-50/70">
          <div className={`grid grid-cols-1 md:grid-cols-${comparedCareers.length} gap-6`}>
            {comparedCareers.map((c) => (
              <div key={c._id} className="space-y-2">
                <Link
                  to={`/student/careers/${c._id}`}
                  className="block text-center py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  View {c.name} Profile →
                </Link>
                <Link
                  to={`/student/roadmaps?career=${c._id}`}
                  className="block text-center py-2 px-4 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-xs font-semibold transition-all"
                >
                  View Roadmap
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default CompareCareers;
