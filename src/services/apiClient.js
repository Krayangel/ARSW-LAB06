import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 8000,
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) localStorage.removeItem('token')
    return Promise.reject(err)
  },
)

const unwrap = (res) => res.data.data

const apiclient = {
  async getAll() {
    const res = await http.get('/api/v1/blueprints')
    return unwrap(res)
  },

  async getByAuthor(author) {
    const res = await http.get(`/api/v1/blueprints/${encodeURIComponent(author)}`)
    return unwrap(res)
  },

  async getByAuthorAndName(author, name) {
    const res = await http.get(
      `/api/v1/blueprints/${encodeURIComponent(author)}/${encodeURIComponent(name)}`
    )
    return unwrap(res)
  },

  async create(blueprint) {
    const res = await http.post('/api/v1/blueprints', blueprint)
    return unwrap(res)
  },
}

export default apiclient