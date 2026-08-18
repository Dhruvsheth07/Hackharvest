import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  MapPin, CheckCircle2, ArrowRight, BookOpen, Layers, 
  Sparkles, Search, Compass, ChevronDown, ChevronUp, Scale
} from 'lucide-react';

const CareerRoadmap = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const careerParam = searchParams.get('career');

  const [careers, setCareers] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeStage, setActiveStage] = useState(0);
  const [completedMilestones, setCompletedMilestones] = useState({});

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/careers');
        setCareers(data);

        if (careerParam) {
          const matched = data.find(c => c._id === careerParam);
          if (matched) setSelectedCareer(matched);
          else if (data.length > 0) setSelectedCareer(data[0]);
        } else if (data.length > 0) {
          setSelectedCareer(data[0]);
        }
      } catch (error) {
        console.error('Error loading roadmaps:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCareers();
  }, [careerParam]);

  const handleCareerChange = (careerId) => {
    setSearchParams({ career: careerId });
    const chosen = careers.find(c => c._id === careerId);
    if (chosen) {
      setSelectedCareer(chosen);
      setActiveStage(0);
    }
  };

  const toggleMilestone = (milestoneKey) => {
    setCompletedMilestones(prev => ({
      ...prev,
      [milestoneKey]: !prev[milestoneKey]
    }));
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const roadmapStages = selectedCareer?.structuredRoadmap || [];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center text-xs font-bold uppercase tracking-wider text-primary-600 mb-1">
            <Compass className="w-4 h-4 mr-1.5" />
            Visual Action Plan
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Career Roadmaps
          </h1>
          <p className="text-gray-600 text-sm mt-1 max-w-xl">
            Explore step-by-step academic and skill milestones from secondary school all the way to senior leadership roles.
          </p>
        </div>

        {/* Career Selector Dropdown */}
        <div className="w-full md:w-72">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
            Select Career Path
          </label>
          <select
            value={selectedCareer?._id || ''}
            onChange={(e) => handleCareerChange(e.target.value)}
            className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none shadow-sm"
          >
            {careers.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} ({c.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedCareer && (
        <>
          {/* Active Career Overview Card */}
          <div className="bg-gradient-to-r from-primary-900 via-indigo-900 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-white/10 text-primary-200 border border-white/20 rounded-full text-xs font-bold uppercase">
                {selectedCareer.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-black">
                {selectedCareer.name} Roadmap
              </h2>
              <p className="text-indigo-200 text-sm max-w-2xl">
                {selectedCareer.simpleOverview || selectedCareer.description}
              </p>
            </div>

            <div className="flex gap-3 flex-shrink-0">
              <Link
                to={`/student/careers/${selectedCareer._id}`}
                className="px-4 py-2 bg-white text-slate-900 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-100 transition-colors shadow-sm flex items-center"
              >
                <BookOpen className="w-4 h-4 mr-1.5" />
                Full Details
              </Link>
              <Link
                to={`/student/compare?c1=${selectedCareer._id}`}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs md:text-sm font-bold transition-colors flex items-center"
              >
                <Scale className="w-4 h-4 mr-1.5" />
                Compare
              </Link>
            </div>
          </div>

          {/* Roadmap Stage Navigation Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {roadmapStages.map((stageItem, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-3 rounded-xl text-left border transition-all text-xs font-medium flex flex-col justify-between ${
                  activeStage === idx
                    ? 'bg-primary-600 text-white border-primary-600 shadow-sm ring-2 ring-primary-300'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider ${activeStage === idx ? 'text-primary-100' : 'text-gray-400'}`}>
                  Stage {idx + 1}
                </span>
                <span className="font-bold line-clamp-1 mt-1">{stageItem.stage}</span>
              </button>
            ))}
          </div>

          {/* Active Stage Detailed Breakdown */}
          {roadmapStages[activeStage] && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-gray-100 gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-md uppercase tracking-wide">
                    {roadmapStages[activeStage].stage}
                  </span>
                  <h3 className="text-2xl font-black text-gray-900 mt-1">
                    {roadmapStages[activeStage].title}
                  </h3>
                </div>
                <div className="text-xs text-gray-500">
                  Stage {activeStage + 1} of {roadmapStages.length}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Subjects & Core Focus */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1.5 text-slate-600" />
                    Recommended Subjects / Academic Modules
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {roadmapStages[activeStage].subjects?.map((sub, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold shadow-2xs">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills to Build */}
                <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100">
                  <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-2 flex items-center">
                    <Layers className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
                    Core Skills to Develop
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {roadmapStages[activeStage].skills?.map((sk, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-indigo-200 text-indigo-800 rounded-lg text-xs font-semibold shadow-2xs">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Suggested Activities */}
              {roadmapStages[activeStage].activities?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-amber-500" />
                    Suggested Practical Activities
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {roadmapStages[activeStage].activities.map((act, i) => (
                      <div key={i} className="p-3.5 bg-amber-50/40 border border-amber-200/60 rounded-xl text-xs text-amber-900 flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 mr-2.5 flex-shrink-0" />
                        <span className="leading-relaxed font-medium">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Milestones Checklist */}
              {roadmapStages[activeStage].milestones?.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h4 className="text-sm font-bold text-emerald-900 uppercase tracking-wide flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600" />
                    Key Milestones Checklist
                  </h4>
                  <div className="space-y-2">
                    {roadmapStages[activeStage].milestones.map((ms, i) => {
                      const key = `${selectedCareer._id}_${activeStage}_${i}`;
                      const done = !!completedMilestones[key];
                      return (
                        <button
                          key={i}
                          onClick={() => toggleMilestone(key)}
                          className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                            done 
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900 line-through opacity-80'
                              : 'bg-white border-gray-200 hover:border-emerald-200 text-gray-800'
                          }`}
                        >
                          <span className="text-xs md:text-sm font-medium">{ms}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            done ? 'bg-emerald-200 text-emerald-800' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {done ? 'Completed' : 'To Do'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation Between Stages */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <button
                  onClick={() => setActiveStage(prev => Math.max(0, prev - 1))}
                  disabled={activeStage === 0}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200 disabled:opacity-40"
                >
                  ← Previous Stage
                </button>
                <button
                  onClick={() => setActiveStage(prev => Math.min(roadmapStages.length - 1, prev + 1))}
                  disabled={activeStage === roadmapStages.length - 1}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg text-xs font-semibold hover:bg-primary-700 disabled:opacity-40 flex items-center"
                >
                  Next Stage →
                </button>
              </div>

            </div>
          )}
        </>
      )}

    </div>
  );
};

export default CareerRoadmap;
