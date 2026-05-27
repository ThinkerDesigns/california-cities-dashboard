// Data processing utilities for California Cities Dashboard
// This file can be used for server-side data processing or API cache management

/**
 * Process and validate city data
 * @param {Array} data - Raw city data
 * @returns {Array} Processed city data
 */
function processData(data) {
  return data
    .filter((city) => city.name && city.population && city.latitude && city.longitude)
    .map((city) => ({
      ...city,
      density: Math.round(city.population / (city.area || 50)),
      region: assignRegion(city.latitude, city.longitude),
    }));
}

/**
 * Assign region based on coordinates
 * @param {number} latitude
 * @param {number} longitude
 * @returns {string} Region name
 */
function assignRegion(latitude, longitude) {
  // Northern California: lat > 38.5
  if (latitude > 38.5) return "Northern";
  // Bay Area: specific coords
  if (latitude > 37 && latitude < 38.5 && longitude > -123 && longitude < -121.5)
    return "Bay Area";
  // Central: lat 35-37
  if (latitude > 35 && latitude < 37) return "Central";
  // Coastal: lon < -120
  if (longitude < -120) return "Coastal";
  // Southern: default for south
  return "Southern";
}

/**
 * Calculate statistics
 * @param {Array} data - City data
 * @returns {Object} Statistics
 */
function calculateStats(data) {
  return {
    total_cities: data.length,
    total_population: data.reduce((sum, city) => sum + city.population, 0),
    avg_population: Math.round(
      data.reduce((sum, city) => sum + city.population, 0) / data.length
    ),
    avg_area: (data.reduce((sum, city) => sum + (city.area || 50), 0) / data.length).toFixed(
      2
    ),
    avg_density: Math.round(
      data.reduce((sum, city) => sum + city.density, 0) / data.length
    ),
    max_population: Math.max(...data.map((c) => c.population)),
    min_population: Math.min(...data.map((c) => c.population)),
  };
}

/**
 * Sort data by field
 * @param {Array} data - City data
 * @param {string} field - Field to sort by
 * @param {boolean} ascending - Sort direction
 * @returns {Array} Sorted data
 */
function sortData(data, field = "population", ascending = false) {
  return [...data].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];

    if (typeof aVal === "string") {
      return ascending ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }

    return ascending ? aVal - bVal : bVal - aVal;
  });
}

// Test data
const sampleData = [
  { name: "Los Angeles", population: 3898747, latitude: 34.0522, longitude: -118.2437, area: 468.7 },
  { name: "San Diego", population: 1386932, latitude: 32.7157, longitude: -117.1611, area: 325.2 },
  { name: "San Jose", population: 1021795, latitude: 37.3382, longitude: -121.8863, area: 178.3 },
  { name: "San Francisco", population: 873965, latitude: 37.7749, longitude: -122.4194, area: 46.9 },
  { name: "Oakland", population: 433031, latitude: 37.8044, longitude: -122.2712, area: 55.8 },
];

// Run tests if this is executed directly
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    processData,
    assignRegion,
    calculateStats,
    sortData,
  };

  // Test execution
  console.log("=== California Cities Data Processing Test ===\n");
  const processed = processData(sampleData);
  const stats = calculateStats(processed);

  console.log("Processed Data:");
  console.log(JSON.stringify(processed, null, 2));
  console.log("\nStatistics:");
  console.log(JSON.stringify(stats, null, 2));
  console.log("\nSorted by Population (desc):");
  console.log(
    sortData(processed, "population", false)
      .map((c) => `${c.name}: ${c.population}`)
      .join("\n")
  );
}
