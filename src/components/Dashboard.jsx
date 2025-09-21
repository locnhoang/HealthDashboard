import React, { useState } from 'react'
import FoodSearchPanel from './FoodSearchPanel'
import ObesityHeatmap from './ObesityHeatmap'
import ObesityTrendChart from './ObesityTrendChart'

const Dashboard = () => {
  const [selectedFood, setSelectedFood] = useState('oat-milk')
  const [selectedYear, setSelectedYear] = useState('2022')
  const [showFoodDeserts, setShowFoodDeserts] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState(null)
  const [isLoadingData, setIsLoadingData] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Food & Health Analytics Dashboard
          </h1>
          <p className="text-gray-600">
            Comprehensive analysis of nutrition data and obesity trends across the United States
          </p>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Food Search Panel - Top Left */}
          <div className="lg:col-span-1">
            <FoodSearchPanel
              selectedFood={selectedFood}
              setSelectedFood={setSelectedFood}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          {/* Obesity Heatmap - Top Right (spans 2 columns) */}
          <div className="lg:col-span-2">
            <ObesityHeatmap
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              showFoodDeserts={showFoodDeserts}
              setShowFoodDeserts={setShowFoodDeserts}
              selectedState={selectedState}
              setSelectedState={setSelectedState}
              isLoadingData={isLoadingData}
              setIsLoadingData={setIsLoadingData}
            />
          </div>
        </div>

        {/* Obesity Trend Chart - Bottom Full Width */}
        <div className="w-full">
          <ObesityTrendChart />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
