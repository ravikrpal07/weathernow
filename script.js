
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");

const weatherSection = document.getElementById("weather");
const forecastSection = document.getElementById("forecast-section");

const weatherCodes = {
  0: "Clear sky ☀️",
  1: "Mainly clear 🌤️",
  2: "Partly cloudy ⛅",
  3: "Overcast ☁️",
  45: "Foggy 🌫️",
  48: "Foggy 🌫️",
  51: "Light drizzle 🌦️",
  53: "Drizzle 🌦️",
  55: "Heavy drizzle 🌧️",
  61: "Light rain 🌦️",
  63: "Rain 🌧️",
  65: "Heavy rain 🌧️",
  71: "Light snow 🌨️",
  73: "Snow 🌨️",
  75: "Heavy snow ❄️",
  80: "Rain showers 🌦️",
  81: "Rain showers 🌧️",
  82: "Heavy showers 🌧️",
  95: "Thunderstorm ⛈️",
  96: "Thunderstorm with hail ⛈️",
  99: "Thunderstorm with hail ⛈️"
};

async function getWeather(city) {
  message.textContent = "Loading weather...";
  weatherSection.hidden = true;
  forecastSection.hidden = true;

  try {
    const geoURL = new URL(
      "https://geocoding-api.open-meteo.com/v1/search"
    );

    geoURL.search = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json"
    });

    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) {
      throw new Error("Unable to search for this city.");
    }

    const geoData = await geoResponse.json();
    const place = geoData.results?.[0];

    if (!place) {
      throw new Error("City not found. Please try another name.");
    }

    const weatherURL = new URL(
      "https://api.open-meteo.com/v1/forecast"
    );

    weatherURL.search = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "weather_code",
        "wind_speed_10m"
      ].join(","),
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min"
      ].join(","),
      forecast_days: "5",
      timezone: "auto"
    });

    const response = await fetch(weatherURL);
    if (!response.ok) {
      throw new Error("Unable to retrieve weather data.");
    }

    const data = await response.json();

    const current = data.current;

    document.getElementById("city-name").textContent =
      `${place.name}, ${place.country}`;

    document.getElementById("description").textContent =
      weatherCodes[current.weather_code] ??
      "Weather information unavailable";

    document.getElementById("temperature").textContent =
      `${Math.round(current.temperature_2m)}°C`;

    document.getElementById("feels-like").textContent =
      `Feels like ${Math.round(current.apparent_temperature)}°C`;

    document.getElementById("humidity").textContent =
      `${current.relative_humidity_2m}%`;

    document.getElementById("wind").textContent =
      `${current.wind_speed_10m} km/h`;

    weatherSection.hidden = false;

    const forecast = document.getElementById("forecast");
    forecast.replaceChildren();

    data.daily.time.forEach((date, index) => {
      const card = document.createElement("div");
      card.className = "forecast-card";

      const day = new Date(`${date}T12:00:00`)
        .toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric"
        });

      const description =
        weatherCodes[data.daily.weather_code[index]] ??
        "Unknown conditions";

      const heading = document.createElement("h3");
      heading.textContent = day;

      const condition = document.createElement("p");
      condition.textContent = description;

      const temperatures = document.createElement("p");
      temperatures.textContent =
        `${Math.round(data.daily.temperature_2m_max[index])}° / ` +
        `${Math.round(data.daily.temperature_2m_min[index])}°`;

      card.append(heading, condition, temperatures);
      forecast.appendChild(card);
    });

    forecastSection.hidden = false;
    message.textContent = `Weather updated for ${place.name}.`;

  } catch (error) {
    message.textContent =
      error.message || "Something went wrong. Please try again.";
  }
}

// Search when the user submits the form.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (city) {
    getWeather(city);
  }
});

getWeather("Indore");