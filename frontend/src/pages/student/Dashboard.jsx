import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Compass, Book, Award, Target } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="mt-1 text-sm text-gray-500">Welcome back, let's explore your future.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="bg-white overflow-hidden shadow rounded-lg p-5 flex items-center">
          <div className="p-3 rounded-md bg-blue-50 text-blue-600">
            <Compass className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 truncate">Career Matches</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">Pending Test</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white overflow-hidden shadow rounded-lg p-5 flex items-center">
          <div className="p-3 rounded-md bg-green-50 text-green-600">
            <Target className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 truncate">Aptitude Score</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">--/100</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white overflow-hidden shadow rounded-lg p-5 flex items-center">
          <div className="p-3 rounded-md bg-purple-50 text-purple-600">
            <Book className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 truncate">Saved Roadmaps</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">0</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white overflow-hidden shadow rounded-lg p-5 flex items-center">
          <div className="p-3 rounded-md bg-yellow-50 text-yellow-600">
            <Award className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 truncate">Achievements</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">Beginner</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Next Steps</h3>
        <div className="border-l-4 border-primary-500 bg-primary-50 p-4 rounded-r-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <Compass className="h-5 w-5 text-primary-600" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-primary-800">Complete your profile</h3>
              <div className="mt-2 text-sm text-primary-700">
                <p>To get personalized career recommendations, please start by completing your profile details.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
