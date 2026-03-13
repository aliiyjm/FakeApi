import axios from "axios"

const API = "https://fakestoreapi.com/users"

export const getAllUsers = async () => {

  const res = await axios.get(API)
  return res.data

}

export const getUserById = async (id) => {

  const res = await axios.get(`${API}/${id}`)
  return res.data

}

export const deleteUser = async (id) => {

  const res = await axios.delete(`${API}/${id}`)
  return res.data

}

export const createUser = async (user) => {

  const res = await axios.post(API, user)
  return res.data

}