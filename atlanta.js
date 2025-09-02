// Define a sample Atlanta weather object
var atlantaWeather = {
  place_id: "325707893",
  licence: "https://locationiq.com/attribution",
  osm_type: "relation",
  osm_id: "119557",
  boundingbox: [
    "33.6479187",
    "33.886823",
    "-84.550854",
    "-84.28956"
  ],
  lat: "33.7489924",
  lon: "-84.3902644",
  display_name: "Atlanta, Fulton County, Georgia, USA",
  class: "boundary",
  type: "administrative",
  importance: 0.9425328777265272,
  icon: "https://locationiq.org/static/images/mapicons/poi_boundary_administrative.p.20.png",
  current_weather: {
    temperature: "22°C",
    windspeed: "10 km/h",
    weathercode: "Clear"
  }
};

// Display Atlanta weather data when button is clicked
onEvent("atlantabutton", "click", function() {
  setText("temp", atlantaWeather.current_weather.temperature);
  setText("wind", atlantaWeather.current_weather.windspeed);
  setText("code", atlantaWeather.current_weather.weathercode);
});