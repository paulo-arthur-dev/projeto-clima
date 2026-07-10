import ForecastCard from './ForecastCard'

function ForecastList({ forecast }) {
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <div className="section-heading">
        <p className="eyebrow">Próximos dias</p>
        <h2 id="forecast-title">Previsão</h2>
      </div>

      <div className="forecast__grid">
        {forecast.map((day) => (
          <ForecastCard key={day.date} forecast={day} />
        ))}
      </div>
    </section>
  )
}

export default ForecastList
