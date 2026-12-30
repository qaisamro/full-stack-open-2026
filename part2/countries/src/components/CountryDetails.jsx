import Weather from './Weather.jsx'

const CountryDetails = ({ country }) => {
  const capital = country.capital ? country.capital[0] : 'unknown'

  return (
    <div>
      <h2>{country.name.common}</h2>
      <p>capital {capital}</p>
      <p>area {country.area}</p>

      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages || {}).map(language => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={`flag of ${country.name.common}`}
        width="200"
      />

      {country.capital && <Weather capital={capital} />}
    </div>
  )
}

export default CountryDetails
