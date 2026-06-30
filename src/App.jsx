import './App.css'
import { useEffect, useState } from 'react'
import CurrentWeather from './components/CurrentWeather'
import ForecastList from './components/ForecastList'
import SearchBar from './components/SearchBar'
import StatusMessage from './components/StatusMessage'
import { getWeatherByCity } from './services/weatherApi'

const DEFAULT_CITY = 'Sao Paulo'

function App() {
  const [weather, setWeather] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadWeather(city) {
    try {
      setIsLoading(true)
      setError('')

      const data = await getWeatherByCity(city)

      setWeather(data)
    } catch (error) {
      setWeather(null)
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isActive = true

    getWeatherByCity(DEFAULT_CITY)
      .then((data) => {
        if (isActive) {
          setWeather(data)
        }
      })
      .catch((error) => {
        if (isActive) {
          setError(error.message)
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [])

  return (
    <main className="app">
      <section className="dashboard">
        <header className="dashboard__header">
          <div>
            <p className="eyebrow">Dashboard de clima</p>
            <h1>Confira a previsao do tempo</h1>
          </div>
          <SearchBar onSearch={loadWeather} isLoading={isLoading} />
        </header>

        {isLoading && (
          <StatusMessage
            title="Carregando previsao"
            message="Buscando dados atualizados para a cidade selecionada."
          />
        )}

        {error && <StatusMessage title="Ops, algo deu errado" message={error} />}

        {weather && !isLoading && (
          <div className="dashboard__content">
            <CurrentWeather current={weather.current} location={weather.location} />
            <ForecastList forecast={weather.daily} />
          </div>
        )}
      </section>
    </main>
  )
}

export default App
