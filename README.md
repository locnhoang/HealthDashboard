# Food & Health Analytics Dashboard

A comprehensive React-based dashboard for analyzing nutrition data and obesity trends across the United States.

## Features

### 🍎 Food Search Panel
- Interactive food database with detailed nutrition facts
- Real-time search filtering
- Nutri-Score and NOVA classification ratings
- Allergen warnings and certifications
- API simulation for fetching additional foods

### 🗺️ US Obesity Heatmap
- Interactive SVG map of all 50 US states
- Color-coded obesity rates by state
- Year selector (2020-2022)
- Food desert overlay toggle
- Clickable states with detailed information
- Hover effects and state selection

### 📈 Obesity Trend Chart
- National obesity trend from 2003-2023
- Interactive line chart with Recharts
- Reference lines for context
- Critical insights and analysis
- Responsive design

## Technology Stack

- **React 18** with functional components and hooks
- **Recharts** for data visualizations
- **Lucide React** for icons
- **Tailwind CSS** for styling
- **Vite** for build tooling

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard layout
│   ├── FoodSearchPanel.jsx    # Food search and nutrition display
│   ├── ObesityHeatmap.jsx     # Interactive US map with obesity data
│   ├── ObesityTrendChart.jsx  # Line chart for obesity trends
│   └── USMap.jsx             # SVG map component
├── data/
│   └── foodDatabase.js       # Food data and obesity statistics
├── App.jsx                   # Root component
├── main.jsx                  # Entry point
└── index.css                 # Global styles
```

## Key Features

### Responsive Design
- Mobile-first approach
- Responsive grid layout
- Adaptive components for different screen sizes

### Interactive Elements
- Hover effects on map states
- Click handlers for state selection
- Real-time search filtering
- API simulation with loading states

### Data Visualization
- Color-coded obesity rates (Green: 20-25%, Yellow: 25-30%, Orange: 30-35%, Red: 35%+)
- Nutri-Score ratings (A-E) with color coding
- NOVA classification (1-4) for food processing levels
- Interactive tooltips and legends

## Data Sources

- **Obesity Data**: CDC Behavioral Risk Factor Surveillance System (BRFSS)
- **Trend Data**: CDC National Health and Nutrition Examination Survey (NHANES)
- **Food Data**: Comprehensive nutrition database with real-world food items

## Customization

The dashboard is highly customizable through:
- Tailwind CSS classes for styling
- Configurable color schemes in `tailwind.config.js`
- Modular component structure for easy modifications
- Extensible data structure for adding new foods or metrics

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.
# HealthDashboard
