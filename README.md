California Cities Explorer Dashboard

A web based application for exploring demographic data about California cities. The dashboard displays population statistics, geographic information, and city comparisons in an interactive interface.

Overview

This project fetches real time data from the API Ninjas City API and presents it through an intuitive dashboard. Users can search for California cities and view detailed information including population, coordinates, and nearby cities.

Features

Search Functionality: Quick search box with autocomplete suggestions for all available cities.

City Statistics: View detailed population data and geographic coordinates for selected cities.

Nearby Cities: Automatically calculates and displays nearby cities using distance calculations.

Population Ranking: Visual ranking of top cities by population.

City Comparison: Compare population statistics between selected cities.

Complete City List: Browsable list of all available California cities.

Data Caching: Smart 24 hour browser cache to minimize API calls and improve performance.

Fallback System: Automatically uses cached or hardcoded data if API is unavailable.

Getting Started

Prerequisites

A web browser (Chrome, Firefox, Safari, or Edge)
An internet connection for first load (subsequent loads use cache)
An API Ninjas account (free tier available at api-ninjas.com)

Setup

1. Clone or download this project
2. Create a .env file in the project root using .env.example as a template
3. Add your API Ninjas API key to the .env file
4. Start a local web server

Starting the Server

Using Python 3:

  python3 -m http.server 8000

Using Python 2:

  python2 -m SimpleHTTPServer 8000

Using Node.js:

  npx http-server

Then open http://localhost:8000 in your web browser.

Configuration

The .env file stores your API credentials. Copy .env.example and fill in your values:

  API_KEY=your_api_ninjas_key_here
  API_BASE=https://api.api-ninjas.com/v1/city

Important: Never commit the .env file to version control. It is already in .gitignore for safety.

How It Works

On First Load

1. The dashboard checks for cached data in your browser
2. If cache is empty or expired, it fetches data from API Ninjas
3. It queries approximately 50 major California cities
4. Results are cached for 24 hours to improve performance
5. All data is stored in your browser's localStorage

On Subsequent Loads

If you load within 24 hours, cached data is used immediately. After 24 hours, the cache expires and fresh data is fetched on the next load.

Error Handling

The dashboard has three levels of fallback protection:

Level 1: Uses cached data if available
Level 2: Fetches from API Ninjas with validation
Level 3: Uses hardcoded fallback cities if API fails

This ensures the dashboard always works even if the API is down or your internet is slow.

API Information

Service: API Ninjas City API
Endpoint: /v1/city
Authentication: X-Api-Key header
Free Tier: Supports basic city queries without pagination

Note: The free tier requires querying cities individually by name. Premium tier would allow fetching all cities at once using geographic bounds.

Debugging

Open your browser's developer console (F12) to see API activity and error messages:

  "Fetching data from API Ninjas /v1/city endpoint..." = Starting fetch
  "City Name: population" = Successfully fetched city
  "Loaded X California cities from API" = Fetch complete
  "Using cached data" = Loaded from browser cache
  "Using fallback data" = API failed, using backup cities

File Structure

index.html: Main dashboard UI with grid layout and chart containers
js/config.js: Configuration loader for .env variables
js/index.js: Application logic, API fetching, chart rendering, and search
styles/style.css: Responsive layout and visual styling
.env: API credentials (not committed to version control)
.env.example: Template for .env file

Technologies Used

D3.js v6: Data visualization and chart rendering
Bootstrap 5: Responsive UI framework
Vanilla JavaScript: No build tools or dependencies required
HTML5 and CSS3: Modern web standards

Browser Compatibility

Works on all modern browsers:

Chrome/Edge (latest)
Firefox (latest)
Safari (latest)
Mobile browsers

Future Enhancements

Upgrade to API Ninjas Premium plan for faster data loading
Add manual refresh button to update data without waiting 24 hours
Implement progressive loading to show cached data while fetching new data
Add data export functionality (CSV, JSON)
Include historical data trends
Add more demographic fields if API provides them

License

MIT License. See LICENSE file for details.

Support

If you encounter issues:

1. Check the browser console for error messages (F12)
2. Verify your API key is correct in the .env file
3. Clear browser cache (localStorage) and reload
4. Ensure you are connected to the internet
5. Check that your API key has not exceeded the free tier limit

Contact

For questions or suggestions, please create an issue or reach out through your preferred contact method.
