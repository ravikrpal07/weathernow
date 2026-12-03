# WeatherNow ☀️

A clean, responsive weather app that shows current conditions and a 5-day forecast for any city in the world. Built with plain HTML, CSS, and JavaScript, with no frameworks, no build step, and no API key required.

## Features

- 🔍 Search weather by city name
- 🌡️ Current temperature, "feels like" temperature, humidity, and wind speed
- 📅 5-day forecast with daily conditions and high/low temperatures
- 📱 Fully responsive layout (desktop and mobile)
- ⚡ Loads weather for Indore by default on startup
- ⚠️ Friendly messages for loading, city-not-found, and network errors
- ♿ Accessible markup (`aria-label`, `role="status"` for live updates)

## Tech Stack

- **HTML5** for structure
- **CSS3** (Flexbox and Grid) for styling and responsive layout
- **Vanilla JavaScript (ES6+)** using `fetch`, `async/await`, and `URLSearchParams`
- **[Open-Meteo](https://open-meteo.com/)** APIs, free and with no API key:
  - [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to convert a city name into coordinates
  - [Weather Forecast API](https://open-meteo.com/en/docs) for current and daily weather data

## Project Structure

```
weathernow/
├── index.html   # Page structure and markup
├── style.css    # Styles and responsive layout
└── script.js    # API calls, data handling, and DOM updates
```

## Getting Started

### Prerequisites

Just a modern web browser and an internet connection. Nothing to install.

### Run locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Open the app**

   Double-click `index.html`, or serve it with a local server (recommended):
   ```bash
   # Python 3
   python -m http.server 8000

   # or Node.js
   npx serve
   ```
   Then visit `http://localhost:8000`.

   You can also use the **Live Server** extension in VS Code.

## How It Works

1. The user enters a city name and submits the form.
2. `script.js` sends the name to the Open-Meteo **Geocoding API** and takes the first match (name, country, latitude, longitude).
3. The coordinates are sent to the Open-Meteo **Forecast API**, requesting:
   - **Current:** temperature, apparent temperature, humidity, wind speed, weather code
   - **Daily:** weather code, max temperature, min temperature (5 days)
4. Numeric weather codes (WMO codes) are mapped to readable descriptions and emojis.
5. The UI is updated using safe DOM methods (`textContent`, `createElement`) rather than `innerHTML`.

## Units

| Measurement | Unit |
|-------------|------|
| Temperature | °C |
| Wind speed  | km/h |
| Humidity    | % |

## Possible Improvements

- [ ] Toggle between °C and °F
- [ ] Detect the user's location with the Geolocation API
- [ ] City suggestions / autocomplete while typing
- [ ] Hourly forecast
- [ ] Remember the last searched city using `localStorage`
- [ ] Day/night themes (the `is_day` value is already requested from the API)
- [ ] Cover the full set of WMO weather codes (some codes currently show a generic fallback)

## Data Source

Weather data is provided by [Open-Meteo](https://open-meteo.com/), which is free for non-commercial use.


## Author
Made by RAVI KUMAR PAL.