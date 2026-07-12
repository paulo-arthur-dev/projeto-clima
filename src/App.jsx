import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import ForecastList from './components/ForecastList'
import StatusMessage from './components/StatusMessage'
import './App.css'

import { useWeather } from './hook/useWeather'

const DEFAULT_CITY = 'Rio de Janeiro'

function App() {

  const { weather, isLoading, error, loadWeather } = useWeather(DEFAULT_CITY)

  return (
    <main className="app">
      <section className="dashboard">
        <header className="dashboard__header">
          <div>
            <h1>Confira a previsão do tempo</h1>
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

        <footer>
          <p>&copy; Paulo Arthur Dev</p>
        </footer>
        
      </section>


    </main>
  )
}

export default App
