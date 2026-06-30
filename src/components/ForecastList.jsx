import ForecastCard from './ForecastCard'

function ForecastList({ forecast }) {
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <div className="section-heading">
        <p className="eyebrow">Proximos dias</p>
        <h2 id="forecast-title">Previsao</h2>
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
