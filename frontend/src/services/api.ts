import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000
})

// Request interceptor: agregar token JWT a cada petición
api.interceptors.request.use(
  config => {
    // Leer el token del localStorage (pinia-persist lo guarda aquí)
    try {
      const authData = localStorage.getItem('auth')
      if (authData) {
        const parsed = JSON.parse(authData)
        const token = parsed.token
        if (token) {
          config.headers.Authorization = 'Bearer ' + token
        }
      }
    } catch {
      // Si no se puede parsear, simplemente no agregar el token
    }
    return config
  },
  error => Promise.reject(error)
)

// Response interceptor: manejar errores globales
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Limpiar auth y redirigir al login
      localStorage.removeItem('auth')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
