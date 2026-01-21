import axios from "axios";

const URL = "https://api.weatherapi.com/v1/current.json";
const API_KEY = "2bf86e7e43084a9aa90171041262101";

export const fetchWeather = async (cityName) => {
  const { data } = await axios.get(URL, {
    params: {
      q: cityName,
      key: API_KEY,
    },
  });
  return data;
};

export const fetchWeatherData = async (city) => {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=${city}`
  );
  const data = await response.json();
  return data;
};
