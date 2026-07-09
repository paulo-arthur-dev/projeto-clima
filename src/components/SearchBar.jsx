import { useState } from 'react'

function SearchBar({ onSearch, isLoading }) {
  const [city, setCity] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedCity = city.trim()

    if (!trimmedCity) {
      return
    }

    onSearch(trimmedCity)
    setCity('')
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label className="search-bar__label" htmlFor="city">
        Buscar cidade
      </label>
      <div className="search-bar__controls">
        <input
          id="city"
          type="search"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Ex: Rio de Janeiro"
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !city.trim()}>
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </form>
  )
}

export default SearchBar
