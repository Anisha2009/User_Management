import axios from "axios";
import type { User } from "../types/User";


const api = axios.create({
baseURL: "https://6987a9718bacd1d773edf1e6.mockapi.io/users",
headers: { "Content-Type": "application/json" }
});


export const getUsers = () => api.get<User[]>("");
export const createUser = (data: User) => api.post("", data);
export const updateUser = (id: number, data: User) => api.put(`/${id}`, data);
export const deleteUser = (id: number) => api.delete(`/${id}`);