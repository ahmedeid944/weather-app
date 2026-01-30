let apiKey = `d5d5193a4930460d90f102436251811`
let weatherContainer = document.querySelector(".forecast-cards");
let locationName = document.querySelector(".location .location");
let searchBox = document.querySelector("#searchBox");
async function getWeather(country) {
  let response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${country}&days=3`)
  let result = await response.json();
  console.log(result);
  displayWeather(result);

}
getWeather("cairo");
// getWeather("london");
function displayWeather(result) {
  let forcast = result.forecast.forecastday;
  
  let cartoona = ``;
  locationName.innerHTML = result.location.name;
  for (let i = 0; i < forcast.length; i++) {
    let date = new Date(forcast[i].date);
    
    let weekday = date.toLocaleDateString("en-US", { weekday: "long" });

    cartoona += `<div class="card ${i==0?"active" : ""}" data-index=${i}>
  <div class="card-header">
    <div class="${weekday}">Sunday</div>
  </div>

  <div class="card-body">
    <img src="./images/conditions/${forcast[i].day.condition.text}.svg" />
    <div class="degree">${forcast[i].hour[date.getHours()].temp_c}°C</div>
  </div>

  <div class="card-data">
    <ul class="left-column">
      <li>Real Feel: <span class="real-feel">${forcast[i].hour[date.getHours()].feelslike_c}°C</span></li>
      <li>Wind: <span class="wind">${forcast[i].hour[date.getHours()].wind_kph}K/h</span></li>
      <li>Pressure: <span class="pressure">${forcast[i].hour[date.getHours()].pressure_mb}Mb</span></li>
      <li>Humidity: <span class="humidity">${forcast[i].hour[date.getHours()].humidity}%</span></li>
    </ul>

    <ul class="right-column">
      <li>Sunrise: <span class="sunrise">${forcast[i].astro.sunrise}</span></li>
      <li>Sunset: <span class="sunset">${forcast[i].astro.sunset}</span></li>
    </ul>
  </div>
</div>`
  }
  weatherContainer.innerHTML = cartoona;
  let allCards = document.querySelectorAll(".card");
  for (let i = 0; i < allCards.length; i++) {
    allCards[i].addEventListener("click", function () {
      for (let j = 0; j < allCards.length; j++) {
        allCards[j].classList.remove("active");
      }
      allCards[i].classList.add("active");
    })  


  }}
  navigator.geolocation.getCurrentPosition(success);

function success(position) {
  let latitude = position.coords.latitude;
  let longitude = position.coords.longitude;
  
  let currentPosition = `${latitude},${longitude}`;
  getWeather(currentPosition);
  
}
searchBox.addEventListener("blur", function () {
  getWeather(searchBox.value);

})
searchBox.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    getWeather(searchBox.value);
  }
})
