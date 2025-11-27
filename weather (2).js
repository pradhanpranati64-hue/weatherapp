const apiKey = "e17793b68f5cd3a9453ff148a4cb5230";
const backendUrl = "http://pranatiweather.infinityfreeapp.com/ISA/weather.php"; 

async function getAndDisplayWeather(city) {
    let data;

    if (navigator.onLine) {
        try {
            // Add the 'force_refresh=true' parameter to the URL to fetch fresh data
            const response = await fetch(`${backendUrl}?city=${city}&force_refresh=true`);
            data = await response.json();

            if (data.error) {
                alert(data.error);
                return;
            }

            // Save data to localStorage
            localStorage.setItem(city, JSON.stringify(data));
        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Error retrieving data. Please try again.");
            return;
        }
    } else {
        // Offline Mode: Retrieve data from localStorage
        const cachedData = localStorage.getItem(city);
        if (cachedData) {
            data = JSON.parse(cachedData);
        } else {
            alert("No cached data available. Please check your internet connection.");
            return;
        }
    }

    // Display weather details
    displayWeather(data);
}

function displayWeather(weather) {
    if (!weather || !weather.city) {
        alert("Invalid weather data received.");
        return;
    }

    document.querySelector("#city-name").textContent = weather.city;
    document.querySelector("#temperature").textContent = weather.temperature + " °C";
    document.querySelector("#description").textContent = weather.weather_description;
    document.querySelector("#details").innerHTML = 
        "Humidity: " + weather.humidity + "%<br>" +
        "Pressure: " + weather.pressure + " hPa<br>" +
        "Wind Speed: " + weather.wind_speed + " m/s";

    let weatherIcon = document.querySelector("#weather-icon");
    weatherIcon.src = `https://openweathermap.org/img/wn/${weather.icon_code}.png`;
    weatherIcon.style.display = "block";

    document.querySelector("#dateInfo").textContent = "Date: " + weather.date;
}

document.getElementById("check-weather-btn").addEventListener("click", function () {
    let city = document.querySelector("#city-input").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getAndDisplayWeather(city);
});
