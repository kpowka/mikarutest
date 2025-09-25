import axios from 'axios'
import type { Toy, Schema, ToySchema } from '../type'  // <--- здесь сразу ToySchema

const API_BASE = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// attach JWT if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token && config.headers) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Toys
export const getToys = async () => {
  const res = await fetch(`${API_BASE}/toys`);
  return res.json();
}

export const addToy = async (toy: Partial<Toy>) => {
  const res = await api.post('/toys', toy)
  return res.data
}
export const getToyByCode = async (code: string) => {
  const res = await api.get(`/toys/code/${encodeURIComponent(code)}`)
  return res.data
}

// Schema

export const getSchemaById = async (id: string | number) => {
  const res = await api.get(`/schema/${id}`)
  return res.data
}

// Auth
export const login = async (username: string, password: string) => {
  const res = await api.post('/auth/login', { username, password })
  return res.data
}

// Stats
export const recordStat = async (toyId: number, type: 'marketplace' | 'schema') => {
  try {
    await api.post('/stats', { toy_id: toyId, type })
  } catch (e) {
    // ignore if backend does not implement
  }
}

// Получить схему игрушки по toyId
export const getToySchema = async (toyId: string) => {
  const res = await api.get(`/schema/${toyId}`);
  return res.data as ToySchema;
}


// api.ts
export const getSchemaByCode = async (code: string) => {
  const res = await api.get(`/schema/code/${encodeURIComponent(code)}`);
  return res.data;
};

export const saveToySchema = (schema: any) =>
  fetch(`http://localhost:5000/api/schema`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
    body: JSON.stringify(schema),
  }).then(r => r.json());


export default api
