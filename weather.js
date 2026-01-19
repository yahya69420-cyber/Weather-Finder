const apiKey = "a93f455ce1082fe1feb494aa7886e5a3";

async function getWeather() {
    const city = document.getElementById('city-input').value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        // --- THE MISSING PART ---
        const response = await fetch(url); // Call the API
        const data = await response.json(); // Turn the response into that "Filing Cabinet"
        
        if (data.cod === "404") {
            alert("City not found!");
            return;
        }

        // Now that we HAVE the data, send it to the display function
        displayWeather(data);
        // -------------------------

    } catch (error) {
        console.log("Error:", error);
    }
}

function displayWeather(data) {
    const weatherDiv = document.getElementById('weather-result');
    weatherDiv.innerHTML = `
        <h2>${data.name}</h2>
        <h1>${Math.round(data.main.temp)}°C</h1>
        <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
        <p>Currently: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
}