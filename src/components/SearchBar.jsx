import { useState } from 'react'

function SearchBar({ onSearch, isLoading }) {
  
  // Mantém o texto digitado no campo como um input controlado
  const [city, setCity] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    // Remove espaços antes de validar e enviar a cidade
    const trimmedCity = city.trim()

    // Não realiza buscas para valores vazios
    if (!trimmedCity) return

    // Solicita a busca ao componente pai
    onSearch(trimmedCity)
    // Limpa o campo após enviar a pesquisa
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
          disabled={isLoading} // Desabilita o campo para evitar novas buscas durante a requisição
        />
        <button type="submit" disabled={isLoading || !city.trim()}> {/* Também bloqueia o envio se a cidade estiver vazia ou contiver só espaços */}
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </form>
  )
}

export default SearchBar
