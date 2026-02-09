import axios from 'axios'
import { URL_BASE_API } from "./config";

export const login = async (values) => {
  const response = await axios.post(`${URL_BASE_API}/auth/login`, values, {
    headers : {
      'Content-Type': 'application/json'
    },
  })
  return response.data
}

export const getProfile = async (token) => {
  const response = await axios.get(`${URL_BASE_API}/profile`, {
    headers: {
      token : token
    }
  })
  return response.data
}