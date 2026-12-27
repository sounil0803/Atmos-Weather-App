# 🌤️ Atmos - Responsive Weather Dashboard
----

<p align="center">
A modern, responsive glassmorphism weather dashboard designed to deliver real-time weather conditions, hourly trends, and 5-day forecasts. Built using Python (Flask), HTML5, CSS3, and Vanilla JavaScript with free public weather APIs.
</p>

---

## 📖 Overview

**Atmos** is a full-stack weather web application that combines a lightweight **Flask** backend with a sleek frosted-glass frontend. It automatically detects the user's location on startup (with a graceful fallback to New Delhi) and lets users search any city worldwide with instant updates and smooth animations.

---

## 🚀 For Demo

https://atmos-weather-app-umf6.onrender.com

*(Note: Hosted on Render's free tier — if the app has been inactive, the first load may take about a minute to wake up.)*

---

## ✨ Features

- 📍 Automatic Browser Geolocation Detection
- 🏙️ Global City Search with Error Handling
- 🕒 Recent Search History Dropdown (saved in `localStorage`)
- 🌡️ Live Current Weather & Feels-Like Temperature
- 📅 5-Day Daily Forecast
- ⏰ Upcoming 6-Hour Hourly Forecast
- 🧭 Detailed Metrics (Humidity, Wind Speed & Direction, Visibility, Pressure, Rain Probability)
- 🪟 Glassmorphism UI with Smooth Hover-Lift Cards
- 🌗 Dark & Light Mode with Circular Reveal Animation
- 🔄 In-App Weather Reload Button
- 🟢 Blinking LIVE Status Indicator
- 📱 Fully Responsive Design

---

## 🛠️ Technologies Used

- Python & Flask
- Requests & Gunicorn
- HTML5
- CSS3 (Flexbox, CSS Grid, Glassmorphism, View Transitions API)
- Vanilla JavaScript
- Font Awesome & Google Fonts (Inter)
- Open-Meteo API (Weather & Geocoding)
- OpenStreetMap Nominatim API (Reverse Geocoding)

---

## 📂 Project Structure

```text
atmos-weather-app/
│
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

## 🧩 Dashboard Sections

- 🏠 Home / Current Weather Card
- 🔍 Search Bar & Recent Searches
- 📅 5-Day Forecast
- ⏰ Hourly Forecast
- ℹ️ Weather Details

---

## 🎯 Learning Objectives

This project helped in learning:

- Building a Flask Backend & REST API Proxy
- Working with Third-Party Weather & Geocoding APIs
- Browser Geolocation API & Fallback Handling
- Client-Side State Management with `localStorage`
- Modern CSS Glassmorphism, Grid, and Flexbox
- Smooth Theme Transitions using the View Transitions API
- Deploying a Python Web App to Render

---

## 🔮 Future Improvements

- Celsius / Fahrenheit (`°C` / `°F`) Unit Toggle
- Save Dark / Light Theme Preference in `localStorage`
- Air Quality Index (AQI) & UV Index
- Sunrise & Sunset Timeline
- Dynamic Backgrounds Based on Live Weather Conditions

---

## 📱 Responsive

Works seamlessly on:

- 💻 Desktop
- 💼 Laptop
- 📱 Mobile
- 📟 Tablet

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## 📄 License

This project is created for educational and portfolio purposes.

---

## 👨‍💻 Author

**Sounil Sarkar**

GitHub: https://github.com/sounil0803

LinkedIn: https://www.linkedin.com/in/sounil-sarkar-1a4337436/

Instagram: https://www.instagram.com/sounil_sarkar

📧 Feel free to connect and explore my profile!

---

### ⭐ If you like this project, don't forget to Star the repository!
