console.log("Hello World! from script.js");


// Utility function to set text content
function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function updateWeatherCard() {
  const requestOptions = {
    method: "GET",
    redirect: "follow"
  };

  fetch("https://api.open-meteo.com/v1/forecast?latitude=29.983126&longitude=-90.07125&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=kmh", requestOptions)
    .then(response => response.json())
    .then(result => {
      console.log(result);

      const temperature = result.current_weather.temperature;
      const windspeed = result.current_weather.windspeed;

      setText("temperature", `${temperature} °F`);
      setText("windspeed", `${windspeed} km/h`);

      document.querySelector(".card-text").classList.add("text-primary");
    })
    .catch(error => console.error("Error fetching weather:", error));
}




updateWeatherCard();
