import React from 'react'

const USMap = ({ selectedState, onStateClick, onStateHover, showFoodDeserts, foodDesertData, obesityData }) => {
  const getObesityClass = (stateName) => {
    const rate = obesityData[stateName] || 0
    if (rate < 25) return 'obesity-low'
    if (rate < 30) return 'obesity-moderate'
    if (rate < 35) return 'obesity-high'
    return 'obesity-very-high'
  }

  const getStateClass = (stateName) => {
    const baseClass = 'transition-all duration-200 cursor-pointer hover:opacity-80'
    const selectedClass = selectedState === stateName ? 'state-selected' : ''
    return `${baseClass} ${selectedClass}`
  }

  return (
    <svg
      viewBox="0 0 1000 600"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Alaska */}
      <path
        d="M 50 50 L 150 50 L 150 150 L 50 150 Z"
        className={`${getObesityClass('Alaska')} ${getStateClass('Alaska')}`}
        onClick={() => onStateClick('Alaska')}
        onMouseEnter={() => onStateHover('Alaska')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="100" y="100" textAnchor="middle" className="text-xs font-medium fill-gray-800">AK</text>

      {/* Hawaii */}
      <path
        d="M 200 200 L 250 200 L 250 250 L 200 250 Z"
        className={`${getObesityClass('Hawaii')} ${getStateClass('Hawaii')}`}
        onClick={() => onStateClick('Hawaii')}
        onMouseEnter={() => onStateHover('Hawaii')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">HI</text>

      {/* Main Continental US States */}
      
      {/* Washington */}
      <path
        d="M 100 50 L 150 50 L 150 100 L 100 100 Z"
        className={`${getObesityClass('Washington')} ${getStateClass('Washington')}`}
        onClick={() => onStateClick('Washington')}
        onMouseEnter={() => onStateHover('Washington')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="125" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">WA</text>

      {/* Oregon */}
      <path
        d="M 100 100 L 150 100 L 150 150 L 100 150 Z"
        className={`${getObesityClass('Oregon')} ${getStateClass('Oregon')}`}
        onClick={() => onStateClick('Oregon')}
        onMouseEnter={() => onStateHover('Oregon')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="125" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">OR</text>

      {/* California */}
      <path
        d="M 50 150 L 150 150 L 150 300 L 50 300 Z"
        className={`${getObesityClass('California')} ${getStateClass('California')}`}
        onClick={() => onStateClick('California')}
        onMouseEnter={() => onStateHover('California')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="100" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">CA</text>

      {/* Nevada */}
      <path
        d="M 150 150 L 200 150 L 200 200 L 150 200 Z"
        className={`${getObesityClass('Nevada')} ${getStateClass('Nevada')}`}
        onClick={() => onStateClick('Nevada')}
        onMouseEnter={() => onStateHover('Nevada')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">NV</text>

      {/* Arizona */}
      <path
        d="M 150 200 L 200 200 L 200 250 L 150 250 Z"
        className={`${getObesityClass('Arizona')} ${getStateClass('Arizona')}`}
        onClick={() => onStateClick('Arizona')}
        onMouseEnter={() => onStateHover('Arizona')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">AZ</text>

      {/* New Mexico */}
      <path
        d="M 200 200 L 250 200 L 250 250 L 200 250 Z"
        className={`${getObesityClass('New Mexico')} ${getStateClass('New Mexico')}`}
        onClick={() => onStateClick('New Mexico')}
        onMouseEnter={() => onStateHover('New Mexico')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">NM</text>

      {/* Texas */}
      <path
        d="M 200 250 L 300 250 L 300 350 L 200 350 Z"
        className={`${getObesityClass('Texas')} ${getStateClass('Texas')}`}
        onClick={() => onStateClick('Texas')}
        onMouseEnter={() => onStateHover('Texas')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="250" y="300" textAnchor="middle" className="text-xs font-medium fill-gray-800">TX</text>

      {/* Oklahoma */}
      <path
        d="M 300 250 L 350 250 L 350 300 L 300 300 Z"
        className={`${getObesityClass('Oklahoma')} ${getStateClass('Oklahoma')}`}
        onClick={() => onStateClick('Oklahoma')}
        onMouseEnter={() => onStateHover('Oklahoma')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="325" y="275" textAnchor="middle" className="text-xs font-medium fill-gray-800">OK</text>

      {/* Arkansas */}
      <path
        d="M 350 250 L 400 250 L 400 300 L 350 300 Z"
        className={`${getObesityClass('Arkansas')} ${getStateClass('Arkansas')}`}
        onClick={() => onStateClick('Arkansas')}
        onMouseEnter={() => onStateHover('Arkansas')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="375" y="275" textAnchor="middle" className="text-xs font-medium fill-gray-800">AR</text>

      {/* Louisiana */}
      <path
        d="M 350 300 L 400 300 L 400 350 L 350 350 Z"
        className={`${getObesityClass('Louisiana')} ${getStateClass('Louisiana')}`}
        onClick={() => onStateClick('Louisiana')}
        onMouseEnter={() => onStateHover('Louisiana')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="375" y="325" textAnchor="middle" className="text-xs font-medium fill-gray-800">LA</text>

      {/* Mississippi */}
      <path
        d="M 400 300 L 450 300 L 450 350 L 400 350 Z"
        className={`${getObesityClass('Mississippi')} ${getStateClass('Mississippi')}`}
        onClick={() => onStateClick('Mississippi')}
        onMouseEnter={() => onStateHover('Mississippi')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="425" y="325" textAnchor="middle" className="text-xs font-medium fill-gray-800">MS</text>

      {/* Alabama */}
      <path
        d="M 450 300 L 500 300 L 500 350 L 450 350 Z"
        className={`${getObesityClass('Alabama')} ${getStateClass('Alabama')}`}
        onClick={() => onStateClick('Alabama')}
        onMouseEnter={() => onStateHover('Alabama')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="475" y="325" textAnchor="middle" className="text-xs font-medium fill-gray-800">AL</text>

      {/* Georgia */}
      <path
        d="M 500 300 L 550 300 L 550 350 L 500 350 Z"
        className={`${getObesityClass('Georgia')} ${getStateClass('Georgia')}`}
        onClick={() => onStateClick('Georgia')}
        onMouseEnter={() => onStateHover('Georgia')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="525" y="325" textAnchor="middle" className="text-xs font-medium fill-gray-800">GA</text>

      {/* Florida */}
      <path
        d="M 550 300 L 650 300 L 650 400 L 550 400 Z"
        className={`${getObesityClass('Florida')} ${getStateClass('Florida')}`}
        onClick={() => onStateClick('Florida')}
        onMouseEnter={() => onStateHover('Florida')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="600" y="350" textAnchor="middle" className="text-xs font-medium fill-gray-800">FL</text>

      {/* South Carolina */}
      <path
        d="M 500 250 L 550 250 L 550 300 L 500 300 Z"
        className={`${getObesityClass('South Carolina')} ${getStateClass('South Carolina')}`}
        onClick={() => onStateClick('South Carolina')}
        onMouseEnter={() => onStateHover('South Carolina')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="525" y="275" textAnchor="middle" className="text-xs font-medium fill-gray-800">SC</text>

      {/* North Carolina */}
      <path
        d="M 500 200 L 550 200 L 550 250 L 500 250 Z"
        className={`${getObesityClass('North Carolina')} ${getStateClass('North Carolina')}`}
        onClick={() => onStateClick('North Carolina')}
        onMouseEnter={() => onStateHover('North Carolina')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="525" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">NC</text>

      {/* Tennessee */}
      <path
        d="M 400 200 L 450 200 L 450 250 L 400 250 Z"
        className={`${getObesityClass('Tennessee')} ${getStateClass('Tennessee')}`}
        onClick={() => onStateClick('Tennessee')}
        onMouseEnter={() => onStateHover('Tennessee')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="425" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">TN</text>

      {/* Kentucky */}
      <path
        d="M 400 150 L 450 150 L 450 200 L 400 200 Z"
        className={`${getObesityClass('Kentucky')} ${getStateClass('Kentucky')}`}
        onClick={() => onStateClick('Kentucky')}
        onMouseEnter={() => onStateHover('Kentucky')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="425" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">KY</text>

      {/* West Virginia */}
      <path
        d="M 450 150 L 500 150 L 500 200 L 450 200 Z"
        className={`${getObesityClass('West Virginia')} ${getStateClass('West Virginia')}`}
        onClick={() => onStateClick('West Virginia')}
        onMouseEnter={() => onStateHover('West Virginia')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="475" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">WV</text>

      {/* Virginia */}
      <path
        d="M 500 150 L 550 150 L 550 200 L 500 200 Z"
        className={`${getObesityClass('Virginia')} ${getStateClass('Virginia')}`}
        onClick={() => onStateClick('Virginia')}
        onMouseEnter={() => onStateHover('Virginia')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="525" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">VA</text>

      {/* Maryland */}
      <path
        d="M 550 150 L 600 150 L 600 200 L 550 200 Z"
        className={`${getObesityClass('Maryland')} ${getStateClass('Maryland')}`}
        onClick={() => onStateClick('Maryland')}
        onMouseEnter={() => onStateHover('Maryland')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="575" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">MD</text>

      {/* Delaware */}
      <path
        d="M 600 150 L 650 150 L 650 200 L 600 200 Z"
        className={`${getObesityClass('Delaware')} ${getStateClass('Delaware')}`}
        onClick={() => onStateClick('Delaware')}
        onMouseEnter={() => onStateHover('Delaware')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="625" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">DE</text>

      {/* New Jersey */}
      <path
        d="M 650 150 L 700 150 L 700 200 L 650 200 Z"
        className={`${getObesityClass('New Jersey')} ${getStateClass('New Jersey')}`}
        onClick={() => onStateClick('New Jersey')}
        onMouseEnter={() => onStateHover('New Jersey')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="675" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">NJ</text>

      {/* Pennsylvania */}
      <path
        d="M 400 100 L 500 100 L 500 150 L 400 150 Z"
        className={`${getObesityClass('Pennsylvania')} ${getStateClass('Pennsylvania')}`}
        onClick={() => onStateClick('Pennsylvania')}
        onMouseEnter={() => onStateHover('Pennsylvania')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="450" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">PA</text>

      {/* New York */}
      <path
        d="M 500 100 L 600 100 L 600 150 L 500 150 Z"
        className={`${getObesityClass('New York')} ${getStateClass('New York')}`}
        onClick={() => onStateClick('New York')}
        onMouseEnter={() => onStateHover('New York')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="550" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">NY</text>

      {/* Connecticut */}
      <path
        d="M 600 100 L 650 100 L 650 150 L 600 150 Z"
        className={`${getObesityClass('Connecticut')} ${getStateClass('Connecticut')}`}
        onClick={() => onStateClick('Connecticut')}
        onMouseEnter={() => onStateHover('Connecticut')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="625" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">CT</text>

      {/* Rhode Island */}
      <path
        d="M 650 100 L 700 100 L 700 150 L 650 150 Z"
        className={`${getObesityClass('Rhode Island')} ${getStateClass('Rhode Island')}`}
        onClick={() => onStateClick('Rhode Island')}
        onMouseEnter={() => onStateHover('Rhode Island')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="675" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">RI</text>

      {/* Massachusetts */}
      <path
        d="M 700 100 L 750 100 L 750 150 L 700 150 Z"
        className={`${getObesityClass('Massachusetts')} ${getStateClass('Massachusetts')}`}
        onClick={() => onStateClick('Massachusetts')}
        onMouseEnter={() => onStateHover('Massachusetts')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="725" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">MA</text>

      {/* Vermont */}
      <path
        d="M 700 50 L 750 50 L 750 100 L 700 100 Z"
        className={`${getObesityClass('Vermont')} ${getStateClass('Vermont')}`}
        onClick={() => onStateClick('Vermont')}
        onMouseEnter={() => onStateHover('Vermont')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="725" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">VT</text>

      {/* New Hampshire */}
      <path
        d="M 750 50 L 800 50 L 800 100 L 750 100 Z"
        className={`${getObesityClass('New Hampshire')} ${getStateClass('New Hampshire')}`}
        onClick={() => onStateClick('New Hampshire')}
        onMouseEnter={() => onStateHover('New Hampshire')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="775" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">NH</text>

      {/* Maine */}
      <path
        d="M 800 50 L 850 50 L 850 100 L 800 100 Z"
        className={`${getObesityClass('Maine')} ${getStateClass('Maine')}`}
        onClick={() => onStateClick('Maine')}
        onMouseEnter={() => onStateHover('Maine')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="825" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">ME</text>

      {/* Ohio */}
      <path
        d="M 350 100 L 400 100 L 400 150 L 350 150 Z"
        className={`${getObesityClass('Ohio')} ${getStateClass('Ohio')}`}
        onClick={() => onStateClick('Ohio')}
        onMouseEnter={() => onStateHover('Ohio')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="375" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">OH</text>

      {/* Indiana */}
      <path
        d="M 300 100 L 350 100 L 350 150 L 300 150 Z"
        className={`${getObesityClass('Indiana')} ${getStateClass('Indiana')}`}
        onClick={() => onStateClick('Indiana')}
        onMouseEnter={() => onStateHover('Indiana')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="325" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">IN</text>

      {/* Illinois */}
      <path
        d="M 250 100 L 300 100 L 300 150 L 250 150 Z"
        className={`${getObesityClass('Illinois')} ${getStateClass('Illinois')}`}
        onClick={() => onStateClick('Illinois')}
        onMouseEnter={() => onStateHover('Illinois')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="275" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">IL</text>

      {/* Michigan */}
      <path
        d="M 250 50 L 350 50 L 350 100 L 250 100 Z"
        className={`${getObesityClass('Michigan')} ${getStateClass('Michigan')}`}
        onClick={() => onStateClick('Michigan')}
        onMouseEnter={() => onStateHover('Michigan')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="300" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">MI</text>

      {/* Wisconsin */}
      <path
        d="M 200 100 L 250 100 L 250 150 L 200 150 Z"
        className={`${getObesityClass('Wisconsin')} ${getStateClass('Wisconsin')}`}
        onClick={() => onStateClick('Wisconsin')}
        onMouseEnter={() => onStateHover('Wisconsin')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">WI</text>

      {/* Minnesota */}
      <path
        d="M 200 50 L 250 50 L 250 100 L 200 100 Z"
        className={`${getObesityClass('Minnesota')} ${getStateClass('Minnesota')}`}
        onClick={() => onStateClick('Minnesota')}
        onMouseEnter={() => onStateHover('Minnesota')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">MN</text>

      {/* Iowa */}
      <path
        d="M 250 150 L 300 150 L 300 200 L 250 200 Z"
        className={`${getObesityClass('Iowa')} ${getStateClass('Iowa')}`}
        onClick={() => onStateClick('Iowa')}
        onMouseEnter={() => onStateHover('Iowa')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="275" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">IA</text>

      {/* Missouri */}
      <path
        d="M 300 150 L 350 150 L 350 200 L 300 200 Z"
        className={`${getObesityClass('Missouri')} ${getStateClass('Missouri')}`}
        onClick={() => onStateClick('Missouri')}
        onMouseEnter={() => onStateHover('Missouri')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="325" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">MO</text>

      {/* Kansas */}
      <path
        d="M 250 200 L 300 200 L 300 250 L 250 250 Z"
        className={`${getObesityClass('Kansas')} ${getStateClass('Kansas')}`}
        onClick={() => onStateClick('Kansas')}
        onMouseEnter={() => onStateHover('Kansas')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="275" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">KS</text>

      {/* Nebraska */}
      <path
        d="M 200 200 L 250 200 L 250 250 L 200 250 Z"
        className={`${getObesityClass('Nebraska')} ${getStateClass('Nebraska')}`}
        onClick={() => onStateClick('Nebraska')}
        onMouseEnter={() => onStateHover('Nebraska')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">NE</text>

      {/* South Dakota */}
      <path
        d="M 150 200 L 200 200 L 200 250 L 150 250 Z"
        className={`${getObesityClass('South Dakota')} ${getStateClass('South Dakota')}`}
        onClick={() => onStateClick('South Dakota')}
        onMouseEnter={() => onStateHover('South Dakota')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="225" textAnchor="middle" className="text-xs font-medium fill-gray-800">SD</text>

      {/* North Dakota */}
      <path
        d="M 150 150 L 200 150 L 200 200 L 150 200 Z"
        className={`${getObesityClass('North Dakota')} ${getStateClass('North Dakota')}`}
        onClick={() => onStateClick('North Dakota')}
        onMouseEnter={() => onStateHover('North Dakota')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">ND</text>

      {/* Montana */}
      <path
        d="M 100 100 L 150 100 L 150 150 L 100 150 Z"
        className={`${getObesityClass('Montana')} ${getStateClass('Montana')}`}
        onClick={() => onStateClick('Montana')}
        onMouseEnter={() => onStateHover('Montana')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="125" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">MT</text>

      {/* Wyoming */}
      <path
        d="M 150 100 L 200 100 L 200 150 L 150 150 Z"
        className={`${getObesityClass('Wyoming')} ${getStateClass('Wyoming')}`}
        onClick={() => onStateClick('Wyoming')}
        onMouseEnter={() => onStateHover('Wyoming')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">WY</text>

      {/* Colorado */}
      <path
        d="M 200 100 L 250 100 L 250 150 L 200 150 Z"
        className={`${getObesityClass('Colorado')} ${getStateClass('Colorado')}`}
        onClick={() => onStateClick('Colorado')}
        onMouseEnter={() => onStateHover('Colorado')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="225" y="125" textAnchor="middle" className="text-xs font-medium fill-gray-800">CO</text>

      {/* Utah */}
      <path
        d="M 150 150 L 200 150 L 200 200 L 150 200 Z"
        className={`${getObesityClass('Utah')} ${getStateClass('Utah')}`}
        onClick={() => onStateClick('Utah')}
        onMouseEnter={() => onStateHover('Utah')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="175" y="175" textAnchor="middle" className="text-xs font-medium fill-gray-800">UT</text>

      {/* Idaho */}
      <path
        d="M 100 50 L 150 50 L 150 100 L 100 100 Z"
        className={`${getObesityClass('Idaho')} ${getStateClass('Idaho')}`}
        onClick={() => onStateClick('Idaho')}
        onMouseEnter={() => onStateHover('Idaho')}
        onMouseLeave={() => onStateHover(null)}
      />
      <text x="125" y="75" textAnchor="middle" className="text-xs font-medium fill-gray-800">ID</text>

      {/* Food Desert Overlay */}
      {showFoodDeserts && foodDesertData.map((desert, index) => (
        <circle
          key={index}
          cx={desert.lng * 10 + 400}
          cy={desert.lat * 10 + 200}
          r="3"
          fill="orange"
          opacity="0.7"
          className="animate-pulse"
        />
      ))}
    </svg>
  )
}

export default USMap
