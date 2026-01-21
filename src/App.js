import React, { useState, useEffect } from "react";
import { fetchWeather } from "./api/fetchWeather";
import { ClipLoader } from "react-spinners";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [cityName, setCityName] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [userPreference, setUserPreference] = useState(null);
  let [color, setColor] = useState("#ffffff");

  const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "red",
  };

  useEffect(() => {
    localStorage.removeItem("recentSearches");
    setRecentSearches([]);
  }, []);

  useEffect(() => {
    const storedPreference = JSON.parse(localStorage.getItem('userPreference')) || 'C';
    setUserPreference(storedPreference);
  }, []);

  const fetchData = async (e, city = null) => {
    if (e.key === "Enter") {
      const cityToFetch = city || cityName;
      try {
        setIsLoading(true);
        const data = await fetchWeather(cityToFetch);
        setWeatherData(data);
        setCityName("");
        setError(null);

        setRecentSearches((prevSearches) => {
          const updatedSearches = [data.location.name, ...prevSearches];
          localStorage.setItem("recentSearches", JSON.stringify(updatedSearches));
          return updatedSearches;
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCityClick = (city) => {
    setCityName(city);
    fetchData({ key: "Enter" }, city);
  };

  const handleUnitToggle = () => {
    const newPreference = userPreference === 'C' ? 'F' : 'C';
    setUserPreference(newPreference);
    localStorage.setItem('userPreference', JSON.stringify(newPreference));
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city name..."
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        onKeyDown={fetchData}
      />
      <button onClick={handleUnitToggle}>
        Switch to {userPreference === 'C' ? 'Fahrenheit' : 'Celsius'}
      </button>
      {error && <div style={{ color: "red" }}> {error}</div>}
      {isLoading && (
        <div>
          <ClipLoader
            color={color}
            loading={isLoading}
            cssOverride={override}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      )}
      {weatherData?.location && (
        <div>
          <h2>
            {weatherData.location.name}, {weatherData.location.region},{" "}
            {weatherData.location.country}
          </h2>
          <p>
            Temperature: {userPreference === 'C' ? weatherData.current.temp_c : weatherData.current.temp_f} °{userPreference}
          </p>
          <p>Condition: {weatherData.current.condition.text}</p>
          <img
            src={weatherData.current.condition.icon}
            alt={weatherData.current.condition.text}
          />
          <p>Humidity: {weatherData.current.humidity}</p>
          <p>Pressure: {weatherData.current.pressure_mb}</p>
          <p>Visibility: {weatherData.current.vis_km}</p>
        </div>
      )}
      <h3>Recent Searches</h3>
      <ul>
        {recentSearches.map((city, index) => (
          <li key={index} onClick={() => handleCityClick(city)}>
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
