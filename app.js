const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherResult = document.getElementById('weatherResult');
const apiKey = "a57dac317b8c30f6e9ff99e83630033a"

getWeatherBtn.addEventListener("click", () => {
    const city = cityInput.value;
    if (city.trim() === "") {
        weatherResult.innerHTML = "Please enter a city name.";
        return;
    }
    getWeather(city)

    cityInput.value = ""
})


cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather(cityInput.value)
        cityInput.value = ""
    }

})


function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)

        .then(response => response.json())

        .then((data) => {
            if (data.cod === "404")
                return weatherResult.innerHTML = "City not found"
            const name = data.name
            const mainTemp = data.main.temp
            const sky = data.clouds.all
            const humidity = data.main.humidity
            const main = data.weather[0].main
            let emoji = ""
            switch (main) {
                case "Clear":
                    emoji = "☀️"
                    break
                case "Rain":
                    emoji = "🌧️"
                    break
                case "Clouds":
                    emoji = "⛅"
                    break
                default:
                    emoji = "🌡️"
            }

            weatherResult.innerHTML = `
                <h2>  ${emoji} ${name}</h2> 
                <p>Temperature: ${mainTemp}ºC</p>
                <p>Humidity: ${humidity}%</p>
                <p>Clouds: ${sky}%</p>
            `
        })
        .catch((err) => {
            console.log("ERROR!", err)
        })
}