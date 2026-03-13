import axios from "axios"

const API = "https://fakestoreapi.com"

export const login = async (username, password) => {

  const res = await axios.post(`${API}/auth/login`, {
    username,
    password
  })

  return res.data
}