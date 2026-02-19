import axios from 'axios'
import { useToast } from 'vue-toastification'

const toast = useToast()

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000
})

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      toast.error('Sesión expirada. Por favor inicia sesión nuevamente.')
      window.location.href = '/login'
    } else if (error.response?.status >= 500) {
      toast.error('Error del servidor. Intenta nuevamente.')
    }
    return Promise.reject(error)
  }
)

export default api
