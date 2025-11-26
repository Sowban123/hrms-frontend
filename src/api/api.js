import axios from 'axios'
import { getToken, setToken, clearToken } from '../auth/authProvider'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, (err) => Promise.reject(err))

// Interceptor to handle 401 -> try refresh (optional)
api.interceptors.response.use(res => res, async err => {
  if (err.response && err.response.status === 401) {
    // token expired. Clear and redirect to login
    clearToken()
    window.location.href = '/login'
  }
  return Promise.reject(err)
})

export default api
