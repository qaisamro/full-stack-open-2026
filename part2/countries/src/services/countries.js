import axios from 'axios'

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api'

const getAll = () => {
  const request = axios.get(`${baseUrl}/all`)
  return request.then(response => response.data)
}

const getWeather = capital => {
  const apiKey = import.meta.env.VITE_SOME_KEY
  const url =
    `https://api.openweathermap.org/data/2.5/weather` +
    `?q=${capital}&appid=${apiKey}&units=metric`

  const request = axios.get(url)
  return request.then(response => response.data)
}

export default { getAll, getWeather }
