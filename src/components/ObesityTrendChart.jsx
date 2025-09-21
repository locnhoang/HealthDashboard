import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { TrendingUp, AlertTriangle } from 'lucide-react'
import { obesityTrendData } from '../data/foodDatabase'

const ObesityTrendChart = () => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{`Year: ${label}`}</p>
          <p className="text-red-600 font-bold">
            {`Obesity Rate: ${payload[0].value}%`}
          </p>
        </div>
      )
    }
    return null
  }

  const calculateIncrease = () => {
    const firstYear = obesityTrendData[0].rate
    const lastYear = obesityTrendData[obesityTrendData.length - 1].rate
    return ((lastYear - firstYear) / firstYear * 100).toFixed(1)
  }

  const increasePercentage = calculateIncrease()

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 lg:mb-0">
          National Obesity Trend (2003-2023)
        </h2>
        
        {/* Insight Callout */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-red-900 mb-1">Critical Insight</h3>
              <p className="text-red-700 text-sm">
                Obesity rates have increased by <span className="font-bold text-lg">{increasePercentage}%</span> over the past 20 years, 
                rising from <span className="font-bold">23.0%</span> in 2003 to <span className="font-bold">33.4%</span> in 2023.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={obesityTrendData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="year" 
              stroke="#666"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[20, 35]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Reference lines for context */}
            <ReferenceLine y={25} stroke="#10b981" strokeDasharray="2 2" strokeOpacity={0.7} />
            <ReferenceLine y={30} stroke="#f59e0b" strokeDasharray="2 2" strokeOpacity={0.7} />
            <ReferenceLine y={35} stroke="#ef4444" strokeDasharray="2 2" strokeOpacity={0.7} />
            
            <Line
              type="monotone"
              dataKey="rate"
              stroke="#dc2626"
              strokeWidth={3}
              dot={{ fill: '#dc2626', strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: '#dc2626', strokeWidth: 2, fill: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Legend and Context */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-red-500" />
            Trend Analysis
          </h3>
          <p className="text-sm text-gray-600">
            The data shows a consistent upward trend in obesity rates, with the steepest increase occurring between 2011-2019.
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Key Milestones</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• 2003: 23.0% (Baseline)</li>
            <li>• 2011: 28.3% (+5.3%)</li>
            <li>• 2019: 31.9% (+8.9%)</li>
            <li>• 2023: 33.4% (+10.4%)</li>
          </ul>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Reference Lines</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-green-500"></div>
              <span>25% - Healthy threshold</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-yellow-500"></div>
              <span>30% - Moderate concern</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500"></div>
              <span>35% - High concern</span>
            </div>
          </div>
        </div>
      </div>

      {/* Data Source */}
      <div className="mt-4 text-xs text-gray-500 text-center">
        Data source: CDC National Health and Nutrition Examination Survey (NHANES) and BRFSS
      </div>
    </div>
  )
}

export default ObesityTrendChart
