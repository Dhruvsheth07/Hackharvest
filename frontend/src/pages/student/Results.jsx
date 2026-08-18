import { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Award, Target, Brain, ArrowUpCircle } from 'lucide-react';

const Results = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data } = await api.get('/assessments/results');
        setResult(data);
      } catch (error) {
        console.error('Error fetching results', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center">Loading...</div>;
  if (!result) return <div className="text-center mt-10">No results found. Please complete the assessment first.</div>;

  const { aptitudeScores, interestScores } = result;

  // Format data for Aptitude Bar Chart
  const aptitudeData = [
    { subject: 'Numerical Ability', score: aptitudeScores.Numerical },
    { subject: 'Logical Reasoning', score: aptitudeScores.Logical },
    { subject: 'Verbal Ability', score: aptitudeScores.Verbal },
    { subject: 'Spatial Reasoning', score: aptitudeScores.Spatial },
  ];

  // Format data for Interest Radar Chart
  const interestData = Object.keys(interestScores).map(key => ({
    category: key,
    value: interestScores[key]
  }));

  // Analyze Strengths and Weaknesses
  let strengths = [];
  let weaknesses = [];
  
  Object.entries(aptitudeScores).forEach(([key, score]) => {
    if (score >= 80) strengths.push(`Strong ${key.toLowerCase()} thinking`);
    else if (score < 50) weaknesses.push(`${key} ability may be an area to strengthen`);
  });

  // Fallbacks if arrays are empty
  if (strengths.length === 0) strengths.push("Consistent performance across all areas.");
  if (weaknesses.length === 0) weaknesses.push("No major weaknesses detected! Keep it up.");

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900">Your Assessment Results</h2>
        <p className="text-gray-500 mt-1">Based on your recent aptitude and interest tests.</p>
        
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md text-sm text-blue-800">
          <strong>Note:</strong> These results are guidance based on your current responses and should not be treated as a fixed prediction of your future.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Aptitude Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <Brain className="w-6 h-6 text-primary-600 mr-2" />
            <h3 className="text-lg font-bold text-gray-900">Aptitude Profile</h3>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aptitudeData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="subject" type="category" width={120} tick={{fontSize: 12}} />
                <RechartsTooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interest Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <Target className="w-6 h-6 text-purple-600 mr-2" />
            <h3 className="text-lg font-bold text-gray-900">Interest Profile</h3>
          </div>

          <div className="h-64">
            {interestData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={interestData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="category" tick={{fontSize: 11}} />
                  <PolarRadiusAxis angle={30} domain={[0, 'auto']} />
                  <Radar name="Interest Level" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                  <RechartsTooltip />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">No interest data available</div>
            )}
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Strengths */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="bg-green-50 px-6 py-4 border-b border-green-100 flex items-center">
            <Award className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="font-bold text-green-900">Identified Strengths</h3>
          </div>
          <div className="p-6">
            <ul className="space-y-3">
              {strengths.map((str, i) => (
                <li key={i} className="flex items-start">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-green-500 mt-2 mr-3"></div>
                  <span className="text-gray-700">{str}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Development Areas */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="bg-orange-50 px-6 py-4 border-b border-orange-100 flex items-center">
            <ArrowUpCircle className="w-5 h-5 text-orange-600 mr-2" />
            <h3 className="font-bold text-orange-900">Areas for Development</h3>
          </div>
          <div className="p-6">
            <ul className="space-y-3">
              {weaknesses.map((weak, i) => (
                <li key={i} className="flex items-start">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 mr-3"></div>
                  <span className="text-gray-700">{weak}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Results;
