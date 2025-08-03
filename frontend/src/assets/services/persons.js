import axios from 'axios'
const baseUrl = import.meta.env.VITE_API_URL

export const getAll = () => axios.get(baseUrl).then(res => res.data)
export const create = person =>
	axios.post(baseUrl, person).then(res => res.data)
export const update = (id, person) =>
	axios.put(`${baseUrl}/${id}`, person).then(res => res.data)
export const remove = id => axios.delete(`${baseUrl}/${id}`)
