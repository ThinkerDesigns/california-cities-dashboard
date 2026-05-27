# API Integration: California Cities Dashboard

## Overview
The California Cities Dashboard uses the **API Ninjas City API** to fetch real-time demographic data for California cities. This document explains the data source, API approach, caching strategy, and error handling.

## API Details

**Service:** API Ninjas City API
**Endpoint:** `https://api.api-ninjas.com/v1/city`
**Authentication:** `X-Api-Key` header with API key
**Plan:** Free tier (no rate limit documented, ~100 requests/day estimated)

### Key Limitation
The free tier does NOT support the `limit` and `offset` parameters for pagination. This means each query returns exactly 1 city result. To fetch multiple California cities, we query each city individually by name.

## Data Fetching Strategy

### Approach
1. **City-by-City Querying**: Maintain a list of ~50 major California cities
2. **Individual API Calls**: For each city, make a request to `/v1/city?name={cityName}&country=US`
3. **Regional Filtering**: Filter results to include only cities from the California region
4. **Deduplication**: Remove duplicates and sort by population

### Request Example
```bash
curl -X GET "https://api.api-ninjas.com/v1/city?name=San%20Francisco&country=US" \
  -H "X-Api-Key: Fy0cwknBUjImxMmkk0uEVTUGJ3Fizl3Bgwq4VPXC"
```

### Response Example
```json
[
  {
    "name": "San Francisco",
    "latitude": 37.7749,
    "longitude": -122.4194,
    "country": "US",
    "population": 3592294,
    "region": "California",
    "is_capital": false
  }
]
```

## Data Fields

- **name**: City name (string)
- **latitude**: Geographic latitude coordinate (number)
- **longitude**: Geographic longitude coordinate (number)
- **country**: ISO 3166 alpha-2 country code (string, always "US")
- **population**: City population count (number)
- **region**: State or region name (string, e.g., "California")
- **is_capital**: Whether the city is a capital (boolean)

## Caching Strategy

**Cache Duration:** 24 hours (configurable in `js/index.js`)
**Storage Method:** Browser `localStorage`
**Cache Key:** `california_cities_cache`

**Cache Flow:**
1. On first load → Fetch from API (takes ~15-20 seconds for 50+ cities)
2. Cache results with current timestamp
3. On subsequent loads within 24 hours → Use cached data (instant)
4. After 24 hours → Automatically fetch fresh data on next load

**Benefit:** Reduces API calls while ensuring data freshness. On free tier with estimated 100 requests/day limit, this approach allows the dashboard to be used ~2000 times per day without exhausting the limit.

## Error Handling

Three-level fallback system ensures the dashboard always works:

1. **Level 1 - Cached Data**: If valid cache exists (< 24 hours old), use it
2. **Level 2 - API Fetch**: Try to fetch from API with data validation
3. **Level 3 - Hardcoded Fallback**: If API fails or returns invalid data, use `FALLBACK_CITIES` array

**Fallback Conditions:**
- Network error (no internet connection)
- API server error (500, 503, etc.)
- Invalid response data (missing required fields)
- Request timeout (> 10 seconds per city)

**Fallback Data:**
20 major California cities with realistic population and coordinate data. See `js/index.js` FALLBACK_CITIES array.

## Rate Limiting

**Free Tier Limits:** 
- Estimated ~100 requests per day
- No documented rate limit per minute
- Requests are rate-limited with 150ms delay between calls

**Conservative Approach:**
- 150ms delay between each city query
- ~50 city queries per load = ~7-8 seconds total load time
- At 1 load per day = 50 API calls/day (half of estimated limit)
- Multiple users can load dashboard before hitting daily limit

## Debugging

Check the browser console (F12 → Console) for logging:
- `"Fetching data from API Ninjas /v1/city endpoint..."` → Fetch started
- `"✓ City Name: population"` → City successfully fetched from API
- `"Loaded X California cities from API"` → Fetch complete, cities cached
- `"Using cached data"` → Loaded from localStorage cache
- `"Using fallback data"` → API failed, using backup cities

## Future Improvements

1. **Premium Plan Migration**: With premium tier, use geographic bounds (`min_lat`, `max_lat`, `min_lon`, `max_lon`) to fetch all California cities at once instead of individual queries
2. **Manual Refresh**: Add UI button to force cache refresh without waiting 24 hours
3. **Progressive Loading**: Show cached data immediately, then fetch new data in background
4. **API Ninjas Alternatives**: Consider other city APIs if rate limits become an issue

## File References

- **API Constants**: `js/index.js` (lines 1-20)
- **Fetch Function**: `js/index.js` (lines 47-135)
- **Cache Functions**: `js/index.js` (lines 137-160)
- **Fallback Data**: `js/index.js` (lines 12-33)
