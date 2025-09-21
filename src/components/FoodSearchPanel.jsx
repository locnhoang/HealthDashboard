import React, { useState, useMemo } from 'react'
import { Search, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react'
import { foodDatabase } from '../data/foodDatabase'

const FoodSearchPanel = ({ selectedFood, setSelectedFood, searchQuery, setSearchQuery }) => {
  const [isSearching, setIsSearching] = useState(false)

  const filteredFoods = useMemo(() => {
    if (!searchQuery.trim()) return foodDatabase
    
    return foodDatabase.filter(food =>
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const selectedFoodData = foodDatabase.find(food => food.id === selectedFood)

  const handleApiSearch = async () => {
    setIsSearching(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSearching(false)
    // In a real app, this would fetch new data from an API
  }

  const getNutriScoreClass = (score) => {
    const classes = {
      'A': 'nutri-score-a',
      'B': 'nutri-score-b',
      'C': 'nutri-score-c',
      'D': 'nutri-score-d',
      'E': 'nutri-score-e'
    }
    return classes[score] || 'bg-gray-500 text-white'
  }

  const getNovaClass = (classification) => {
    const classes = {
      1: 'nova-1',
      2: 'nova-2',
      3: 'nova-3',
      4: 'nova-4'
    }
    return classes[classification] || 'bg-gray-500 text-white'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Food Search & Analysis</h2>
      
      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search foods..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Food List */}
      <div className="mb-6 max-h-64 overflow-y-auto">
        {filteredFoods.map((food) => (
          <div
            key={food.id}
            onClick={() => setSelectedFood(food.id)}
            className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
              selectedFood === food.id
                ? 'bg-blue-100 border-2 border-blue-500'
                : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">{food.name}</h3>
                <p className="text-sm text-gray-600">{food.brand}</p>
              </div>
              <div className="flex gap-2">
                <span className={`px-2 py-1 rounded text-xs font-bold ${getNutriScoreClass(food.nutriScore)}`}>
                  {food.nutriScore}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${getNovaClass(food.novaClassification)}`}>
                  NOVA {food.novaClassification}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* API Search Button */}
      <button
        onClick={handleApiSearch}
        disabled={isSearching}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6"
      >
        {isSearching ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Searching API...
          </>
        ) : (
          'Search for more foods via API'
        )}
      </button>

      {/* Selected Food Details */}
      {selectedFoodData && (
        <div className="space-y-4">
          {/* Nutrition Facts Card */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-bold text-lg mb-3">Nutrition Facts (per 100g)</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex justify-between">
                <span>Calories:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.calories}</span>
              </div>
              <div className="flex justify-between">
                <span>Protein:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.protein}g</span>
              </div>
              <div className="flex justify-between">
                <span>Fat:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.fat}g</span>
              </div>
              <div className="flex justify-between">
                <span>Carbs:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.carbs}g</span>
              </div>
              <div className="flex justify-between">
                <span>Sugars:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.sugars}g</span>
              </div>
              <div className="flex justify-between">
                <span>Fiber:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.fiber}g</span>
              </div>
              <div className="flex justify-between">
                <span>Sodium:</span>
                <span className="font-semibold">{selectedFoodData.nutrition.sodium}mg</span>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="font-bold text-lg mb-2">Ingredients</h3>
            <p className="text-sm text-gray-700">{selectedFoodData.ingredients.join(', ')}</p>
          </div>

          {/* Allergens */}
          {selectedFoodData.allergens.length > 0 && selectedFoodData.allergens[0] !== 'None' && (
            <div>
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Allergens
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedFoodData.allergens.map((allergen, index) => (
                  <span key={index} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    {allergen}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {selectedFoodData.certifications.length > 0 && (
            <div>
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedFoodData.certifications.map((cert, index) => (
                  <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FoodSearchPanel
