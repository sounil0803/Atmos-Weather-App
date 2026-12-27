# Atmos — Weather Dashboard

A glassmorphism weather dashboard built with **Python (Flask)**, **HTML**, **CSS**, and **JavaScript**, powered by the **Open-Meteo API**.

## Features

- **Auto-Location Detection:** Requests browser location access on startup to show local weather, with an automatic fallback to New Delhi if permission is denied.
- **City Search & Recent History:** Search any city worldwide with a dropdown of your last 5 searches saved locally in `localStorage`.
- **Current Weather & Details:** Live temperature, feels-like temperature, humidity, wind speed and compass direction, visibility, atmospheric pressure, and rain probability.
- **Forecasts:** 5-day daily forecast and upcoming 6-hour hourly forecast.
- **Glassmorphism UI:** Frosted glass cards with hover-lift animations and a blinking live indicator.
- **Dark & Light Themes:** Smooth circular reveal transition expanding from the theme toggle button.
- **In-App Reload:** Refresh weather data for the current location without reloading the entire page.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens.

## Tech Stack

- **Backend:** Python, Flask, Requests
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Font Awesome
- **APIs:** [Open-Meteo](https://open-meteo.com/) (Weather & Geocoding), [Nominatim / OpenStreetMap](https://nominatim.org/) (Reverse Geocoding)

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
