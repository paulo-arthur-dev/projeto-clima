import WeatherIcon from "../util/weatherIcons"

// Formata uma data da API no padrão brasileiro, incluindo dia da semana
function formatWeekday(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  }).format(new Date(`${date}T12:00:00`))
}

// Cada card representa a previsão de um único dia
function ForecastCard({ forecast }) {
  
  return (
    <article className="forecast-card">
      
      <div className="forecast-card__header">
        <h3>{formatWeekday(forecast.date)}</h3>
        
        {/* Escolhe o ícone conforme o código meteorológico daquele dia */}
        <WeatherIcon className="forecast-card__icon" 
        code={forecast.weatherCode}
        />
      </div>
      
      <p>{forecast.description}</p>
      
      <div className="forecast-card__temperatures">
        <strong>{forecast.maxTemperature}°</strong>
        <span>{forecast.minTemperature}°</span>
      </div>
    </article>
  )
}

export default ForecastCard
