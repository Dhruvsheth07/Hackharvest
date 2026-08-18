import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
  ArrowLeft, Target, CheckCircle2, AlertCircle, Bookmark, BookOpen, 
  Layers, GitFork, Briefcase, TrendingUp, HelpCircle, MapPin, Sparkles, Scale
} from 'lucide-react';

const CareerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCareerAndSavedStatus = async () => {
      try {
        setLoading(true);
        const [careerRes, savedRes] = await Promise.all([
          api.get(`/careers/${id}`),
          api.get('/saved-careers')
        ]);
        setCareer(careerRes.data);
        const isAlreadySaved = savedRes.data.some(s => s.careerId?._id === id || s.careerId === id);
        setIsSaved(isAlreadySaved);
      } catch (error) {
        console.error('Error fetching career details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCareerAndSavedStatus();
  }, [id]);

  const handleToggleSave = async () => {
    try {
      setSaving(true);
      if (isSaved) {
        await api.delete(`/saved-careers/${id}`);
        setIsSaved(false);
      } else {
        await api.post('/saved-careers', { careerId: id });
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Error toggling save:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!career) {
    return (
      <div className="text-center py-16">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-800">Career Not Found</h2>
        <Link to="/student/explore" className="mt-4 inline-block text-primary-600 font-medium hover:underline">
          Return to Explore Careers
        </Link>
      </div>
    );
  }

  const { personalized } = career;
  const matchScore = personalized?.matchScore;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Top Navigation & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Careers
        </button>

        <div className="flex items-center gap-3">
          <Link
            to={`/student/compare?c1=${career._id}`}
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all"
          >
            <Scale className="w-4 h-4 mr-2 text-indigo-600" />
            Compare Career
          </Link>

          <button
            onClick={handleToggleSave}
            disabled={saving}
            className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${
              isSaved 
                ? 'bg-amber-50 text-amber-700 border border-amber-300 hover:bg-amber-100'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? 'fill-amber-500 text-amber-500' : 'text-gray-400'}`} />
            {isSaved ? 'Saved to Bookmarks' : 'Save Career'}
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {career.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              {career.name}
            </h1>
            <p className="text-gray-600 text-base md:text-lg max-w-2xl leading-relaxed">
              {career.description}
            </p>
          </div>

          {/* Profile Match Badge */}
          {matchScore !== null && matchScore !== undefined ? (
            <div className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-100 rounded-2xl min-w-[150px] shadow-sm text-center">
              <div className="flex items-center text-xs font-bold uppercase tracking-wider text-primary-700 mb-1">
                <Sparkles className="w-3.5 h-3.5 mr-1 text-primary-600" />
                Profile Match
              </div>
              <span className="text-3xl md:text-4xl font-black text-primary-700">
                {matchScore}%
              </span>
              <span className="text-[11px] text-gray-500 mt-1">Based on your assessment</span>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl text-center min-w-[150px]">
              <span className="text-xs text-gray-500">Take assessment to view match %</span>
              <Link to="/student/discover" className="block text-xs font-semibold text-primary-600 mt-1 hover:underline">
                Take Test →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Secondary Student Friendly Overview */}
      {career.simpleOverview && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-primary-500 rounded-r-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-primary-900 uppercase tracking-wide mb-1 flex items-center">
            <BookOpen className="w-4 h-4 mr-2 text-primary-600" />
            Simple Summary (For Secondary Students)
          </h3>
          <p className="text-primary-800 text-sm md:text-base leading-relaxed">
            {career.simpleOverview}
          </p>
        </div>
      )}

      {/* Why This Matches You / Explainability Section */}
      {personalized && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900 flex items-center mb-6">
            <Target className="w-5 h-5 mr-2.5 text-primary-600" />
            Personalized Compatibility Insights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Match Reasons */}
            <div className="bg-green-50/70 border border-green-200/80 rounded-xl p-5">
              <h3 className="text-sm font-bold text-green-900 mb-3 flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                Why this matches you:
              </h3>
              <ul className="space-y-2">
                {personalized.reasons?.map((reason, idx) => (
                  <li key={idx} className="flex items-start text-sm text-green-800">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas to Improve */}
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-5">
              <h3 className="text-sm font-bold text-amber-900 mb-3 flex items-center">
                <AlertCircle className="w-4 h-4 mr-2 text-amber-600" />
                Key skills / areas to strengthen:
              </h3>
              <ul className="space-y-2">
                {personalized.improveAreas?.length > 0 ? (
                  personalized.improveAreas.map((area, idx) => (
                    <li key={idx} className="flex items-start text-sm text-amber-800">
                      <span className="text-amber-500 mr-2 font-bold">•</span>
                      <span>{area}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-sm text-amber-800 italic">
                    Great alignment! Keep building your foundational projects.
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Grid: Skills Required & Subjects That Help */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Skills Required */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
            <Layers className="w-5 h-5 mr-2 text-indigo-600" />
            Skills Required
          </h3>
          <div className="flex flex-wrap gap-2">
            {career.skills?.map((skill, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Subjects That Help */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
            <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
            Subjects That Help in School
          </h3>
          <div className="flex flex-wrap gap-2">
            {career.requiredSubjects?.map((sub, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-purple-50 border border-purple-100 text-purple-700 rounded-lg text-xs font-semibold">
                {sub}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Education Routes & Alternative Pathways */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
            <GitFork className="w-5 h-5 mr-2 text-primary-600" />
            Recommended Education Pathways
          </h3>
          <div className="space-y-3">
            {career.educationRoutes?.map((route, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-sm text-gray-800 flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-white font-bold text-xs mr-3 flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="leading-relaxed font-medium">{route}</span>
              </div>
            ))}
          </div>
        </div>

        {career.alternativeRoutes?.length > 0 && (
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
              Alternative Pathways
            </h4>
            <div className="flex flex-wrap gap-2">
              {career.alternativeRoutes.map((alt, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium border border-slate-200">
                  {alt}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Work Areas & Specializations */}
      {career.workAreas?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
            <Briefcase className="w-5 h-5 mr-2 text-teal-600" />
            Typical Work Areas & Industries
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {career.workAreas.map((area, idx) => (
              <span key={idx} className="px-3.5 py-1.5 bg-teal-50 border border-teal-100 text-teal-800 rounded-lg text-xs font-semibold">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Career Growth Ladder */}
      {career.growthStages?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-6">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
            Career Growth Ladder
          </h3>
          
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
              {career.growthStages.map((stage, idx) => (
                <div key={idx} className="p-4 bg-gradient-to-b from-blue-50/60 to-indigo-50/60 border border-blue-100 rounded-xl flex flex-col justify-between text-center relative">
                  <span className="text-[11px] font-bold text-primary-600 uppercase mb-1">
                    Level {idx + 1}
                  </span>
                  <span className="text-xs md:text-sm font-bold text-gray-800">
                    {stage}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {career.careerGrowth && (
            <p className="mt-4 text-xs text-gray-500 italic">
              Market insight: {career.careerGrowth}
            </p>
          )}
        </div>
      )}

      {/* Interactive Structured Career Roadmap Timeline */}
      {career.structuredRoadmap?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-rose-500" />
                Step-by-Step Career Roadmap
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Visual action plan from secondary school to leadership roles.
              </p>
            </div>
            <Link
              to={`/student/roadmaps?career=${career._id}`}
              className="text-xs font-semibold text-primary-600 hover:text-primary-700 underline"
            >
              Open Full Roadmap View →
            </Link>
          </div>

          <div className="relative border-l-2 border-primary-200 ml-4 md:ml-6 space-y-8 pl-6 md:pl-8">
            {career.structuredRoadmap.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-primary-600 group-hover:scale-125 transition-transform" />

                <div className="bg-gray-50 hover:bg-primary-50/40 transition-colors p-5 rounded-xl border border-gray-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-primary-100 text-primary-800 text-xs font-bold rounded-md">
                      {item.stage}
                    </span>
                    <span className="text-sm font-bold text-gray-900">{item.title}</span>
                  </div>

                  {item.subjects?.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Key Focus / Subjects:</span>
                      <p className="text-xs text-gray-700 mt-0.5">{item.subjects.join(', ')}</p>
                    </div>
                  )}

                  {item.activities?.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Suggested Activities:</span>
                      <ul className="list-disc list-inside text-xs text-gray-600 mt-1 space-y-1">
                        {item.activities.map((act, i) => (
                          <li key={i}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.milestones?.length > 0 && (
                    <div className="pt-2 border-t border-gray-200/70 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-emerald-700">🎯 Key Milestones:</span>
                      {item.milestones.map((m, i) => (
                        <span key={i} className="text-xs bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Challenges & Things to Consider */}
      {career.challenges?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-3">
            <AlertCircle className="w-5 h-5 mr-2 text-orange-500" />
            Key Challenges to Keep in Mind
          </h3>
          <ul className="space-y-2">
            {career.challenges.map((c, idx) => (
              <li key={idx} className="text-sm text-gray-600 flex items-start">
                <span className="text-orange-400 mr-2 font-bold">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* FAQs */}
      {career.faqs?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center mb-2">
            <HelpCircle className="w-5 h-5 mr-2 text-primary-600" />
            Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {career.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-sm font-bold text-gray-900">{faq.question}</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom CTA to Compare */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-lg font-bold">Unsure between multiple careers?</h4>
          <p className="text-sm text-indigo-200 mt-0.5">
            Compare {career.name} side-by-side with other career options across skills, salary, and requirements.
          </p>
        </div>
        <Link
          to={`/student/compare?c1=${career._id}`}
          className="px-5 py-2.5 bg-primary-500 hover:bg-primary-600 rounded-xl text-sm font-semibold transition-all shadow-md flex-shrink-0"
        >
          Compare Now →
        </Link>
      </div>

    </div>
  );
};

export default CareerDetails;
