# 🌤️ Weather App - OpenWeatherMap API

A simple, elegant weather application that demonstrates the use of the OpenWeatherMap API with various HTTP methods. This project showcases current weather data, 5-day forecasts, and real-time weather information for any city worldwide.

## 🚀 Features

- **Current Weather Data**: Get real-time weather information for any city
- **5-Day Forecast**: View upcoming weather predictions
- **Geolocation Support**: Automatically detect and display weather for your current location
- **Comprehensive Weather Details**: 
  - Temperature (current, feels like, min, max)
  - Humidity, pressure, visibility
  - Wind speed, direction, and gusts
  - Sunrise and sunset times
  - Cloud coverage
  - Geographical coordinates
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Clean UI**: Minimal and intuitive interface with smooth animations

## 📋 Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An API key from OpenWeatherMap

## 🔑 Getting Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/)
2. Click on "Sign In" or "Sign Up" (top right)
3. Create a free account
4. Go to your profile → "My API Keys"
5. Generate a new API key (or use the default one provided)
6. Copy your API key

**Note**: It may take a few minutes (up to 2 hours) for your API key to become active after generation.

## ⚙️ Setup Instructions

### Step 1: Configure the API Key

1. Open the `script.js` file
2. Find this line near the top:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```
4. Save the file

### Step 2: Run the Application

#### Option 1: Direct Browser Opening
1. Navigate to the project folder
2. Double-click `index.html` to open it in your default browser

#### Option 2: Using VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

#### Option 3: Using Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

#### Option 4: Using Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Run the server
http-server

# Then open: http://localhost:8080
```

## 🎯 Usage

1. **Search by City Name**: 
   - Type a city name in the search box
   - Click "Search" or press Enter
   - View the weather data

2. **Use Current Location**:
   - Click the "📍 Use Current Location" button
   - Allow location access when prompted
   - Weather data for your location will be displayed

3. **View Weather Details**:
   - Current weather with temperature and conditions
   - 5-day forecast with daily predictions
   - Additional information (coordinates, wind, clouds, timezone)

## 🌐 API Endpoints Used

This project demonstrates the use of OpenWeatherMap API with HTTP GET requests:

### 1. Current Weather Data
```
GET https://api.openweathermap.org/data/2.5/weather
Parameters: q (city name) or lat/lon (coordinates), appid, units
```

### 2. 5-Day Forecast
```
GET https://api.openweathermap.org/data/2.5/forecast
Parameters: q (city name) or lat/lon (coordinates), appid, units
```

## 🛠️ HTTP Methods Demonstrated

While OpenWeatherMap primarily uses GET requests, the code includes examples of:

- **GET Requests**: Fetching current weather and forecast data
- **Error Handling**: Handling HTTP status codes (401, 404, etc.)
- **Request Headers**: Setting Accept and Content-Type headers
- **Query Parameters**: Using various query parameters (q, lat, lon, units, appid)
- **Async/Await**: Modern asynchronous JavaScript patterns
- **Promise.all**: Making multiple parallel API requests
- **AbortController**: Implementing request timeouts
- **Fetch API**: Using the native Fetch API for HTTP requests

## 📁 Project Structure

```
weather/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # API integration and logic
└── README.md           # This file
```

## 🎨 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6+)**: Async/await, Fetch API, DOM manipulation
- **OpenWeatherMap API**: Weather data provider

## 🔒 API Key Security

**Important**: For production applications:
- Never commit API keys to version control
- Use environment variables or backend proxy
- Implement API key rotation
- Set up usage limits and monitoring

For this learning project, the API key is in the frontend for simplicity, but this is NOT recommended for production.

## 📊 API Response Examples

### Current Weather Response
```json
{
  "coord": {"lon": -0.1257, "lat": 51.5085},
  "weather": [{"main": "Clouds", "description": "overcast clouds"}],
  "main": {
    "temp": 15.5,
    "feels_like": 14.8,
    "temp_min": 14.2,
    "temp_max": 16.7,
    "pressure": 1013,
    "humidity": 72
  },
  "wind": {"speed": 3.6, "deg": 230},
  "sys": {"country": "GB", "sunrise": 1705303123, "sunset": 1705335456}
}
```

## 🐛 Troubleshooting

### "Invalid API key" Error
- Verify your API key is correct
- Wait a few minutes for the key to activate
- Check if your API key is valid on the OpenWeatherMap dashboard

### "City not found" Error
- Check the spelling of the city name
- Try adding the country code (e.g., "London,UK")
- Use a more common city name

### Geolocation Not Working
- Ensure you're using HTTPS or localhost
- Grant location permissions in your browser
- Check browser console for specific errors

### No Data Displayed
- Check browser console for error messages
- Verify internet connection
- Ensure API key is properly configured

## 📝 Future Enhancements

Potential features to add:
- Historical weather data
- Air quality index
- Weather maps visualization
- Multiple city comparison
- Save favorite locations
- Weather alerts and notifications
- Dark mode toggle
- Unit conversion (Celsius/Fahrenheit)

## 📚 Learning Resources

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [Fetch API MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Async/Await Guide](https://javascript.info/async-await)
- [HTTP Methods Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and add your own enhancements!

## ⭐ Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap icon set

---

**Created as a demonstration of API integration and HTTP methods**

Happy coding! 🌈☀️🌧️
