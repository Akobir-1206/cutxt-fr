// src/utils/api.js
import axios from "axios";

const API_URL = "http://localhost:8000";

export const api = {
  get: (endpoint, config) =>
    axios.get(`${API_URL}/${endpoint}`, config),

  post: (endpoint, data, config) =>
    axios.post(`${API_URL}/${endpoint}`, data, config),

  delete: (endpoint, id, config) =>
    axios.delete(`${API_URL}/${endpoint}/${id}`, config),

  download: (endpoint, id, config) =>
    axios.get(`${API_URL}/${endpoint}/${id}`, {
      responseType: "blob",
      ...config,
    }),
};
