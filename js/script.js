/* ======================================================
   Weather Dashboard
   Part 1
   Async JavaScript + REST API
====================================================== */

// =========================================
// DOM ELEMENTS
// =========================================

const weatherForm = document.getElementById("weatherForm");

const cityInput = document.getElementById("cityInput");

const loading = document.getElementById("loading");

const error = document.getElementById("error");

const errorMessage = document.getElementById("errorMessage");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("windSpeed");

const feelsLike = document.getElementById("feelsLike");

const pressure = document.getElementById("pressure");

const weatherIcon = document.getElementById("weatherIcon");

// =========================================
// API URLs
// =========================================

const GEO_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

// =========================================
// UI HELPERS
// =========================================

function showLoading() {

    loading.classList.remove("hidden");

    weatherCard.classList.add("hidden");

    error.classList.add("hidden");

}

function hideLoading() {

    loading.classList.add("hidden");

}

function showError(message) {

    error.classList.remove("hidden");

    weatherCard.classList.add("hidden");

    errorMessage.textContent = message;

}

function hideError() {

    error.classList.add("hidden");

}

// =========================================
// GET CITY COORDINATES
// =========================================

async function getCoordinates(city) {

    const response = await fetch(

        `${GEO_API}?name=${encodeURIComponent(city)}&count=1`

    );

    if (!response.ok) {

        throw new Error("Unable to connect to Geocoding API.");

    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {

        throw new Error("City not found.");

    }

    return data.results[0];

}

// =========================================
// GET WEATHER DATA
// =========================================

async function getWeather(latitude, longitude) {

    const url =
        `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m,weather_code`;

    const response = await fetch(url);

    if (!response.ok) {

        throw new Error("Unable to retrieve weather.");

    }

    const data = await response.json();

    return data.current;

}

// =========================================
// WEATHER CODE MAPPING
// =========================================

function getWeatherInfo(code) {

    const weatherMap = {

        0: {
            text: "Clear Sky",
            icon: "https://openweathermap.org/img/wn/01d@2x.png"
        },

        1: {
            text: "Mainly Clear",
            icon: "https://openweathermap.org/img/wn/02d@2x.png"
        },

        2: {
            text: "Partly Cloudy",
            icon: "https://openweathermap.org/img/wn/03d@2x.png"
        },

        3: {
            text: "Overcast",
            icon: "https://openweathermap.org/img/wn/04d@2x.png"
        },

        45: {
            text: "Fog",
            icon: "https://openweathermap.org/img/wn/50d@2x.png"
        },

        48: {
            text: "Depositing Rime Fog",
            icon: "https://openweathermap.org/img/wn/50d@2x.png"
        },

        51: {
            text: "Light Drizzle",
            icon: "https://openweathermap.org/img/wn/09d@2x.png"
        },

        53: {
            text: "Moderate Drizzle",
            icon: "https://openweathermap.org/img/wn/09d@2x.png"
        },

        55: {
            text: "Dense Drizzle",
            icon: "https://openweathermap.org/img/wn/09d@2x.png"
        },

        61: {
            text: "Light Rain",
            icon: "https://openweathermap.org/img/wn/10d@2x.png"
        },

        63: {
            text: "Moderate Rain",
            icon: "https://openweathermap.org/img/wn/10d@2x.png"
        },

        65: {
            text: "Heavy Rain",
            icon: "https://openweathermap.org/img/wn/10d@2x.png"
        },

        71: {
            text: "Snow",
            icon: "https://openweathermap.org/img/wn/13d@2x.png"
        },

        80: {
            text: "Rain Showers",
            icon: "https://openweathermap.org/img/wn/09d@2x.png"
        },

        95: {
            text: "Thunderstorm",
            icon: "https://openweathermap.org/img/wn/11d@2x.png"
        }

    };

    return weatherMap[code] || {
        text: "Unknown",
        icon: "https://openweathermap.org/img/wn/50d@2x.png"
    };

}

// =========================================
// RENDER WEATHER
// =========================================

function displayWeather(city, weather) {

    const info = getWeatherInfo(weather.weather_code);

    cityName.textContent = city;

    temperature.textContent =
        `${weather.temperature_2m} °C`;

    description.textContent =
        info.text;

    humidity.textContent =
        `${weather.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${weather.wind_speed_10m} km/h`;

    feelsLike.textContent =
        `${weather.apparent_temperature} °C`;

    pressure.textContent =
        `${weather.pressure_msl} hPa`;

    weatherIcon.src =
        info.icon;

    weatherIcon.alt =
        info.text;

    weatherCard.classList.remove("hidden");

}

// =========================================
// SEARCH WEATHER
// =========================================

async function searchWeather(city) {

    try {

        showLoading();

        hideError();

        const location =
            await getCoordinates(city);

        const weather =
            await getWeather(
                location.latitude,
                location.longitude
            );

        hideLoading();

        displayWeather(
            location.name,
            weather
        );

    }

    catch (err) {

        hideLoading();

        showError(err.message);

    }

}

// =========================================
// FORM SUBMIT
// =========================================

weatherForm.addEventListener(

    "submit",

    function(event){

        event.preventDefault();

        const city =
            cityInput.value.trim();

        if(city===""){

            showError("Please enter a city name.");

            return;

        }

        searchWeather(city);

    }

);

// =========================================
// DEFAULT CITY
// =========================================

searchWeather("Varanasi");

