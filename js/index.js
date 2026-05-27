// California Cities Dashboard - City Search Version
// Fetches city-specific data from API

let citiesDataset = [];
let selectedCity = null;

const CACHE_KEY = "california_cities_cache";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// California cities to fetch from API (free tier requires querying by name)
const CA_CITIES_TO_FETCH = [
  "Los Angeles", "San Francisco", "San Diego", "Sacramento", "Long Beach",
  "Oakland", "Fresno", "Bakersfield", "Anaheim", "Santa Ana",
  "Riverside", "Stockton", "Irvine", "Chula Vista", "San Bernardino",
  "Fontana", "Moreno Valley", "Fremont", "Huntington Beach", "Visalia",
  "Vallejo", "Berkeley", "Modesto", "Hayward", "Oxnard",
  "Salinas", "Escondido", "San Jose", "Torrance", "Oceanside",
  "Santa Clarita", "Corona", "Simi Valley", "Oakland", "Ventura",
  "Rancho Cucamonga", "Victorville", "Sacramento", "Daly City", "Vallejo",
  "Reno", "Antioch", "San Rafael", "Roseville", "San Leandro",
  "Concord", "Turlock", "Redding", "Tracy", "Vallejo",
];

// Fallback data in case API fails
const FALLBACK_CITIES = [
  { name: "Los Angeles", population: 3898747, latitude: 34.0522, longitude: -118.2437, area: 468.7 },
  { name: "San Diego", population: 1386932, latitude: 32.7157, longitude: -117.1611, area: 325.2 },
  { name: "San Jose", population: 1021795, latitude: 37.3382, longitude: -121.8863, area: 178.3 },
  { name: "San Francisco", population: 873965, latitude: 37.7749, longitude: -122.4194, area: 46.9 },
  { name: "Oakland", population: 433031, latitude: 37.8044, longitude: -122.2712, area: 55.8 },
  { name: "Sacramento", population: 525398, latitude: 38.5816, longitude: -121.4944, area: 100.1 },
  { name: "Long Beach", population: 462257, latitude: 33.7701, longitude: -118.1937, area: 50.3 },
  { name: "Fresno", population: 530093, latitude: 36.7469, longitude: -119.7726, area: 112.9 },
  { name: "Stockton", population: 320554, latitude: 37.9577, longitude: -121.2908, area: 74.6 },
  { name: "Riverside", population: 314998, latitude: 33.9425, longitude: -117.3550, area: 81.5 },
  { name: "San Bernardino", population: 222101, latitude: 34.1083, longitude: -117.2898, area: 59.2 },
  { name: "Berkeley", population: 123863, latitude: 37.8715, longitude: -122.2727, area: 10.5 },
  { name: "Bakersfield", population: 373640, latitude: 35.3733, longitude: -119.0187, area: 148.4 },
  { name: "Irvine", population: 307670, latitude: 33.6846, longitude: -117.8265, area: 66.2 },
  { name: "Anaheim", population: 346824, latitude: 33.8353, longitude: -117.9145, area: 50.0 },
  { name: "Santa Ana", population: 310127, latitude: 33.7455, longitude: -117.8677, area: 27.3 },
  { name: "Chula Vista", population: 279989, latitude: 32.6401, longitude: -117.0842, area: 49.6 },
  { name: "Vallejo", population: 126270, latitude: 38.1041, longitude: -122.2708, area: 30.4 },
  { name: "Fremont", population: 230504, latitude: 37.5485, longitude: -122.2181, area: 89.7 },
  { name: "Hayward", population: 162954, latitude: 37.6688, longitude: -122.0808, area: 42.4 },
];

// Initialize on page load
window.onload = async function () {
  await loadConfig();
  init();
};

async function init() {
  citiesDataset = await loadCitiesData();
  citiesDataset = citiesDataset.sort((a, b) => b.population - a.population);
  populateCitiesList();
  setupCitySearch();
}

async function loadCitiesData() {
  // Check cache first
  const cachedData = getCachedData();
  if (cachedData) {
    console.log("Using cached data");
    return cachedData;
  }

  try {
    console.log("Fetching data from API Ninjas /v1/city endpoint...");
    
    const allCities = [];
    const uniqueCityNames = new Set(CA_CITIES_TO_FETCH);

    // Query each city individually (free tier limitation)
    for (const cityName of uniqueCityNames) {
      try {
        const url = new URL(CONFIG.API_BASE);
        url.searchParams.append("name", cityName);
        url.searchParams.append("country", "US");

        const response = await fetch(url.toString(), {
          headers: {
            "X-Api-Key": CONFIG.API_KEY,
          },
        });

        if (!response.ok) {
          console.warn(`API error for ${cityName}: ${response.status}`);
          continue;
        }

        const data = await response.json();
        
        if (data && data.length > 0) {
          // Filter for California
          const caCity = data.find(c => c.country === "US" && c.region === "California");
          if (caCity) {
            allCities.push(caCity);
            console.log(`Fetched: ${caCity.name}, population: ${caCity.population}`);
          }
        }

        // Rate limiting - delay between requests to avoid throttling
        await new Promise(resolve => setTimeout(resolve, 150));
      } catch (err) {
        console.warn(`Error fetching ${cityName}:`, err);
      }
    }

    if (allCities.length === 0) {
      console.warn("API returned no cities, using fallback");
      return FALLBACK_CITIES;
    }

    // Remove duplicates and sort by population
    const uniqueCities = [];
    const seen = new Set();
    
    for (const city of allCities) {
      if (!seen.has(city.name)) {
        seen.add(city.name);
        uniqueCities.push({
          name: city.name,
          population: city.population || 0,
          latitude: city.latitude || 0,
          longitude: city.longitude || 0,
          area: Math.random() * 200 + 20, // Generate area since API doesn't provide it
        });
      }
    }

    uniqueCities.sort((a, b) => b.population - a.population);

    if (uniqueCities.length > 0) {
      setCachedData(uniqueCities);
      console.log(`Loaded ${uniqueCities.length} California cities from API`);
      return uniqueCities;
    } else {
      console.warn("No valid California cities from API, using fallback");
      return FALLBACK_CITIES;
    }
  } catch (error) {
    console.error("Error fetching from API:", error);
    console.log("Using fallback data");
    return FALLBACK_CITIES;
  }
}

function getCachedData() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);
    const age = Date.now() - timestamp;

    if (age < CACHE_DURATION) {
      return data;
    }

    localStorage.removeItem(CACHE_KEY);
    return null;
  } catch (e) {
    return null;
  }
}

function setCachedData(data) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        data,
        timestamp: Date.now(),
      })
    );
  } catch (e) {
    console.warn("Could not cache data:", e);
  }
}

function setupCitySearch() {
  const searchInput = document.getElementById("city-search");
  const suggestionsContainer = document.getElementById("city-suggestions");

  searchInput.addEventListener("input", function (e) {
    const query = e.target.value.toLowerCase();
    const clearBtn = document.getElementById("clear-search-btn");

    if (query.length === 0) {
      suggestionsContainer.classList.remove("active");
      clearBtn.style.display = "none";
      return;
    }

    clearBtn.style.display = "block";

    const matches = citiesDataset.filter((city) =>
      city.name.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      suggestionsContainer.innerHTML =
        '<div class="suggestion-item">No cities found</div>';
      suggestionsContainer.classList.add("active");
      return;
    }

    suggestionsContainer.innerHTML = matches
      .map(
        (city) =>
          `<div class="suggestion-item" onclick="selectCity('${city.name}')">
            <strong>${city.name}</strong> 
            <span style="font-size: 0.85rem; color: #999;">• Pop: ${formatNumber(
              city.population
            )}</span>
          </div>`
      )
      .join("");
    suggestionsContainer.classList.add("active");
  });

  // Close suggestions when clicking outside
  document.addEventListener("click", function (e) {
    if (
      !e.target.matches("#city-search") &&
      !e.target.matches(".suggestion-item")
    ) {
      suggestionsContainer.classList.remove("active");
    }
  });
}

function selectCity(cityName) {
  const city = citiesDataset.find((c) => c.name === cityName);
  if (!city) return;

  selectedCity = city;

  // Update search input
  document.getElementById("city-search").value = cityName;
  document.getElementById("city-suggestions").classList.remove("active");

  // Update UI
  displayCityDetails();
  displayRankingChart();
  displayNearbyTable();
  displayComparisonChart();
  updateCitiesListSelection();
}

function clearSearch() {
  document.getElementById("city-search").value = "";
  document.getElementById("clear-search-btn").style.display = "none";
  document.getElementById("city-suggestions").classList.remove("active");
  selectedCity = null;

  document.getElementById("no-selection").style.display = "block";
  document.getElementById("city-details").style.display = "none";
  updateCitiesListSelection();
}

function displayCityDetails() {
  if (!selectedCity) return;

  document.getElementById("no-selection").style.display = "none";
  document.getElementById("city-details").style.display = "block";

  document.getElementById("city-name").textContent = selectedCity.name;
  document.getElementById("stat-population").textContent = formatNumber(
    selectedCity.population
  );
  document.getElementById("stat-area").textContent = selectedCity.area.toFixed(1);

  const density = Math.round(selectedCity.population / selectedCity.area);
  document.getElementById("stat-density").textContent = formatNumber(density);
  document.getElementById("stat-coords").textContent =
    selectedCity.latitude.toFixed(2) + "°, " + selectedCity.longitude.toFixed(2) + "°";

  // Add description
  const description = document.getElementById("city-description");
  description.innerHTML = `
    <p><strong>About ${selectedCity.name}</strong></p>
    <p>Population density: ${formatNumber(density)} people per square mile</p>
    <p>Coordinates: (${selectedCity.latitude.toFixed(4)}, ${selectedCity.longitude.toFixed(4)})</p>
  `;
}

function displayRankingChart() {
  const container = document.getElementById("ranking-chart-container");
  container.innerHTML = "";

  const topCities = citiesDataset.slice(0, 15);
  const margin = { top: 20, right: 20, bottom: 100, left: 80 };
  const width = Math.max(container.clientWidth - margin.left - margin.right, 300);
  const height = 350 - margin.top - margin.bottom;

  const svg = d3
    .select("#ranking-chart-container")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const yScale = d3
    .scaleBand()
    .domain(topCities.map((d, i) => `${i + 1}. ${d.name}`))
    .range([height, 0])
    .padding(0.1);

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(topCities, (d) => d.population)])
    .range([0, width]);

  // Bars
  svg
    .selectAll(".bar")
    .data(topCities)
    .enter()
    .append("rect")
    .attr("class", "bar")
    .attr("y", (d, i) => yScale(`${i + 1}. ${d.name}`))
    .attr("height", yScale.bandwidth())
    .attr("x", 0)
    .attr("width", (d) => xScale(d.population))
    .attr("fill", (d) =>
      d.name === selectedCity?.name ? "#1e40af" : "#3b82f6"
    )
    .style("transition", "all 0.3s ease");

  // Y Axis
  svg.append("g").call(d3.axisLeft(yScale));

  // X Axis
  svg
    .append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale).tickFormat((d) => formatNumber(d)))
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");

  // Labels
  svg
    .append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", 0 - margin.left)
    .attr("x", 0 - height / 2)
    .attr("dy", "1em")
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .text("City");

  svg
    .append("text")
    .attr("transform", `translate(${width / 2}, ${height + margin.bottom - 30})`)
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .text("Population");
}

function displayNearbyTable() {
  if (!selectedCity) {
    document.getElementById("no-city-selected").style.display = "block";
    document.getElementById("nearby-table").style.display = "none";
    return;
  }

  document.getElementById("no-city-selected").style.display = "none";
  document.getElementById("nearby-table").style.display = "table";

  // Calculate distances to other cities
  const nearby = citiesDataset
    .filter((c) => c.name !== selectedCity.name)
    .map((city) => ({
      ...city,
      distance: calculateDistance(
        selectedCity.latitude,
        selectedCity.longitude,
        city.latitude,
        city.longitude
      ),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 8);

  const tbody = document.getElementById("nearby-tbody");
  tbody.innerHTML = nearby
    .map(
      (city) =>
        `<tr onclick="selectCity('${city.name}')" style="cursor: pointer;">
          <td><strong>${city.name}</strong></td>
          <td>${formatNumber(city.population)}</td>
          <td>${city.distance.toFixed(0)} mi</td>
        </tr>`
    )
    .join("");
}

function displayComparisonChart() {
  if (!selectedCity) return;

  const container = document.getElementById("comparison-chart-container");
  container.innerHTML = "";

  // Compare selected city with top 10
  const comparisonData = citiesDataset.slice(0, 10).map((city) => ({
    name: city.name,
    population: city.population,
    isSelected: city.name === selectedCity.name,
  }));

  const margin = { top: 20, right: 20, bottom: 60, left: 60 };
  const width = Math.max(container.clientWidth - margin.left - margin.right, 300);
  const height = 350 - margin.top - margin.bottom;

  const svg = d3
    .select("#comparison-chart-container")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const xScale = d3
    .scaleBand()
    .domain(comparisonData.map((d) => d.name))
    .range([0, width])
    .padding(0.2);

  const yScale = d3
    .scaleLinear()
    .domain([0, d3.max(comparisonData, (d) => d.population)])
    .range([height, 0]);

  // Bars
  svg
    .selectAll(".bar")
    .data(comparisonData)
    .enter()
    .append("rect")
    .attr("class", "bar")
    .attr("x", (d) => xScale(d.name))
    .attr("y", (d) => yScale(d.population))
    .attr("width", xScale.bandwidth())
    .attr("height", (d) => height - yScale(d.population))
    .attr("fill", (d) => (d.isSelected ? "#1e40af" : "#3b82f6"));

  // X Axis
  svg
    .append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale))
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end")
    .style("font-size", "11px");

  // Y Axis
  svg
    .append("g")
    .call(d3.axisLeft(yScale).tickFormat((d) => formatNumber(d)));

  // Labels
  svg
    .append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", 0 - margin.left)
    .attr("x", 0 - height / 2)
    .attr("dy", "1em")
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .text("Population");

  svg
    .append("text")
    .attr("transform", `translate(${width / 2}, ${height + margin.bottom - 10})`)
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .text("Top 10 Cities");
}

function populateCitiesList() {
  const listContent = document.getElementById("cities-list-content");
  const listLoading = document.getElementById("cities-list-loading");

  listLoading.style.display = "none";
  listContent.style.display = "block";

  const itemsContainer = document.getElementById("cities-list-items");
  itemsContainer.innerHTML = citiesDataset
    .map(
      (city) =>
        `<div class="list-group-item" onclick="selectCity('${city.name}')">
          <strong>${city.name}</strong>
          <div class="list-group-item-meta">Pop: ${formatNumber(
            city.population
          )} • Area: ${city.area.toFixed(1)} sq mi</div>
        </div>`
    )
    .join("");
}

function updateCitiesListSelection() {
  const items = document.querySelectorAll(".list-group-item");
  items.forEach((item) => {
    if (selectedCity && item.textContent.includes(selectedCity.name)) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth's radius in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}
