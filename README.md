# Atmos — Weather Dashboard

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-Backend-000000?logo=flask&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-438BFF)
![Hosted on Render](https://img.shields.io/badge/Hosted%20on-Render-46E3B7?logo=render&logoColor=black)

**[Live Demo →](https://atmos-weather-app-umf6.onrender.com)**

Atmos is a responsive, glassmorphism-styled weather dashboard built with **Python (Flask)** on the backend and **HTML, CSS, and Vanilla JavaScript** on the frontend. It delivers real-time weather conditions, hourly trends, and 5-day forecasts using free, keyless public APIs.

> **Note:** The live demo is hosted on Render's free tier. If the app has been inactive for more than 15 minutes, the initial load may take ~1 minute while the server wakes up.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [How It Works](#how-it-works)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Future Improvements](#future-improvements)

---

## Features

### Weather & Location
- **Automatic Geolocation:** Prompts for browser location permission on startup and automatically fetches local weather using latitude and longitude.
- **Graceful Fallback:** Defaults to **New Delhi** if location permission is denied, unsupported, or times out.
- **Global City Search:** Search any city worldwide with instant weather updates and clear error handling for invalid queries.
- **Recent Search History:** Saves your last 5 searched cities in `localStorage` and displays them in a clickable dropdown with a one-click **Clear** option.
- **Comprehensive Metrics:**
  - **Current Weather:** Temperature, weather condition, dynamic weather icon, feels-like temperature, humidity, wind speed, visibility, and atmospheric pressure.
  - **5-Day Forecast:** Daily high/low temperatures and condition summaries.
  - **Hourly Forecast:** Upcoming 6-hour temperature and condition breakdown.
  - **Weather Details:** Daily min/max range, compass wind direction (N, NE, E, etc.), and current rain probability.

### UI/UX & Interactive Controls
- **Glassmorphism Design:** Frosted glass cards (`backdrop-filter: blur`) with translucent borders, subtle inner highlights, and smooth hover-lift effects.
- **Circular Theme Reveal:** Dark and light mode toggle powered by the **View Transitions API**, creating a smooth circular reveal animation expanding from the theme button (with a clean fallback for unsupported browsers and reduced-motion preferences).
- **In-App Weather Reload:** Refresh button with a spinning state that re-fetches live data for the currently active city or GPS coordinates without reloading the entire page.
- **Live Status Indicator:** Blinking green `LIVE` badge on the current weather card.
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend** | Python, Flask, Requests | Serves the frontend and proxies weather/geocoding API calls |
| **WSGI Server** | Gunicorn | Production server for hosting on Render |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | Responsive UI, glassmorphism styling, animations, and DOM updates |
| **Icons & Fonts** | Font Awesome 6, Google Fonts (`Inter`) | Weather/UI icons and clean typography |
| **Weather API** | [Open-Meteo](https://open-meteo.com/) | Current, hourly, and 5-day forecast data + city geocoding |
| **Reverse Geocoding** | [OpenStreetMap Nominatim](https://nominatim.org/) | Converts browser GPS coordinates into city and country names |
| **Hosting** | [Render](https://render.com/) | Free HTTPS web service deployment |

---

## How It Works

1. **Startup:** `script.js` calls `navigator.geolocation.getCurrentPosition()` to request the user's coordinates.
2. **Backend Request:** The frontend sends either `?lat=...&lon=...` (from GPS) or `?city=...` (from search/fallback) to Flask's `/api/weather` endpoint.
3. **Geocoding & Weather Fetch:**
   - If coordinates are provided, Flask queries **Nominatim** to resolve the city/country name.
   - If a city name is provided, Flask queries **Open-Meteo Geocoding** to resolve coordinates.
   - Flask then fetches current, hourly, and 6-day forecast data from **Open-Meteo Forecast API** and returns a unified JSON payload.
4. **UI Rendering:** JavaScript maps WMO weather codes to human-readable descriptions and icons, updates all dashboard cards, and stores searched cities in `localStorage`.

---

## API Endpoints

### `GET /`
Renders the main dashboard (`templates/index.html`).

### `GET /api/weather`
Returns weather and location data in JSON format.

| Query Parameter | Type | Description |
| :--- | :--- | :--- |
| `city` | `string` | City name to search (defaults to `New Delhi` if no parameters are passed) |
| `lat` & `lon` | `float` | Latitude and longitude for coordinate-based lookup |

**Example Request:**
```http
GET /api/weather?city=London
```

---

## Project Structure

```text
atmos-weather-app/
├── app.py
├── requirements.txt
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

---

## Customization

- **Background image:** Replace the `url(...)` inside the `body` rule in `static/style.css`.
- **Fallback city:** Update `"New Delhi"` in `app.py` and `static/script.js`.
- **Theme transition speed:** Adjust `duration: 600` (in ms) in `static/script.js`.

---

## Future Improvements

- Celsius / Fahrenheit (`°C` / `°F`) unit toggle
- Save theme preference (`dark` / `light`) in `localStorage`
- Air Quality Index (AQI) and UV index metrics
- Dynamic background images that adapt to current weather conditions
