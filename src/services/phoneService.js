import axios from "axios";

const baseUrl = "http://localhost:3000/persons";

export const getAll = () => axios.get(baseUrl);

export const create = (newObject) => axios.post(baseUrl, newObject);

export const remove = (id) => axios.delete(`${baseUrl}/${id}`);

export const update = (id, newObject) =>
  axios.put(`${baseUrl}/${id}`, newObject);