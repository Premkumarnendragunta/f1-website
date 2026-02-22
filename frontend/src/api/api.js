import axios from 'axios';

const BASE = 'http://localhost:5000/api';
const API = axios.create({ baseURL: BASE });

export const getSeasons = () => API.get('/seasons');
export const getSeason = (year) => API.get(`/seasons/${year}`);
export const getDrivers = (params) => API.get('/drivers', { params });
export const getDriver = (id) => API.get(`/drivers/${id}`);
export const getConstructors = () => API.get('/constructors');
export const getConstructor = (id) => API.get(`/constructors/${id}`);
export const getCircuits = (params) => API.get('/circuits', { params });
export const getCircuit = (id) => API.get(`/circuits/${id}`);
export const getRecords = () => API.get('/stats/records');
export const getTopDrivers = (stat, limit) => API.get('/stats/top-drivers', { params: { stat, limit } });

// Helper: route external images through backend proxy to avoid CORS/network issues
export const proxyImg = (url) => url ? `${BASE}/images/proxy?url=${encodeURIComponent(url)}` : '';

export default API;

