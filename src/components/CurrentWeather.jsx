import WeatherIcon from "../util/weatherIcons"

function CurrentWeather({ current, location }) {

  return (
    <section className="current-weather" aria-labelledby="current-weather-title">
      <div>
        <p className="eyebrow">Agora em</p>
        <h2 id="current-weather-title">{location}</h2>
        <p className="current-weather__description">{current.description}</p>
      </div>

      <div className="current-weather__visual">
        <WeatherIcon className="current-weather__icon" 
        code={current.weatherCode}
        />
        <div className="current-weather__temperature">
          <span>{current.temperature}</span>
          <sup>°C</sup>
        </div>
      </div>

      <div className="current-weather__details">
        <span>Sensação: {current.feelsLike}°C</span>
        <span>Umidade: {current.humidity}%</span>
        <span>Vento: {current.windSpeed} km/h</span>
      </div>
    </section>
  )
}

export default CurrentWeather
