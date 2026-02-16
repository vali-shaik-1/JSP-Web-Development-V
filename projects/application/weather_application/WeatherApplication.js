// Get HTML elements
let searchInput = document.getElementById("search_input_box");
let searchIcon = document.getElementById("search_icon");

let cityNameText = document.getElementById("city_name");
let weatherConditionText = document.getElementById("weather_condition");
let temperatureValueText = document.getElementById("temperature_value");
let humidityText = document.getElementById("humidity_value");
let windSpeedText = document.getElementById("wind_status_value");
let weatherImage = document.getElementById("weather_condition_image");

// API key
let API_KEY = "93cdad920ebb20b0803f31ff1712a5cf";

// When search icon is clicked
searchIcon.addEventListener("click", async () => {
    let cityName = searchInput.value;
    let apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }
    try {
        let response = await fetch(apiURL);
        let data = await response.json();

        console.log(cityName);
        console.log(data);

        // If city not found
        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        // Update HTML values
        cityNameText.textContent = data.name;
        weatherConditionText.textContent = data.weather[0].description;
        temperatureValueText.innerHTML = `${(parseInt(data.main.temp))}<span id="degree_value"><sup>o</sup>C</span>`;
        humidityText.textContent = `${data.main.humidity}%`;
        windSpeedText.textContent = `${data.wind.speed} km/h`;

        //weather icons updation
        let weatherId=data.weather[0].id;
        if(weatherId>=200 && weatherId<=232){
            weatherImage.src="../../../assets/images/clouds_rain_storm_thunder_icon.png.png"
        }
        else if(weatherId>=300 && weatherId<=321){
            weatherImage.src="../../../assets/images/cloud_cloudy_rain_sun_icon.png"
        }
        else if(weatherId>=500 && weatherId<=532){
            weatherImage.src="../../../assets/images/cloud_cloudy_rain_sun_icon.png"
        }
        else if(weatherId>=600 && weatherId<=622){
            weatherImage.src="../../../assets/images/snow_snowflake_weather_icon.png"
        }
        else if(weatherId>=701 && weatherId<=781){
            weatherImage.src="../../../assets/images/coudy_day_fog_mist_icon.png"
        }
        else if(weatherId==800){
            weatherImage.src="../../../assets/images/sunnyweather_icon.png"
        }
        else if(weatherId>=801 && weatherId<=804){
            weatherImage.src="../../../assets/images/rain_icon.png"
        }
        searchInput.value="";


    } catch (error) {
        console.log("Error:", error);
    }
});