// Define a sample Seattle weather object
const seattleWeather = {
  place_id: "987654321", // Example ID
  licence: "https://locationiq.com/attribution",
  osm_type: "relation",
  osm_id: "123456",
  boundingbox: [
    "47.495", "47.734", "-122.435", "-122.235"
  ],
  lat: "47.6062",
  lon: "-122.3321",
  display_name: "Seattle, King County, Washington, USA",
  class: "boundary",
  type: "administrative",
  importance: 0.95,
  icon: "https://locationiq.org/static/images/mapicons/poi_boundary_administrative.p.20.png",
  current_weather: {
    temperature: "22°C",
    windspeed: "8 km/h",
    weathercode: "Light Rain"
  }
};

// Display Seattle weather data when button is clicked
onEvent("seattlebutton", "click", function() {
  setText("temp", seattleWeather.current_weather.temperature);
  setText("wind", seattleWeather.current_weather.windspeed);
  setText("code", seattleWeather.current_weather.weathercode);
});


