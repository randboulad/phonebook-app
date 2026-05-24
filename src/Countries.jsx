import { useState } from 'react'

function Countries() {
  const countries = [
    {
      name: 'Syria',
      capital: 'Damascus',
      population: '22 Million',
      flag: 'https://flagcdn.com/w320/sy.png'
    },
    {
      name: 'Turkey',
      capital: 'Ankara',
      population: '85 Million',
      flag: 'https://flagcdn.com/w320/tr.png'
    },
    {
      name: 'Germany',
      capital: 'Berlin',
      population: '83 Million',
      flag: 'https://flagcdn.com/w320/de.png'
    },
    {
      name: 'France',
      capital: 'Paris',
      population: '67 Million',
      flag: 'https://flagcdn.com/w320/fr.png'
    }
  ]

  const [search, setSearch] = useState('')

  const filteredCountries = countries.filter(country =>
    country.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div style={{ marginTop: '40px' }}>
      <h2>🌍 Countries Information</h2>

      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          marginBottom: '20px'
        }}
      />

      {search === '' ? (
        <p>Search for a country</p>
      ) : filteredCountries.length > 0 ? (
        filteredCountries.map(country => (
          <div
            key={country.name}
            style={{
              backgroundColor: '#f4f4f4',
              padding: '15px',
              borderRadius: '10px',
              marginBottom: '15px'
            }}
          >
            <h3>{country.name}</h3>

            <p>
              <strong>Capital:</strong> {country.capital}
            </p>

            <p>
              <strong>Population:</strong> {country.population}
            </p>

            <img
              src={country.flag}
              alt={country.name}
              width="150"
            />
          </div>
        ))
      ) : (
        <p>No country found</p>
      )}
    </div>
  )
}

export default Countries