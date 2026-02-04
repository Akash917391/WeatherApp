const input = document.getElementById('input')
const searchBtn = document.getElementById('search')


const cityEl = document.getElementById("city")
const tempEl = document.getElementById("temp")
const weatherEl = document.getElementById("weather")
const humidityEl = document.getElementById("humidity")
const windEl = document.getElementById("wind")



searchBtn.addEventListener('click', ()=> {
    
    const city = input.value
    if (city === "") {
    alert("Please enter a city name");
    return;
}
    getWeather(city)
    console.log(city)
})

async function getWeather(city){

    const apiKey= "bf7173f42941dea1be2eedc63c1dc6cc"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`

    const response  = await fetch(url)
if (!response.ok) {
    alert("City not found");
    return;
}

    const data = await response.json()
    console.log(data.name)
    console.log(data)
    cityEl.innerText = data.name
    tempEl.innerText = `Temperature: ${data.main.temp}°C`;
    weatherEl.innerText = `Weather: ${data.weather[0].main}`;
    humidityEl.innerText = `Humidity: ${data.main.humidity}%`;
    windEl.innerText = `Wind Speed: ${data.wind.speed} km/h`;

}

