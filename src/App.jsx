import { useState } from 'react'
import './App.css'
import SearchBar from './SearchBar'
import WeatherCard from './WeatherCard'

function App() {

const [city, setCity] = useState('')
const [weather, setWeather] = useState(null)
const [loading, setLoading] = useState(false)


const fetchWeather = async (cityName) => {
  setLoading(true)
  // 1. fetch geocoding URL with city name
  const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`)
  const geoData = await geoResponse.json()

  //2. pull out lat/long
  const { latitude, longitude } = geoData.results[0]

  //3. fetch weather using those coordinates
  const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,windspeed_10m,weathercode`)
  const weatherData = await weatherResponse.json()

  setCity(cityName)
  setWeather(weatherData.current)
  setLoading(false)
  //4. store in data 
  console.log(weatherData.current)
}

const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  61: 'Light rain',
  63: 'Moderate rain',
  80: 'Rain showers',
}


  

  return (
    <div>
      <h1>WeatherBoard</h1>
      <SearchBar onSearch={fetchWeather} />
      {loading ? (
        <p>Loading...</p>
      ) : weather !== null ? (
        <>
          <WeatherCard label="City" value={city} />
          <WeatherCard label="Temperature" value={weather?.temperature_2m} />
          <WeatherCard label="Wind Speed" value={weather?.windspeed_10m} />
          <WeatherCard label="Weather Code" value={weatherCodeMap[weather?.weathercode] || weather?.weathercode} />
        </>
      ) : null}
    </div>
  )
}

export default App