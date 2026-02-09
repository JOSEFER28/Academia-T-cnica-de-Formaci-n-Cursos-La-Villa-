import axios from 'axios';
import { URL_BASE_API } from "./config";

export const apiClient = axios.create({
  baseURL: URL_BASE_API,
  headers: {
    'Content-Type': 'application/json'
     // Asume que guardas el token así
  }
});

