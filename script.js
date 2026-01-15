// OpenWeatherMap API Configuration
// Replace 'YOUR_API_KEY_HERE' with your actual API key from https://openweathermap.org/api
const API_KEY = '7dbc42b32720a646e96a03a74a8df370';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// API Endpoints - Demonstrating different endpoints
const API_ENDPOINTS = {
    CURRENT_WEATHER: `${BASE_URL}/weather`,
    FORECAST: `${BASE_URL}/forecast`,
    // Additional endpoints available:
    // ONE_CALL: 'https://api.openweathermap.org/data/3.0/onecall',
    // AIR_POLLUTION: `${BASE_URL}/air_pollution`,
    // GEOCODING: 'http://api.openweathermap.org/geo/1.0/direct'
};

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const currentLocationBtn = document.getElementById('currentLocationBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const weatherDisplay = document.getElementById('weatherDisplay');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
    } else {
        showError('Please enter a city name');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

currentLocationBtn.addEventListener('click', getCurrentLocationWeather);

// Initialize with a default city
window.addEventListener('DOMContentLoaded', () => {
    fetchWeatherByCity('London');
});

/**
 * HTTP GET Request - Fetch weather by city name
 * This demonstrates the primary HTTP GET method used with weather APIs
 */
async function fetchWeatherByCity(city) {
    try {
        showLoading();
        hideError();

        // API Call 1: Current Weather Data (HTTP GET)
        const weatherUrl = `${API_ENDPOINTS.CURRENT_WEATHER}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const weatherResponse = await fetch(weatherUrl, {
            method: 'GET', // Explicitly showing HTTP GET method
            headers: {
                'Accept': 'application/json',
            }
        });

        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (weatherResponse.status === 401) {
                throw new Error('Invalid API key. Please check your API configuration.');
            } else {
                throw new Error(`HTTP Error: ${weatherResponse.status}`);
            }
        }

        const weatherData = await weatherResponse.json();
        console.log('Current Weather Data:', weatherData); // Log API response

        // API Call 2: 5-Day Forecast (HTTP GET)
        const forecastUrl = `${API_ENDPOINTS.FORECAST}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const forecastResponse = await fetch(forecastUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        const forecastData = await forecastResponse.json();
        console.log('Forecast Data:', forecastData); // Log API response

        // Display the data
        displayWeatherData(weatherData);
        displayForecast(forecastData);

        hideLoading();
        weatherDisplay.classList.add('show');

    } catch (error) {
        hideLoading();
        showError(error.message);
        console.error('Error fetching weather:', error);
    }
}

/**
 * HTTP GET Request - Fetch weather by coordinates (latitude, longitude)
 * Demonstrates using geographical coordinates with the API
 */
async function fetchWeatherByCoordinates(lat, lon) {
    try {
        showLoading();
        hideError();

        // API Call with coordinates (HTTP GET)
        const weatherUrl = `${API_ENDPOINTS.CURRENT_WEATHER}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const weatherResponse = await fetch(weatherUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data for your location');
        }

        const weatherData = await weatherResponse.json();

        // Fetch forecast for coordinates
        const forecastUrl = `${API_ENDPOINTS.FORECAST}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const forecastResponse = await fetch(forecastUrl, {
            method: 'GET'
        });

        const forecastData = await forecastResponse.json();

        displayWeatherData(weatherData);
        displayForecast(forecastData);

        hideLoading();
        weatherDisplay.classList.add('show');

    } catch (error) {
        hideLoading();
        showError(error.message);
        console.error('Error fetching weather by coordinates:', error);
    }
}



/**
 * Get current location using Geolocation API
 */
function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }

    showLoading();
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherByCoordinates(latitude, longitude);
        },
        (error) => {
            hideLoading();
            showError('Unable to retrieve your location. Please enter a city manually.');
            console.error('Geolocation error:', error);
        }
    );
}

/**
 * Display current weather data
 */
function displayWeatherData(data) {
    // City information
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('country').textContent = data.sys.country;

    // Temperature
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;

    // Weather description and icon
    document.getElementById('description').textContent = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById('weatherIcon').alt = data.weather[0].description;

    // Weather details
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    // Sunrise and sunset
    document.getElementById('sunrise').textContent = formatTime(data.sys.sunrise);
    document.getElementById('sunset').textContent = formatTime(data.sys.sunset);

    // Coordinates
    document.getElementById('lat').textContent = data.coord.lat.toFixed(4);
    document.getElementById('lon').textContent = data.coord.lon.toFixed(4);

    // Wind details
    document.getElementById('windDeg').textContent = data.wind.deg;
    document.getElementById('windGust').textContent = data.wind.gust ? `${data.wind.gust} m/s` : 'N/A';

    // Cloudiness
    document.getElementById('clouds').textContent = data.clouds.all;

    // Timezone
    const timezoneOffset = data.timezone / 3600;
    document.getElementById('timezone').textContent = `UTC ${timezoneOffset >= 0 ? '+' : ''}${timezoneOffset}`;
}

/**
 * Display 5-day forecast
 */
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    // Get one forecast per day (at noon)
    const dailyForecasts = data.list.filter(item => {
        const date = new Date(item.dt * 1000);
        return date.getHours() === 12;
    }).slice(0, 5);

    dailyForecasts.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        forecastCard.innerHTML = `
            <div class="date">${dayName}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" 
                     alt="${forecast.weather[0].description}">
            </div>
            <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
            <div class="forecast-desc">${forecast.weather[0].description}</div>
            <div class="forecast-details">
                <small>H: ${Math.round(forecast.main.temp_max)}° L: ${Math.round(forecast.main.temp_min)}°</small>
            </div>
        `;
        forecastContainer.appendChild(forecastCard);
    });
}

/**
 * Utility Functions
 */
function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function showLoading() {
    loadingSpinner.classList.add('show');
    weatherDisplay.classList.remove('show');
}

function hideLoading() {
    loadingSpinner.classList.remove('show');
}



function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    weatherDisplay.classList.remove('show');
}

function hideError() {
    errorMessage.classList.remove('show');
}

/**
 * Additional API Usage Examples
 * 
 * The OpenWeatherMap API supports various HTTP methods and endpoints:
 * 
 * 1. GET /weather - Current weather data (implemented above)
 * 2. GET /forecast - 5-day forecast (implemented above)
 * 3. GET /forecast/daily - Daily forecast for 16 days (requires subscription)
 * 4. GET /onecall - One Call API 3.0 (current + forecast + historical)
 * 5. GET /air_pollution - Air pollution data
 * 6. GET /geo/direct - Geocoding (convert location name to coordinates)
 * 
 * While OpenWeatherMap primarily uses GET requests for fetching data,
 * other weather APIs may support:
 * - POST: For bulk data requests or complex queries
 * - PUT: For updating user preferences or saved locations
 * - DELETE: For removing saved data
 * - PATCH: For partial updates
 */

// Example: Multiple parallel API calls using Promise.all
async function fetchMultipleWeatherData(cities) {
    try {
        const promises = cities.map(city => 
            fetch(`${API_ENDPOINTS.CURRENT_WEATHER}?q=${city}&appid=${API_KEY}&units=metric`)
                .then(res => res.json())
        );

        const results = await Promise.all(promises);
        console.log('Multiple cities weather:', results);
        return results;
    } catch (error) {
        console.error('Error fetching multiple cities:', error);
    }
}

// Example: Using async/await with error handling
async function advancedAPICall(city) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

    try {
        const response = await fetch(
            `${API_ENDPOINTS.CURRENT_WEATHER}?q=${city}&appid=${API_KEY}&units=metric`,
            {
                method: 'GET',
                signal: controller.signal,
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('API Response Headers:', response.headers);
        console.log('API Response Data:', data);
        
        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('Request timeout');
        } else {
            console.error('API Error:', error);
        }
        throw error;
    }
}
