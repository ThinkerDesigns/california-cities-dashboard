# Project Comparison: Crime Dashboard vs Cities Dashboard

## Original Project (proj9): Manhattan Crime Visualization Dashboard
- **Data Source**: Static CSV file (NYPD complaint data 2019-2021)
- **Focus**: Crime analysis and patterns
- **Filters**: Age range, gender of suspects and victims
- **Charts**:
  - Interactive map of crime locations
  - Top crime locations bar chart
  - Crimes by law category
  - Crime rate by hour timeline
- **Tech Stack**: D3.js v6, Bootstrap 5, fast-csv

## New Project (proj10): California Cities Explorer Dashboard
- **Data Source**: Real-time API (with fallback data)
- **Focus**: Population and demographic analysis
- **Filters**: 
  - Population range (min/max)
  - Region selection
  - Area range (sq mi)
- **Charts**:
  - Top 10 most populated cities
  - Population distribution by region (pie chart)
  - Area vs Population correlation (scatter plot)
  - Population density comparison
  - Cities data table with sorting
- **Tech Stack**: D3.js v6, Bootstrap 5, vanilla JavaScript

## Key Similarities
1. Both use **D3.js v6** for data visualization
2. Both have **interactive filtering systems**
3. Both feature **responsive grid layouts** with multiple chart types
4. Both use **Bootstrap 5** for styling
5. Both follow a **modular code structure**
6. Both include **hover tooltips** for data exploration
7. Both process and transform data before visualization

## Key Differences
1. **Data Source**: Static CSV vs Real-time API
2. **Filtering Approach**: 
   - Crime: Categorical (age groups, gender)
   - Cities: Numerical ranges + categorical (region)
3. **Chart Types**:
   - Crime: Map, bar, category breakdown, timeline
   - Cities: Bar, pie, scatter, density analysis
4. **Use Case**: Crime prevention vs City exploration
5. **Data Processing**: CSV parsing vs API JSON handling

## Technologies Used in New Project
- **HTML5**: Semantic markup with responsive design
- **CSS3**: Grid layout, gradients, animations, media queries
- **JavaScript (ES6+)**: Async/await, arrow functions, fetch API
- **D3.js v6**: Data binding, scales, axes, transitions
- **Bootstrap 5**: Responsive UI components
- **LocalStorage API**: Data caching with 24-hour expiration
- **Fetch API**: Real-time data retrieval

## Running the Projects

### Crime Dashboard
```bash
cd proj9/crime-data-dashboard
npm install
python3 -m http.server 8000
```

### Cities Dashboard
```bash
cd proj10/california-cities-dashboard
npm install  # Optional, no dependencies required
python3 -m http.server 8000
# Or use: npm start
```

Both projects are self-contained and require only a simple HTTP server to run.
