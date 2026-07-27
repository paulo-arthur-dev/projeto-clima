import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import ForecastList from './components/ForecastList'
import StatusMessage from './components/StatusMessage'
import './App.css'

import { useWeather } from './hook/useWeather'

// Cidade carregada automaticamente na primeira exibição da aplicação
const DEFAULT_CITY = 'Rio de Janeiro'

function App() {
  
  // Hook que concentra os dados, estados e a função de busca da previsão
  const {weather, isLoading, error, loadWeather} = useWeather(DEFAULT_CITY)

  return (
    <main className="app">
      <section className="dashboard">
        <header className="dashboard__header">
          <div>
            <h1>Confira a previsão do tempo</h1>
          </div>
          <SearchBar onSearch={loadWeather} isLoading={isLoading} />
        </header>

        {/* Exibe feedback enquanto a requisição à API está em andamento. */}
        {isLoading && (
          <StatusMessage
            title="Carregando previsao"
            message="Buscando dados atualizados para a cidade selecionada."
          />
        )}

        {/* Exibe a mensagem retornada pelo hook caso a busca falhe. */}
        {error && <StatusMessage title="Ops, algo deu errado" message={error} />}

        {/* Só renderiza a previsão quando os dados existem e o carregamento terminou. */}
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
