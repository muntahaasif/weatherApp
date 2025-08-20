let searchBox = document.querySelector("input");
let searchBtn = document.querySelector(".search-btn");
let cityElement = document.querySelector(".city");
let tempElement = document.querySelector(".temp");
let humidityElement = document.querySelector(".humidity");
let windElement = document.querySelector(".wind");

let weatherData = {
    "Karachi": { temp: "32°c", humidity: "70%", wind: "15 km/h"},
    "Lahore": { temp: "13°c", humidity: "50%", wind: "10 km/h"},
    "Islamabad": { temp: "24°c", humidity: "25%", wind: "5 km/h"},
    "New York": { temp: "22°c", humidity: "50%", wind: "15 km/h" },
    "London": { temp: "18°c", humidity: "65%", wind: "20 km/h" }
};

searchBtn.addEventListener("click", () => {
    let city = searchBox.value;
    let data = weatherData[city];
    if (data) {
        cityElement.innerText = city;
        tempElement.innerText = data.temp;
        humidityElement.innerText = data.humidity;
        windElement.innerText = data.wind;
    } else {
        alert("sorry! city nor found");
        humidityElement.innerText = "";
        tempElement.innerText = "";
        windElement.innerText = "";
    }
    searchBox.value = "";

});