import { useEffect, useState } from 'react'
import countryService from '../services/countries.js'

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null)
  const [failed, setFailed] = useState(!import.meta.env.VITE_SOME_KEY)

  useEffect(() => {
    if (!import.meta.env.VITE_SOME_KEY) {
      return
    }

    countryService
      .getWeather(capital)
      .then(data => setWeather(data))
      .catch(() => setFailed(true))
  }, [capital])

  if (failed) {
    return (
      <div>
        <h3>Weather in {capital}</h3>
        <p>
          Weather data is not available. Set a valid OpenWeatherMap API key
          as VITE_SOME_KEY to see it.
        </p>
      </div>
    )
  }

  if (!weather) {
    return (
      <div>
        <h3>Weather in {capital}</h3>
        <p>Loading weather...</p>
      </div>
    )
  }

  const iconUrl =
    `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

  return (
    <div>
      <h3>Weather in {capital}</h3>
      <p>temperature {weather.main.temp} Celsius</p>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <p>wind {weather.wind.speed} m/s</p>
    </div>
  )
}

export default Weather
