
async function getWeather() {

    let city = document.getElementById("city").value;
    let result = document.getElementById("result");

    if (city == "") {
        result.innerHTML = "Please enter a city!";
        return;
    }

    result.innerHTML = "Loading...";

    try {

        let url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";

        let response = await fetch(url);
        let data = await response.json();

        if (!data.results) {
            result.innerHTML = "City not found!";
            return;
        }

        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let name = data.results[0].name;

        let weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        let weatherResponse = await fetch(weatherURL);
        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        result.innerHTML = `
            <h2>${name}</h2>
            <h2>${current.temperature_2m} °C</h2>
            <p>Humidity: ${current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${current.wind_speed_10m} km/h</p>
            <p>Weather Code: ${current.weather_code}</p>
        `;

    }

    catch (error) {
        result.innerHTML = "Error! Check your internet connection.";
        console.log(error);
    }
}

document.getElementById("weatherBtn").addEventListener("click", getWeather);
