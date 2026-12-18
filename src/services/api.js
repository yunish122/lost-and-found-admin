import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  withCredentials: true,
  withXSRFToken: true,
})

let csrfCookieRequest

export function ensureCsrfCookie() {
  csrfCookieRequest ??= api.get('/sanctum/csrf-cookie').catch((error) => {
    csrfCookieRequest = undefined
    throw error
  })

  return csrfCookieRequest
}

export function resetCsrfCookie() {
  csrfCookieRequest = undefined
}

export default api
