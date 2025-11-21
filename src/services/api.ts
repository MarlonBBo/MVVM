import axios from 'axios';

const BASE_URL = "https://rickandmortyapi.com/api";

// Cria uma instância do axios com configurações padrão
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
});

export function api(url: string, method: string = 'GET', data?: any) {
  return apiClient.request({
    url,
    method: method.toLowerCase() as any,
    data,
  });
}