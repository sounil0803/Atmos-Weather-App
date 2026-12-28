from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

GEO_URL = "https://geocoding-api.open-meteo.com/v1/search"
REVERSE_GEO_URL = "https://nominatim.openstreetmap.org/reverse"
WEATHER_URL = "https://api.open-meteo.com/v1/forecast"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/weather")
def get_weather():
    lat = request.args.get("lat")
    lon = request.args.get("lon")
    city = request.args.get("city", "New Delhi")

    try:
        # CASE 1: Coordinates provided by browser geolocation
        if lat and lon:
            latitude = float(lat)
            longitude = float(lon)

            city_name = "Your Location"
            country_name = ""

            try:
                reverse_response = requests.get(
                    REVERSE_GEO_URL,
                    params={
                        "lat": latitude,
                        "lon": longitude,
                        "format": "jsonv2"
                    },
                    headers={"User-Agent": "AtmosWeatherApp/1.0"},
                    timeout=10
                )
                if reverse_response.ok:
                    address = reverse_response.json().get("address", {})
                    city_name = (
                        address.get("city")
                        or address.get("town")
                        or address.get("village")
                        or address.get("municipality")
                        or address.get("county")
                        or address.get("state")
                        or "Your Location"
                    )
                    country_name = address.get("country", "")
            except requests.RequestException:
                pass

        # CASE 2: City name search
        else:
            geo_response = requests.get(
                GEO_URL,
                params={
                    "name": city,
                    "count": 1,
                    "language": "en",
                    "format": "json"
                },
                timeout=10
            )
            geo_response.raise_for_status()

            locations = geo_response.json().get("results", [])

            if not locations:
                return jsonify({"error": "City not found"}), 404

            location = locations[0]
            latitude = location["latitude"]
            longitude = location["longitude"]
            city_name = location["name"]
            country_name = location.get("country", "")

        # FETCH WEATHER DATA
        weather_response = requests.get(
            WEATHER_URL,
            params={
                "latitude": latitude,
                "longitude": longitude,
                "current": [
                    "temperature_2m",
                    "relative_humidity_2m",
                    "apparent_temperature",
                    "is_day",
                    "precipitation",
                    "weather_code",
                    "wind_speed_10m",
                    "wind_direction_10m",
                    "surface_pressure"
                ],
                "hourly": [
                    "temperature_2m",
                    "relative_humidity_2m",
                    "precipitation_probability",
                    "weather_code",
                    "wind_speed_10m"
                ],
                "daily": [
                    "weather_code",
                    "temperature_2m_max",
                    "temperature_2m_min",
                    "sunrise",
                    "sunset"
                ],
                "forecast_days": 6,
                "timezone": "auto"
            },
            timeout=15
        )
        weather_response.raise_for_status()

        weather_data = weather_response.json()

        return jsonify({
            "location": {
                "city": city_name,
                "country": country_name,
                "timezone": weather_data.get("timezone", "")
            },
            "weather": weather_data
        })

    except (requests.RequestException, ValueError):
        return jsonify({
            "error": "Unable to fetch weather data. Please try again."
        }), 503


if __name__ == "__main__":
    app.run(debug=True, port=5000)
