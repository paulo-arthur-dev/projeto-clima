import ForecastCard from './ForecastCard'

function ForecastList({ forecast }) {
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <div className="section-heading">
        <p className="eyebrow">Próximos dias</p>
        <h2 id="forecast-title">Previsão</h2>
      </div>

      <div className="forecast__grid">
        
        {/* Percorre os dias da previsão e cria um card para cada um
        A data é usada como chave por ser única em uma mesma previsão */}
        {forecast.map((day) => (
          <ForecastCard key={day.date} forecast={day} />
        ))}
      </div>
    </section>
  )
}

export default ForecastList
