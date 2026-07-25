import {WiDaySunny, WiDayCloudy, WiCloudy, WiFog, WiRain, WiShowers, WiThunderstorm, WiSnow} from 'react-icons/wi'

// Relaciona os códigos meteorológicos da Open-Meteo aos ícones da biblioteca
const iconByWeatherCode = {
  0: WiDaySunny,
  1: WiDayCloudy,
  2: WiDayCloudy,
  3: WiCloudy,
  45: WiFog,
  48: WiFog,
  51: WiRain,
  53: WiRain,
  55: WiRain,
  61: WiRain,
  63: WiRain,
  65: WiRain,
  71: WiSnow,
  73: WiSnow,
  75: WiSnow,
  80: WiShowers,
  81: WiShowers,
  82: WiShowers,
  95: WiThunderstorm,
  96: WiThunderstorm,
  99: WiThunderstorm,
}

function WeatherIcon({ code, className }) {
  
  // Usa um ícone de nublado caso o código recebido não esteja no mapa
  const Icon = iconByWeatherCode[code] ?? WiCloudy

  // Retorna o ícone correspondente ao código meteorológico
  return <Icon className={className} aria-hidden="true" />
}

export default WeatherIcon