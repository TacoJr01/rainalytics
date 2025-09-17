const HarvestResults = ({ results }) => {
  if (!results) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white">Harvesting Results</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-4 rounded-lg text-center">
          <p className="text-blue-100 text-sm">Total Harvest Potential</p>
          <p className="text-2xl font-bold text-white">{results.totalHarvest}L</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-4 rounded-lg text-center">
          <p className="text-purple-100 text-sm">Collection Efficiency</p>
          <p className="text-2xl font-bold text-white">{results.efficiency}%</p>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-4 rounded-lg text-center">
          <p className="text-indigo-100 text-sm">Monthly Average</p>
          <p className="text-2xl font-bold text-white">{results.monthlyAverage}L</p>
        </div>
      </div>
      
      <div className="bg-blue-900/30 p-4 rounded-lg backdrop-blur-sm">
        <h4 className="text-blue-200 font-medium mb-3">Recommendations</h4>
        <ul className="space-y-2">
          <li className="flex items-start">
            <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-blue-100">Optimal tank size: {results.recommendedTankSize}L storage tank</span>
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-blue-100">Consider adding a filtration system for potable use</span>
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-blue-100">Estimated annual water savings: ₹{results.annualSavings}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HarvestResults;