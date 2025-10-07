// import axios from 'axios'

// const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
// const api = axios.create({ baseURL: `${BASE}/api` })

// // Auth
// export const register = (payload) => api.post('/auth/register', payload).then((r) => r.data)
// export const login = (payload) => api.post('/auth/login', payload).then((r) => r.data)

// // Vault (token must be provided)
// const authHeaders = (token) => ({ headers: { Authorization: `Bearer ${token}` } })

// export const fetchItems = (token) =>
//   api.get('/vault', authHeaders(token)).then((r) => r.data)

// export const createItem = (token, payload) =>
//   api.post('/vault', payload, authHeaders(token)).then((r) => r.data)

// export const updateItem = (token, id, payload) =>
//   api.put(`/vault/${id}`, payload, authHeaders(token)).then((r) => r.data)

// export const deleteItem = (token, id) =>
//   api.delete(`/vault/${id}`, authHeaders(token)).then((r) => r.data)


// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// export const register = (data) => API.post("/auth/register", data);
// export const login = (data) => API.post("/auth/login", data);



import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// --- Auth APIs ---
export const register = (data) => API.post("/auth/register", data);
export const login = (data) => API.post("/auth/login", data);

// --- Vault Item APIs ---
// export const createItem = (data) => API.post("/vault", data);
// export const getItems = () => API.get("/vault");
// export const deleteItem = (id) => API.delete(`/vault/${id}`);



export const fetchItems = () => API.get("/vault")
export const createItem = (data) => API.post("/vault", data)
export const updateItem = (id, data) => API.put(`/vault/${id}`, data)
export const deleteItem = (id) => API.delete(`/vault/${id}`)
