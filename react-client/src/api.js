import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getUsers = () => api.get("/users");
export const createUser = (data) => api.post("/users", data);
export const getAverageAge = () => api.get("/users/average-age");
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);

