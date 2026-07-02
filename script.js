const API_KEY = "f2f6c19337adcf304165f9fe884ffd28";

const cityInput = document.getElementById("cityInput");
const dropdown = document.getElementById("dropdown");

window.addEventListener("load", () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            success,
            error
        );

    } else {
        getWeatherByCity("Kolkata"); 
    }

});

function success(position) {

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    getWeather(lat, lon);

}

function error(err) {

    console.log(err.message);
    getWeatherByCity("Kolkata");

}

let timer;

cityInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(searchCities, 150);
});

async function searchCities() {

    const query = cityInput.value.trim();

    if(query.length < 2){
        dropdown.style.display = "none";
        dropdown.innerHTML = "";
        return;
    }

    const url =
        `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`;

    const response = await fetch(url);
    const cities = await response.json();

    dropdown.innerHTML = "";

    if(cities.length === 0){
        dropdown.style.display = "none";
        return;
    }

    dropdown.style.display = "block";

    cities.forEach(city=>{

        const div = document.createElement("div");
        div.className = "item";

        div.textContent =
            `${city.name}, ${city.state || ""} ${city.country}`;

        div.onclick = ()=>{

            cityInput.value = city.name;
            dropdown.style.display = "none";

            getWeather(city.lat, city.lon);

        };

        dropdown.appendChild(div);
    });

}



async function getWeatherByCity(city) {

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    displayWeather(data);

}

async function getWeather(lat,lon){

    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    displayWeather(data)

}

function displayWeather(data){
    console.log(data);
    const icon = data.weather[0].icon;
    document.getElementById("weather-icon").src =`https://openweathermap.org/img/wn/${icon}@4x.png`;
    document.querySelector(".city").innerHTML = cityInput.value || data.name ;
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + `°C` ;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%" ;
    document.querySelector(".wind-speed").innerHTML = Math.round(data.wind.speed) + " kmph" ;
}

// Hide dropdown when clicking outside
document.addEventListener("click", function(e){

    if(!e.target.closest(".search-box")){
        dropdown.style.display = "none";
    }

});