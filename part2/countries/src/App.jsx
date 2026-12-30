import { useEffect, useState } from 'react'
import CountryDetails from './components/CountryDetails.jsx'
import CountryList from './components/CountryList.jsx'
import countryService from './services/countries.js'

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    countryService.getAll().then(allCountries => {
      setCountries(allCountries)
    })
  }, [])

  const handleFilterChange = event => {
    setFilter(event.target.value)
    setSelectedCountry(null)
  }

  const countriesToShow = countries.filter(country =>
    country.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <div>
        find countries{' '}
        <input value={filter} onChange={handleFilterChange} />
      </div>

      {selectedCountry ? (
        <CountryDetails country={selectedCountry} />
      ) : (
        filter && (
          <CountryList
            countries={countriesToShow}
            showCountry={setSelectedCountry}
          />
        )
      )}
    </div>
  )
}

export default App
