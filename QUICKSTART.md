# California Cities Dashboard - Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Step 1: Navigate to Project
```bash
cd /Users/user1/Documents/portfolio/proj10/california-cities-dashboard
```

### Step 2: Start Server
```bash
python3 -m http.server 8000
```

### Step 3: Open Browser
```
http://localhost:8000
```

That's it! The dashboard is now running.

---

## 🔍 How to Use

### Searching for a City

1. **Type in the search box** at the top
   - Start typing any California city name (e.g., "san", "los", "oak")
   - Autocomplete suggestions appear instantly
   
2. **Select from suggestions**
   - Click the city name in the dropdown
   - Or press Enter if only one match

3. **View city information**
   - Left panel shows city stats (population, area, density, coordinates)
   - Right side shows ranking and comparison charts

### Exploring Cities

**From the Stats Card (Top-Left)**
- See detailed information about selected city
- Formatted with 4 key metrics
- Brief description included

**From the Ranking Chart (Top-Right)**
- See where city ranks among top 15 California cities
- Selected city highlighted in darker color
- Bars show relative population sizes

**From Nearby Cities Table (Bottom-Left)**
- Discover closest cities by distance
- Click any nearby city to explore it
- Distance shown in miles

**From Comparison Chart (Bottom-Right)**
- Compare with other top 10 cities
- Visual comparison of populations
- Selected city highlighted differently

**From Cities List (Full Width Bottom)**
- Browse all 30 California cities
- Click any city to select and explore
- Shows population and area for each

---

## 🎯 Example: Explore Los Angeles

1. Type "Los Angeles" in search box
2. Click suggestion or press Enter
3. View stats:
   - Population: 3.9M
   - Area: 468.7 sq mi
   - Density: 8,318 people/sq mi
4. See ranking: #1 in California
5. Explore nearby: Long Beach, Santa Ana, Anaheim
6. Compare: vs San Diego (1.4M), San Jose (1M), etc.
7. Click "Long Beach" to explore that city instead

---

## 📊 What Each Section Shows

| Section | Purpose | Interaction |
|---------|---------|-------------|
| Search Panel | Find any city | Type to search |
| City Stats | Show key metrics | View selected city info |
| Ranking | Show top 15 cities | Visual comparison |
| Nearby Cities | Show closest cities | Click to explore |
| Comparison | Compare with top 10 | Visual ranking |
| Cities List | Browse all 30 | Click any city |

---

## 🔧 Data Included

**30 California Cities with:**
- ✓ Current population estimates
- ✓ Geographic coordinates (latitude/longitude)
- ✓ Area in square miles
- ✓ Calculated density (population/area)
- ✓ Distance to other cities

**Complete City List:**
Los Angeles, San Diego, San Jose, San Francisco, Oakland, Sacramento, Long Beach, Fresno, Stockton, Riverside, San Bernardino, Berkeley, Bakersfield, Irvine, Anaheim, Santa Ana, Chula Vista, Vallejo, Fremont, Hayward, Moreno Valley, Visalia, Santa Clarita, Modesto, Sunnyvale, Fontana, Santa Rosa, Ontario, Rancho Cucamonga, Oceanside

---

## 💡 Tips & Tricks

1. **Quick City Jump**
   - Click any city in the cities list to instantly select it
   - Click nearby cities to explore the area
   - No need to use search every time

2. **Keyboard Shortcuts**
   - Start typing → search activates
   - Clear button appears when searching
   - Click city in dropdown or click nearby table row

3. **Responsive Design**
   - Works on desktop, tablet, and mobile
   - Touch-friendly on mobile devices
   - Charts resize automatically

4. **Explore Patterns**
   - Search "San" to see all San* cities
   - Compare coastal vs inland cities
   - Explore metropolitan areas (Bay Area, LA County)

---

## ❓ FAQs

**Q: How is distance calculated?**
A: Using the haversine formula based on city coordinates for accurate miles.

**Q: Can I add more cities?**
A: Edit the `CITIES_DATA` array in `js/index.js` to add more cities.

**Q: Is this real-time data?**
A: This version uses local data. For real API integration, provide an API endpoint.

**Q: Does it work offline?**
A: Yes! All data is local, no internet required after page loads.

**Q: Can I download this?**
A: Yes, the entire project is in `california-cities-dashboard/` folder.

---

## 📁 Project Files

```
california-cities-dashboard/
├── index.html              # Main page (search + dashboard layout)
├── js/
│   ├── index.js            # App logic (search, charts, calculations)
│   └── processing.js       # Data utilities
├── styles/
│   └── style.css           # Responsive design
├── data/
│   └── sample-cities.json  # Sample data file
├── README.md               # Full documentation
├── UPDATES.md              # Change details
├── QUICKSTART.md           # This file
└── package.json            # Project config
```

---

## 🎓 Learning Resources

The code demonstrates:
- **HTML5** - Semantic markup
- **CSS3** - Grid layout, responsive design
- **JavaScript** - ES6+, event handling, calculations
- **D3.js** - Data visualization
- **Search UX** - Autocomplete, suggestions
- **Distance Math** - Haversine formula

Great for learning modern web development!

---

**Happy Exploring! 🌟**
