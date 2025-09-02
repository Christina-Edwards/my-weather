// Define a sample New Orleans weather object
const newOrleansWeather = {
  place_id: "123456789", // Example ID
  licence: "https://locationiq.com/attribution",
  osm_type: "relation",
  osm_id: "987654",
  boundingbox: [
    "29.865", "30.110", "-90.140", "-89.930"
  ],
  lat: "29.951065",
  lon: "-90.071533",
  display_name: "New Orleans, Orleans Parish, Louisiana, USA",
  class: "boundary",
  type: "administrative",
  importance: 0.9,
  icon: "https://locationiq.org/static/images/mapicons/poi_boundary_administrative.p.20.png",
  current_weather: {
    temperature: "28°C",
    windspeed: "12 km/h",
    weathercode: "Partly Cloudy"
  }
};

// Display New Orleans weather data when button is clicked
onEvent("neworleansbutton", "click", function() {
  setText("temp", newOrleansWeather.current_weather.temperature);
  setText("wind", newOrleansWeather.current_weather.windspeed);
  setText("code", newOrleansWeather.current_weather.weathercode);
});
