import { useEffect, useState } from 'react'
import { getWeatherByCity } from '../services/weatherApi'

// Função do hook para centralizar a busca da previsão e os estados relacionados à requisição
export function useWeather(defaultCity) {

  // Dados da previsão atualmente exibida
  const [weather, setWeather] = useState(null)

  // Indica se existe uma requisição de clima em andamento
  const [isLoading, setIsLoading] = useState(true)

  // Mensagem de erro da última tentativa de busca
  const [error, setError] = useState('')

  // Busca a previsão de uma cidade informada pelo usuário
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

  // useEffect para carregar a cidade padrão ao montar e quando ela for alterada
  useEffect(() => {
    
    // Impede atualizações de estado após desmontagem do componente
    let isActive = true

    getWeatherByCity(defaultCity)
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
  }, [defaultCity])

  // Retorno para o componente de: dados, estado de carregamento, erro e ação de buscar outra cidade
  return {
    weather,
    isLoading,
    error,
    loadWeather,
  }
}