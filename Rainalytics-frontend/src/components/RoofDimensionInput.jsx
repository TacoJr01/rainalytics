const RoofDimensionInput = ({ dimensions, onChange }) => {
  const handleDimensionChange = (field, value) => {
    onChange({
      ...dimensions,
      [field]: value
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Roof Dimensions</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Length (meters)
          </label>
          <input
            type="number"
            min="1"
            step="0.1"
            value={dimensions.length}
            onChange={(e) => handleDimensionChange('length', parseFloat(e.target.value))}
            className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter length"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Width (meters)
          </label>
          <input
            type="number"
            min="1"
            step="0.1"
            value={dimensions.width}
            onChange={(e) => handleDimensionChange('width', parseFloat(e.target.value))}
            className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter width"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-blue-200 mb-2">
          Roof Type
        </label>
        <select
          value={dimensions.roofType}
          onChange={(e) => handleDimensionChange('roofType', e.target.value)}
          className="w-full px-3 py-2 bg-blue-900/30 border border-blue-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="concrete">Concrete</option>
          <option value="metal">Metal</option>
          <option value="tiled">Tiled</option>
          <option value="asbestos">Asbestos</option>
          <option value="green">Green Roof</option>
        </select>
      </div>
    </div>
  );
};

export default RoofDimensionInput;