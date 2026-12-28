const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const errorMessage = document.getElementById("errorMessage");
const searchWrapper = document.getElementById("searchWrapper");
const recentSearchesBox = document.getElementById("recentSearches");
const searchSubmitBtn = document.getElementById("searchSubmitBtn");
const reloadButton = document.getElementById("reloadButton");
const RECENT_KEY = "atmos_recent_searches";

let lastLocationState = { type: "city", city: "New Delhi" };

const weatherCodes = {
    0: ["Clear Sky", "☀️"],
    1: ["Mainly Clear", "🌤️"],
    2: ["Partly Cloudy", "⛅"],
    3: ["Overcast", "☁️"],
    45: ["Foggy", "🌫️"],
    48: ["Depositing Rime Fog", "🌫️"],
    51: ["Light Drizzle", "🌦️"],
    53: ["Drizzle", "🌦️"],
    55: ["Heavy Drizzle", "🌧️"],
    61: ["Light Rain", "🌦️"],
    63: ["Moderate Rain", "🌧️"],
    65: ["Heavy Rain", "🌧️"],
    71: ["Light Snow", "🌨️"],
    73: ["Snow", "❄️"],
    75: ["Heavy Snow", "❄️"],
    80: ["Rain Showers", "🌦️"],
    81: ["Heavy Showers", "🌧️"],
    82: ["Violent Showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with Hail", "⛈️"],
    99: ["Heavy Thunderstorm", "⛈️"]
};

function getWeatherInfo(code) {
    return weatherCodes[code] || ["Unknown", "🌤️"];
}

function getDayName(dateString, options = {}) {
    return new Date(dateString + "T12:00:00").toLocaleDateString(
        "en-US",
        options
    );
}

function getCompassDirection(degrees) {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return directions[Math.round(degrees / 45) % 8];
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
}

function clearError() {
    errorMessage.style.display = "none";
}

function formatHour(timeString) {
    return new Date(timeString).toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true
    });
}


// RECENT SEARCHES

function getRecentSearches() {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
        return [];
    }
}

function saveRecentSearch(city) {
    let searches = getRecentSearches();

    searches = searches.filter(
        item => item.toLowerCase() !== city.toLowerCase()
    );
    searches.unshift(city);
    searches = searches.slice(0, 5);

    localStorage.setItem(RECENT_KEY, JSON.stringify(searches));
}

function renderRecentSearches() {
    const searches = getRecentSearches();
    recentSearchesBox.innerHTML = "";

    if (searches.length === 0) {
        recentSearchesBox.innerHTML =
            '<div class="recent-empty">No recent searches yet</div>';
        return;
    }

    const header = document.createElement("div");
    header.className = "recent-header";
    header.innerHTML = `
        <span>Recent Searches</span>
        <button type="button" class="clear-recent-btn" id="clearRecentBtn">Clear</button>
    `;
    recentSearchesBox.appendChild(header);

    searches.forEach(city => {
        const item = document.createElement("div");
        item.className = "recent-item";
        item.innerHTML = `
            <i class="fa-regular fa-clock"></i>
            <span>${city}</span>
        `;

        item.addEventListener("click", () => {
            cityInput.value = city;
            hideRecentSearches();
            loadWeather(city, true);
        });

        recentSearchesBox.appendChild(item);
    });

    document.getElementById("clearRecentBtn").addEventListener("click", () => {
        localStorage.removeItem(RECENT_KEY);
        hideRecentSearches();
    });
}

function showRecentSearches() {
    renderRecentSearches();
    recentSearchesBox.classList.add("show");
}

function hideRecentSearches() {
    recentSearchesBox.classList.remove("show");
}


// RENDER WEATHER DATA TO UI

function renderWeatherResult(result, saveToHistory = false) {
    const location = result.location;
    const data = result.weather;

    const current = data.current;
    const hourly = data.hourly;
    const daily = data.daily;

    updateCurrentWeather(location, current);
    updateForecast(daily);
    updateHourlyForecast(hourly, current.time);
    updateDetails(current, daily, hourly);

    if (saveToHistory) {
        cityInput.value = location.city;
        saveRecentSearch(location.city);
    }
}


// API REQUESTS (made directly from the visitor's browser)

async function getJSON(url) {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.reason || "Unable to load weather.");
    }

    return data;
}

function fetchForecast(latitude, longitude) {
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility",
        hourly: "temperature_2m,precipitation_probability,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        forecast_days: 6,
        timezone: "auto"
    });

    return getJSON(`https://api.open-meteo.com/v1/forecast?${params}`);
}


// LOAD WEATHER BY CITY NAME

async function loadWeather(city = "New Delhi", saveToHistory = false) {
    lastLocationState = { type: "city", city };
    clearError();
    document.getElementById("cityName").textContent = "Loading...";

    try {
        const geo = await getJSON(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const place = geo.results?.[0];

        if (!place) {
            throw new Error("City not found");
        }

        const weather = await fetchForecast(place.latitude, place.longitude);

        renderWeatherResult({
            location: { city: place.name, country: place.country || "" },
            weather
        }, saveToHistory);

    } catch (error) {
        showError(error.message);
        document.getElementById("cityName").textContent = "Weather unavailable";
    }
}


// LOAD WEATHER BY COORDINATES (SYSTEM LOCATION)

async function loadWeatherByCoords(lat, lon) {
    lastLocationState = { type: "coords", lat, lon };
    clearError();
    document.getElementById("cityName").textContent = "Detecting location...";

    try {
        const weather = await fetchForecast(lat, lon);
        const location = { city: "Your Location", country: "" };

        try {
            const place = await getJSON(
                `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2`
            );
            const a = place.address || {};

            location.city = a.city || a.town || a.village || a.municipality ||
                a.county || a.state || location.city;
            location.country = a.country || "";
        } catch {
            // Keep "Your Location" if the name lookup fails
        }

        renderWeatherResult({ location, weather }, false);

    } catch (error) {
        loadWeather("New Delhi");
    }
}


// DETECT USER LOCATION ON STARTUP

function detectUserLocation() {
    if ("geolocation" in navigator) {
        document.getElementById("cityName").textContent = "Requesting location...";

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                loadWeatherByCoords(latitude, longitude);
            },
            () => {
                loadWeather("New Delhi");
            },
            { timeout: 10000 }
        );
    } else {
        loadWeather("New Delhi");
    }
}


// CURRENT WEATHER

function updateCurrentWeather(location, current) {
    const info = getWeatherInfo(current.weather_code);

    document.getElementById("cityName").textContent = location.country
        ? `${location.city}, ${location.country}`
        : location.city;

    document.getElementById("temperature").textContent =
        `${Math.round(current.temperature_2m)}°`;

    document.getElementById("condition").textContent = info[0];
    document.getElementById("mainWeatherIcon").textContent = info[1];

    document.getElementById("feelsLike").textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    document.getElementById("humidity").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("wind").textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;

    document.getElementById("pressure").textContent =
        `${Math.round(current.surface_pressure)} hPa`;

    document.getElementById("visibility").textContent =
        current.visibility != null
            ? `${(current.visibility / 1000).toFixed(1)} km`
            : "-- km";

    const date = new Date(current.time);

    document.getElementById("locationDate").textContent =
        date.toLocaleString("en-US", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    document.getElementById("currentDate").textContent =
        date.toLocaleDateString("en-US", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });
}


// FIVE DAY FORECAST

function updateForecast(daily) {
    const forecastList = document.getElementById("forecastList");
    forecastList.innerHTML = "";

    for (let i = 1; i < 6; i++) {
        const info = getWeatherInfo(daily.weather_code[i]);

        const day = i === 1
            ? "Tomorrow"
            : getDayName(daily.time[i], { weekday: "long" });

        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);

        const card = document.createElement("div");
        card.className = "forecast-item";

        card.innerHTML = `
            <div>
                <div class="forecast-day">${day}</div>
                <div class="forecast-condition">${info[0]}</div>
            </div>

            <div class="forecast-icon">${info[1]}</div>

            <div class="forecast-temp">
                ${maxTemp}° /
                <span>${minTemp}°</span>
            </div>
        `;

        forecastList.appendChild(card);
    }
}


// HOURLY FORECAST

function updateHourlyForecast(hourly, currentTime) {
    const hourlyList = document.getElementById("hourlyList");
    hourlyList.innerHTML = "";

    let startIndex = hourly.time.findIndex(time => time >= currentTime);

    if (startIndex === -1) {
        startIndex = 0;
    }

    for (let i = startIndex; i < startIndex + 6; i++) {
        if (i >= hourly.time.length) break;

        const info = getWeatherInfo(hourly.weather_code[i]);
        const temp = Math.round(hourly.temperature_2m[i]);

        const card = document.createElement("div");
        card.className = "hourly-item";

        card.innerHTML = `
            <div class="hourly-time">${formatHour(hourly.time[i])}</div>
            <div class="hourly-icon">${info[1]}</div>
            <div class="hourly-temp">${temp}°C</div>
        `;

        hourlyList.appendChild(card);
    }
}


// WEATHER DETAILS

function updateDetails(current, daily, hourly) {
    const max = Math.round(daily.temperature_2m_max[0]);
    const min = Math.round(daily.temperature_2m_min[0]);

    document.getElementById("detailTemp").textContent =
        `${Math.round(current.temperature_2m)}°C`;

    document.getElementById("minMax").textContent =
        `Max: ${max}°C / Min: ${min}°C`;

    document.getElementById("windDirection").textContent =
        getCompassDirection(current.wind_direction_10m);

    document.getElementById("windDetails").textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;

    const hourIndex = Math.max(
        0,
        hourly.time.findIndex(time => time >= current.time)
    );

    const rainProbability = hourly.precipitation_probability[hourIndex];

    document.getElementById("rainChance").textContent =
        `${rainProbability ?? 0}%`;
}


// CITY SEARCH & RECENT DROPDOWN TRIGGERS

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        hideRecentSearches();
        loadWeather(city, true);
    } else {
        showRecentSearches();
    }
});

cityInput.addEventListener("focus", showRecentSearches);
cityInput.addEventListener("click", showRecentSearches);

searchSubmitBtn.addEventListener("click", (event) => {
    if (!cityInput.value.trim()) {
        event.preventDefault();
        showRecentSearches();
    }
});

document.addEventListener("click", (event) => {
    if (!searchWrapper.contains(event.target)) {
        hideRecentSearches();
    }
});


// LIGHT / DARK THEME (CIRCULAR SPREAD FROM BUTTON)

const themeButton = document.getElementById("themeButton");

function applyThemeToggle() {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeButton.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';
}

themeButton.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!document.startViewTransition || prefersReducedMotion) {
        applyThemeToggle();
        return;
    }

    const rect = themeButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
        applyThemeToggle();
    });

    transition.ready.then(() => {
        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`
                ]
            },
            {
                duration: 600,
                easing: "ease-in-out",
                pseudoElement: "::view-transition-new(root)"
            }
        );
    });
});


// NAVIGATION ACTIVE STATE

document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", function() {
        document.querySelectorAll(".nav-item").forEach(nav => {
            nav.classList.remove("active");
        });

        this.classList.add("active");
    });
});


// RELOAD WEATHER BUTTON

reloadButton.addEventListener("click", async () => {
    reloadButton.classList.add("spinning");
    reloadButton.disabled = true;

    try {
        if (lastLocationState.type === "coords") {
            await loadWeatherByCoords(
                lastLocationState.lat,
                lastLocationState.lon
            );
        } else {
            await loadWeather(lastLocationState.city, false);
        }
    } finally {
        reloadButton.classList.remove("spinning");
        reloadButton.disabled = false;
    }
});


// INITIAL LOAD (AUTO-DETECT LOCATION WITH NEW DELHI FALLBACK)

detectUserLocation();
