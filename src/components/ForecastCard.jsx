function formatWeekday(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  }).format(new Date(`${date}T12:00:00`))
}

function ForecastCard({ forecast }) {
  return (
    <article className="forecast-card">
      <h3>{formatWeekday(forecast.date)}</h3>
      <p>{forecast.description}</p>
      <div className="forecast-card__temperatures">
        <strong>{forecast.maxTemperature}°</strong>
        <span>{forecast.minTemperature}°</span>
      </div>
    </article>
  )
}

export default ForecastCard
