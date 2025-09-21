import React, { useState } from 'react'
import { Download, ToggleLeft, ToggleRight, Loader2, MapPin } from 'lucide-react'
import USMap from './USMap'
import { obesityData, foodDesertData } from '../data/foodDatabase'

const ObesityHeatmap = ({ 
  selectedYear, 
  setSelectedYear, 
  showFoodDeserts, 
  setShowFoodDeserts, 
  selectedState, 
  setSelectedState,
  isLoadingData,
  setIsLoadingData 
}) => {
  const [hoveredState, setHoveredState] = useState(null)

  const handleStateClick = (stateName) => {
    setSelectedState(selectedState === stateName ? null : stateName)
  }

  const handleStateHover = (stateName) => {
    setHoveredState(stateName)
  }

  const handleFetchData = async () => {
    setIsLoadingData(true)
    // Simulate CDC API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoadingData(false)
  }

  const currentData = obesityData[selectedYear] || {}
  const selectedStateData = selectedState ? currentData[selectedState] : null

  const getObesityRate = (stateName) => {
    return currentData[stateName] || 0
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 lg:mb-0">
          US Obesity Heatmap
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Year Selector */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="2020">2020</option>
            <option value="2021">2021</option>
            <option value="2022">2022</option>
          </select>

          {/* Food Desert Toggle */}
          <button
            onClick={() => setShowFoodDeserts(!showFoodDeserts)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              showFoodDeserts 
                ? 'bg-orange-100 text-orange-700 border border-orange-300' 
                : 'bg-gray-100 text-gray-700 border border-gray-300'
            }`}
          >
            {showFoodDeserts ? (
              <ToggleRight className="w-5 h-5" />
            ) : (
              <ToggleLeft className="w-5 h-5" />
            )}
            Food Access Overlay
          </button>

          {/* Fetch Data Button */}
          <button
            onClick={handleFetchData}
            disabled={isLoadingData}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoadingData ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            Fetch Live Data
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative">
        <div className="w-full h-96 lg:h-[500px] border border-gray-200 rounded-lg overflow-hidden">
          <USMap
            selectedState={selectedState}
            onStateClick={handleStateClick}
            onStateHover={handleStateHover}
            showFoodDeserts={showFoodDeserts}
            foodDesertData={foodDesertData}
            obesityData={currentData}
          />
        </div>

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg">
          <h3 className="font-bold text-sm mb-2">Obesity Rate (%)</h3>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>20-25% (Lowest)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span>25-30% (Moderate)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span>30-35% (High)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>35%+ (Highest)</span>
            </div>
          </div>
          {showFoodDeserts && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                <span>Food Deserts</span>
              </div>
            </div>
          )}
        </div>

        {/* Hover Info */}
        {hoveredState && !selectedState && (
          <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg border">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-sm">{hoveredState}</span>
            </div>
            <p className="text-sm text-gray-600">
              Obesity Rate: {getObesityRate(hoveredState)}%
            </p>
          </div>
        )}
      </div>

      {/* Selected State Info Panel */}
      {selectedState && selectedStateData && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-blue-900">{selectedState}</h3>
              <p className="text-blue-700">
                Obesity Rate ({selectedYear}): <span className="font-bold text-xl">{selectedStateData}%</span>
              </p>
            </div>
            <button
              onClick={() => setSelectedState(null)}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              × Close
            </button>
          </div>
          
          <div className="mt-3 text-sm text-blue-700">
            <p>
              {selectedStateData < 25 && "This state has one of the lowest obesity rates in the country."}
              {selectedStateData >= 25 && selectedStateData < 30 && "This state has moderate obesity rates."}
              {selectedStateData >= 30 && selectedStateData < 35 && "This state has high obesity rates."}
              {selectedStateData >= 35 && "This state has one of the highest obesity rates in the country."}
            </p>
          </div>
        </div>
      )}

      {/* Data Source */}
      <div className="mt-4 text-xs text-gray-500 text-center">
        Data source: CDC Behavioral Risk Factor Surveillance System (BRFSS)
      </div>
    </div>
  )
}

export default ObesityHeatmap
